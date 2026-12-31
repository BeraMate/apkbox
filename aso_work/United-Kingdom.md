# United Kingdom ASO — ApkBox

Research date: 29 Dec 2026  
Store: Google Play (phone)  
Country: United Kingdom (`gb`, AppTweak language `en`)  
Listing language: English (`en-GB`)  
App: ApkBox, package `com.webtoapk.builder`, version 1.0  
Status: launch draft. The UK Google Play page for this package returned 404 on 29 Dec 2026. ApkBox has no own rank or reviews.  
Previous draft: `ASO/archive/United-Kingdom-2026-12-28.md`

No listing can guarantee a Google Play rank, installs, or review approval.

## Decision

**Title** (22 characters)  
`ApkBox: Website to App`

**Short description** (80 characters)  
`HTML code to app converter: build an APK for testing and an AAB for Google Play.`

`website to app` goes in the title because it is the only UK phrase with measured demand that exactly describes the main job. `code to app converter` goes in the short description, limited to HTML so nobody expects a general programming tool.

The earlier draft title `ApkBox: Web to APK` is dropped. `web to apk` had no UK AppTweak metrics on 28 or 29 Dec 2026.

## Evidence

| ID | Source | Date | What it covers |
|---|---|---|---|
| E1 | AppTweak `keyword_suggestions_top_installs` | 29 Dec 2026 | Top 25 keywords ranked by three competitors in the UK, with volume and competitor rank |
| E2 | AppTweak `keyword_metrics` | 29 Dec 2026 | 18 UK keywords: volume, difficulty, max reach |
| E3 | AppTweak `keyword_live_search` | 29 Dec 2026 | UK organic results for `code to app converter` |
| E4 | AppTweak `keyword_metrics` | 28 Dec 2026 | Earlier UK reading of 10 keywords, reused here |
| E5 | Public Google Play UK search pages | 29 Dec 2026 | First 10 results for 8 keywords |
| E6 | Public Google Play UK listing pages | 29 Dec 2026 | Four competitor listings and the 12 reviews shown on them |
| E7 | Public Google Play UK search pages | 28 Dec 2026 | Results recorded in the previous draft |

AppTweak usage for this rewrite: 3 calls, 0% to 4% of the daily allowance. Shared usage was off.  
AsoBeast was connected but supplied no data. The token is read only and the workspace has no apps or stored UK keyword inspections.

AppTweak volume is a 5–100 estimate, not a search count. Higher difficulty means harder to rank. Max reach is AppTweak's estimate. "No data" means AppTweak returned nothing, which is not the same as zero demand.

## Keyword shortlist

Rank is the competitor's position from E1. ApkBox is unranked because it is not published.

| Keyword | Fit | Volume | Difficulty | Max reach | Competitor rank (E1) | Results intent | Placement |
|---|---:|---:|---:|---:|---|---|---|
| website to app | 5 | 12 | 0 | 21 | `com.webtoapp.converter` 1, `com.freewebtoapk` 5, `com.basitce.htmltoapk` 38 | Converters lead, website builders mixed in (E5) | Title |
| code to app converter | 3 | 14 | 0 | 28 | `com.basitce.htmltoapk` 1, `com.webtoapp.converter` 2, `com.freewebtoapk` 3 | First five results are website and HTML converters (E3) | Short and full description |
| web to apk | 5 | no data | — | — | — | Converters (E5) | Full description |
| html to apk | 5 | no data | — | — | — | HTML-to-APK builders (E7) | Full description |
| web app builder | 3 | 9 | 0 | 14 | — | App and website builders (E5) | Not used as a phrase |

### All UK keywords measured (E2)

| Keyword | Volume | Difficulty | Max reach |
|---|---:|---:|---:|
| no code app builder | 18 | 0 | 46 |
| app builder | 15 | 0 | 30 |
| code to app converter | 14 | 0 | 28 |
| apk export | 14 | 0 | 26 |
| website to app | 12 | 0 | 21 |
| app converter | 9 | 1 | 14 |
| web app builder | 9 | 0 | 14 |
| make an app | 9 | 2 | 14 |
| web app | 8 | 70 | 12 |

No data: `html to app`, `html to apk`, `web to app`, `web to apk`, `website to apk`, `apk builder`, `apk maker`, `zip to apk`, `convert website to app`.

Overlap with E4 is stable: `website to app` 12, `code to app converter` 14 and `app builder` 15 were the same a day earlier. E1 also reports `app maker` 40, `apk` 41 and `apks` 21.

Trend history was not requested. The same request for these niche terms in the US returned almost no daily values, and that would have cost more usage here.

### Why `code to app converter` is not in the title

It scores slightly higher than `website to app` and the first results are the right kind of app. Two concerns keep it out of the title. "Code" can suggest Python, Java or other languages ApkBox does not build. Its highest volume in E1 is dated 28 Sep 2026, the same date seen for unrelated terms such as `apk export` and `webp convert`, so the estimate may be an AppTweak artefact. It fits in the short description beside "HTML" without depending on it.

### Rejected keywords

| Keyword | Volume | Reason |
|---|---:|---|
| apk, apks, apk files | 41, 21, 7 | Existing-file and installer intent |
| app maker, app builder, make an app, no code app builder | 40, 15, 9, 18 | AI and general app builders lead these results (E5, E7) |
| apk export | 14 | Results are APK extractors |
| app converter | 9 | Results are file and unit converters |
| web app | 8 | Broad intent and difficulty 70 |
| website creator, make website, web builder | 5–14 | Website-building intent |
| app erstellen | 12 | German phrase in a UK English listing |
| competitor and other brand names | — | Not allowed in metadata and wrong intent |

## Competitors

Public UK listings (E6). The first three screenshots of competitors were not inspected.

| Listing | Package | Category | Rating (count) | Promise | Monetisation shown |
|---|---|---|---:|---|---|
| HTML to APK Builder | `com.basitce.htmltoapk` | Tools | 4.7 (4,861) | HTML, website or PDF to APK and AAB, built on the device | Ads, in-app purchases |
| HTML & Web to APK:AppMint | `com.freewebtoapk` | Tools | 4.7 (1,521) | Website and HTML to APK | Ads, in-app purchases |
| HTML to APK: Website to App | `com.freehtmltoapk` | Tools | 5.0 (1,408) | URL, HTML or ZIP to signed APK and AAB | Ads, in-app purchases |
| URL to APK & App Converter | `com.webtoapp.converter` | Business | 1.9 (939) | Website URL to Android app | In-app purchases |

Adjacent: `com.appypie.webapp` appears second for `website to app` (E5).

UK demand for this niche is small, and the leaders are established. One on-device competitor builds without a server, so the ApkBox copy says plainly that builds run on a server.

### Review themes from competitors

Sample: the three reviews Google Play displayed on each of the four UK listing pages, 12 in total (E6). These are leads only. Review versions were not collected.

| Theme | Reviews | What it means for ApkBox |
|---|---:|---|
| Praise for converting sites or HTML projects | 7 | Show the finished APK early |
| Too many ads, especially when rebuilding | 3 | Keep rebuilding quick |
| Paid purchase did not unlock, no support reply | 2 | Set a working support email before launch |
| Wants better bottom navigation icons | 2 | Check this after real ApkBox feedback arrives |
| Offline mode still shows a reminder | 1 | Test bundled offline apps before launch |
| Repeated rating prompts | 1 | Ask for a rating only after a saved build |

## Claims used in the copy

| ID | Claim | Source in the project |
|---|---|---|
| C1 | Website URL, pasted HTML, folder or ZIP, templates | `HomeScreen.kt`, `WizardStep.Source`, `MainShell.kt` |
| C2 | Bundled sites can work offline | `strings.xml` `bundled_inside_the_app_and_works_offline` |
| C3 | APK or APK + AAB, saved on the phone | `BuilderViewModel.kt` `buildFormat`, `wantsAab` |
| C4 | Name, icon, colour, splash, top bar, tabs, side menu, floating button | `WizardStep` Details, Branding, Style, Navigation |
| C5 | Pull to refresh, zoom, links, offline page | `WizardStep.WebView` |
| C6 | Optional permissions, Firebase push, three ad formats for the built app | `WizardStep` Permissions, Notifications, Ads |
| C7 | Create or import a signing key; own key required for a new AAB build | `SigningStep.kt`, `BuilderViewModel.kt` `packageKeyBlocked` |
| C8 | Update, duplicate, export Android Studio project | `BuilderApp.kt`, `HomeScreen.kt` |
| C9 | Server build, no account, 30-day deletion | `ASO/Data-safety.md`, `backend/src/services/retention.ts` |
| C10 | 1,000 files, 20 MB, 1,500,000 characters | `backend/src/routes/builds.ts` |
| C11 | Use only content you own or may package | `strings.xml` `website_permission_message` |

## Positioning

When a UK website owner or web developer wants their existing pages on Android, ApkBox turns the URL or HTML into an APK and AAB, signed with a key they control.  
Main doubt: will this give me a real file I can publish? Answer: frame 1 shows the finished APK and AAB, and the copy separates building from Play approval.

## Title and short description options

| | Title | Chars | Short description | Chars |
|---|---|---:|---|---:|
| A, chosen | ApkBox: Website to App | 22 | HTML code to app converter: build an APK for testing and an AAB for Google Play. | 80 |
| B | ApkBox: Code to App Converter | 29 | Turn HTML, a website or a ZIP into a signed Android APK and AAB. | 64 |
| C | ApkBox: Web to APK | 18 | Website to app builder for Android. Use a URL, HTML or a ZIP to make an AAB. | 76 |

A covers both measured phrases and leads with the clearest one. B relies on the less certain phrase and sits close to the 30-character limit. C uses an unmeasured title phrase.

## Full description

2,541 characters of 4,000. Paste only the text inside the block.

```
Turn your website into an Android app with ApkBox. Give it a website address, some HTML code or a ZIP of your site, and build an APK for testing and an AAB for Google Play. You don't need to write Android code.

Start from what you already have
- A live website: enter its address. The app shows your website, so visitors see your latest pages.
- HTML code: paste HTML, CSS and JavaScript. ApkBox works as a code to app converter for web pages.
- A folder or ZIP: import your whole site, with its styles, scripts and images kept together.
- A template: start from a ready-made website design.

Pages bundled from HTML or a site folder open offline, as long as they don't rely on content loaded from the internet. An app made from a live website needs a connection.

Two files, two jobs
The APK is the file you install on a phone to try your app. The AAB is the Android App Bundle you upload when publishing a new app on Google Play. Build just the APK, or both together.

Make it look like your brand
- Choose the name, icon, theme colour and splash screen
- Add a top bar, bottom tabs, a side menu or a floating button
- Set up pull to refresh, zoom, link handling and an offline page

Add extras only when your site needs them
- Camera, microphone, location or notification access
- Push notifications through your own Firebase project
- Banner, interstitial and rewarded ads in the app you build, using your own ad network account

Keep control of your app
Create a signing key in ApkBox or import one you already have. A new Google Play build needs your own key, so export a backup and keep it safe. You'll need the same key for every update. You can reopen a saved project to build an update, duplicate it, or export the Android Studio project.

How a build works
1. Pick your source.
2. Enter the app name and package name.
3. Adjust the design and any options you want.
4. Choose a signing key and start the build.
5. Save the finished files on your phone.

Good to know
- Builds run on the ApkBox server, so building needs an internet connection.
- You don't need to create an account.
- Your server build files are deleted after 30 days, or when you delete the project.
- A site can have up to 1,000 files and 20 MB. Pasted HTML can be up to 1,500,000 characters.
- Only package a website or files that you own or have permission to use.
- Google Play reviews every app itself. Creating an AAB doesn't mean it will be approved.

If you've been looking for a web to APK or HTML to APK tool, pick your source and build your first app.
```

Every option above passed a character-count check. Play Console has the final say.

## Screenshots

**Capture required** for every frame. No store screenshots exist yet. `.screens/` holds development captures, which were not used as upload images.

- Size: 1080 × 1920 portrait, JPEG or 24-bit PNG without transparency, up to 8 MB.
- Layout: background `#FFF6EE`, title `#231816` at about 64 px, subtitle at about 32 px, accent `#EE7B45`. Caption in the top fifth. Real app screen large below it.
- Demo content: app name `Harbour Notes`, a site you own or an ApkBox template. No personal files, keys or email addresses.
- Do not add prices, ratings, rankings or install buttons.

| # | Title | Subtitle | Real screen to capture | Alt text |
|---|---|---|---|---|
| 1 | Your finished app, ready | APK and AAB from one build | Build result with Save APK and Save AAB visible | ApkBox build result with Save APK and Save AAB buttons |
| 2 | Start with a website | Paste your address | Source step with a website URL entered | ApkBox source screen with a website address entered |
| 3 | Or bring your HTML | Paste code or import a ZIP | HTML source with pasted sample code | ApkBox screen for pasting HTML code |
| 4 | Make it look yours | Icon, colour and splash screen | Splash customisation with a preview | ApkBox splash screen design with a preview |
| 5 | Add tabs or a menu | Help people find their way | Navigation step with bottom tabs set up | ApkBox navigation settings showing bottom tabs |
| 6 | Sign with your own key | Keep the same key for updates | Signing step with an own key selected | ApkBox signing screen with a developer key selected |

Frame 1 needs one real demo build. Store captures under `ASO/uk-screenshots/01.png` to `06.png` when made.

- Feature graphic: 1024 × 500, no transparency. Centre the words `Website to app` with the finished-build screen from frame 1.
- Icon: 512 × 512, 32-bit PNG with alpha, up to 1,024 KB. Check the existing ApkBox icon at 48 px beside competitors before launch.
- The in-app interface is the default English, which uses US spellings such as "color". Keep the real interface text as it is.

## Product and growth notes

- **Market.** UK search demand for this job is low. The `en-GB` translation is cheap to keep because the same ranking idea is used in the US. There is no revenue data to judge value.
- **First success.** A new user saves an APK or AAB. The wizard has 12 steps before Review, and a new AAB build needs an own key. Watch drop-off at Details and Signing.
- **Return use.** People come back to update or rebuild an app. Saved projects and Update this app support that. No daily-habit feature is needed.
- **Economics.** No paid tier was found in ApkBox. Each build uses server time. After launch, record server cost per saved build before spending on ads.
- **Experiment.** Control: frame 1 shows the finished build. Variant: the website URL screen goes first. Only for `en-GB`, using a localised store listing experiment. Metric: the Console's store listing conversion. Guardrail: first-build success rate. As an illustration, seeing a rise from 25% to 30% needs about 1,251 visitors per version, so collect at least two full weeks and keep the control if the result is unclear. The 25% is an assumption, not measured data.

## UK launch roadmap

1. Set the support email in admin settings and use the same address as the Play contact email. Deploy the local Support changes first, because the live `/support` endpoint did not exist at the last check.
2. Confirm the privacy page `https://webtoapk.mercury5.in/privacy` and complete Data safety from `ASO/Data-safety.md`.
3. Make one real demo build and capture the six screenshots.
4. If your Play Console is a personal account created after 13 Nov 2023, run the required closed test of at least 12 testers for 14 continuous days.
5. Choose the Tools category. Add English (United Kingdom) in the store listing translations and paste this copy.
6. Open the UK to users. Leave the title unchanged for 14 days.
7. On days 1, 7 and 14 record crashes, UK store visitors, installs and first saved builds.
8. On day 14 recheck UK rank and volume for `website to app` and `code to app converter`.

Stop before scaling if builds fail, the privacy page is down or the support email is empty.

## Draft audit

Four of ten factors could be assessed on this draft:

- Search intent: pass. E2, E3 and E5 support the chosen phrases.
- Title clarity: pass for wording. Truncation on a device was not checked.
- Short description: pass. It adds HTML input and both output files.
- Full description: pass. Each claim maps to C1–C11.

Icon, screenshots, reviews, conversion and activation need real assets or live data. Locale, category and audience fit still needs a Console preview.

## Coverage

| Module | Status |
|---|---|
| Context, claims | Done |
| Data | Done with 3 AppTweak calls; AsoBeast had no usable data |
| Market | Done, limited to search data |
| Competitors | Partial, competitor screenshots not inspected |
| Reviews | Partial, 12 competitor reviews |
| Keywords | Done |
| Audit | Partial, 4 of 10 |
| Positioning, listing, locale | Done |
| Creative | Draft, capture required |
| Activation, retention, revenue, metrics | Notes only, no live data |
| Experiment, launch | Draft |
| QA | Text counts checked; draft only |

## Next country

Canada. Use a separate Canadian keyword check.
