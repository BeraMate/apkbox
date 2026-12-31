// Expose only approved public images, never arbitrary bucket keys.
const types = new Map([
  ["png","image/png"], ["jpg","image/jpeg"], ["jpeg","image/jpeg"],
  ["webp","image/webp"], ["avif","image/avif"], ["gif","image/gif"],
  ["ico","image/x-icon"]
]);

export async function onRequest({ request, params, env }) {
  const method = request.method;
  if (!["GET", "HEAD"].includes(method)) {
    return new Response(null, {status: 405, headers: {Allow: "GET, HEAD"}});
  }
  const parts = params.path;
  if (!Array.isArray(parts) || !parts.length ||
      !parts.every(s => /^[A-Za-z0-9_-][A-Za-z0-9_.-]*$/.test(s))) {
    return new Response(null, {status: 404});
  }
  const path = parts.join("/");
  const type = types.get(path.split(".").pop().toLowerCase());
  if (!type || !path.includes(".")) return new Response(null, {status: 404});

  const bucket = env.APKBOX_BUCKET;
  if (!bucket || typeof bucket.get !== "function" || typeof bucket.head !== "function") {
    console.error("web_assets: missing or invalid APKBOX_BUCKET R2 binding");
    return new Response("Asset storage not configured", {status:503, headers:{"Cache-Control":"no-store"}});
  }
  try {
    const read = key => method === "HEAD" ? bucket.head(key) : bucket.get(key);
    let file = await read("web_assets/" + path);
    // Compatibility with the existing logo stored at the bucket root.
    if (!file && path === "logo_transparent.png") file = await read(path);
    if (!file) return new Response(null, {status: 404});
    return new Response(method === "HEAD" ? null : file.body, {headers: {
      "Content-Type": type,
      "Content-Length": String(file.size),
      "Cache-Control": "public, max-age=3600",
      "ETag": file.httpEtag,
      "X-Content-Type-Options": "nosniff"
    }});
  } catch (err) {
    console.error("web_assets: R2 asset error", err.name, err.message);
    return new Response("Asset temporarily unavailable", {status:502, headers:{"Cache-Control":"no-store"}});
  }
}
