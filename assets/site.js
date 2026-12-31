'use strict';

// Set this to the verified ApkBox Google Play listing once it is live.
const PLAY_STORE_URL = '';
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

if (PLAY_STORE_URL.startsWith('https://play.google.com/store/apps/details?id=')) {
  $$('a[href="contact.html?topic=availability"]').forEach(link => {
    link.href = PLAY_STORE_URL;
    link.textContent = 'Get ApkBox on Google Play';
  });
  $$('.pitch [data-demo], .closer [data-demo]').forEach(link => {
    link.href = PLAY_STORE_URL;
    link.removeAttribute('data-demo');
    link.textContent = 'Get it on Google Play';
  });
  const howLink = $('.actions .light');
  if (howLink) {
    howLink.href = '#demo';
    howLink.dataset.demo = '';
    howLink.textContent = 'Try the demo';
  }
}

const menuButton = $('.menu-button');
const nav = $('#nav');
const narrow = matchMedia('(max-width:780px)');
function menu(open) {
  nav.classList.toggle('show',open);
  menuButton.hidden = !narrow.matches;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menu(false);
menuButton.addEventListener('click', () => {
  const open = !nav.classList.contains('show');
  menu(open);
  if (open) $('a',nav).focus({preventScroll:true});
});
narrow.addEventListener('change', () => menu(false));
document.addEventListener('click', e => {
  if (!menuButton.contains(e.target)) menu(false);
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.top')) menu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('show')) {
    menu(false);
    menuButton.focus();
  }
});

const steps = $$('[data-step]');
let selected = 0;
steps.forEach((button, i) => button.addEventListener('click', () => {
  selected = i;
  steps.forEach((item, j) => {
    item.setAttribute('aria-expanded', String(i === j));
    $('#step' + j).hidden = i !== j;
    $('#visual' + j).hidden = i !== j;
  });
}));

// Local-only demo. Source text is never rendered, executed or fetched.
const demo = $('#demo');
if (demo) {
  const name = $('#app-name');
  const url = $('#web');
  const html = $('#markup');
  const stages = $$('.stage',demo);
  const header = $('#demo-title');
  const error = $('#demo-error');
  const titles = ['Start with your site','Make it yours','Explore both files'];
  const next = $('#next');
  let index = 0;
  let source = 'url';

  function previewName() {
    const label = name.value.trim() || 'Your app';
    $$('.sample-title').forEach(el => el.textContent = label);
    $$('.app-sample', demo).forEach(el => el.textContent = Array.from(label)[0].toUpperCase());
  }
  function show(n) {
    index = n;
    error.textContent = '';
    previewName();
    $('#source-text').textContent = source === 'url' ? url.value.trim() : 'Pasted HTML';
    stages.forEach((stage, i) => stage.hidden = i !== n);
    header.textContent = titles[n];
    $('progress', demo).value = n + 1;
    $('#meter').textContent = 'Step ' + (n + 1) + ' of 3';
    $('#prev').hidden = n === 0;
    $('#request').hidden = n !== 2;
    next.hidden = n === 2;
    next.textContent = n === 0 ? 'Continue' : 'Preview files';
    header.focus({preventScroll:true});
    demo.scrollTop = 0;
  }
  $$('[data-demo]').forEach(link => link.addEventListener('click', e => {
    e.preventDefault();
    demo.showModal();
    const requested = link.closest('.demo-stage') ? selected : 0;
    show(requested === 0 || !validSource() ? 0 : requested === 2 && !name.value.trim() ? 1 : requested);
  }));
  $('.dismiss', demo).addEventListener('click', () => demo.close());
  demo.addEventListener('click', e => { if(e.target === demo) demo.close(); });
  $('#prev').addEventListener('click', () => show(index - 1));
  $$('[data-mode]').forEach(button => button.addEventListener('click', () => {
    source = button.dataset.mode;
    error.textContent = '';
    $$('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    $('#web-label').hidden = source !== 'url';
    $('#html-label').hidden = source !== 'html';
  }));
  $$('[data-color]').forEach(button => button.addEventListener('click', () => {
    $$('[data-color]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    demo.style.setProperty('--sample',button.dataset.color);
  }));
  name.addEventListener('input', previewName);
  function validSource() {
    if (source === 'html') return html.value.trim().length > 0;
    const raw = url.value.trim();
    if (/^[a-z][a-z0-9+.-]*:\/\//i.test(raw) && !/^https?:\/\//i.test(raw)) return false;
    try {
      const parsed = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw);
      return !parsed.username && !parsed.password && /^https?:$/.test(parsed.protocol)
        && parsed.hostname.includes('.') && !parsed.hostname.startsWith('.') && !parsed.hostname.endsWith('.');
    } catch { return false; }
  }
  $('#builder').addEventListener('submit', e => {
    e.preventDefault();
    if (index === 0 && !validSource()) {
      error.textContent = source === 'url' ? 'Enter a website address such as example.com.' : 'Paste your HTML to continue.';
      (source === 'url' ? url : html).focus();
      return;
    }
    if (index === 1 && !name.value.trim()) {
      error.textContent = 'Enter an app name.';
      name.focus();
      return;
    }
    if (index < 2) show(index + 1);
  });
}

const contact = $('#contact-form');
if (contact) {
  const address = $('.mail-line a').textContent;
  const topic = $('#topic');
  const message = $('#message');
  const requested = new URLSearchParams(location.search).get('topic');
  if (Array.from(topic.options).some(item => item.value === requested)) topic.value = requested;
  function hint() {
    message.placeholder = {
      support:'What were you building? Tell us the step and any error you saw.',
      availability:'I’d like to try ApkBox. How can I get the Android app?',
      privacy:'Tell us which project or message your request concerns.',
      feedback:'What would you like to see in ApkBox?'
    }[topic.value] || 'How can we help?';
  }
  topic.addEventListener('change',hint);
  hint();
  $('#copy').addEventListener('click',async () => {
    try {
      await navigator.clipboard.writeText(address);
      $('#copy-note').textContent = 'Email address copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents($('.mail-line a'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      $('#copy-note').textContent = 'Address selected. Use Copy on your device.';
    }
  });
  message.addEventListener('input', () => message.setCustomValidity(''));
  contact.addEventListener('submit', e => {
    e.preventDefault();
    if (!message.value.trim()) {
      message.setCustomValidity('Enter your message first.');
      message.reportValidity();
      return;
    }
    const subject = 'ApkBox – ' + topic.selectedOptions[0].textContent;
    $('#mail-note').textContent = 'Send the draft from your email app. If it didn’t open, copy your message and email ' + address + '.';
    location.href = 'mailto:' + address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message.value.trim());
  });
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(entries => entries.forEach(({isIntersecting,target}) => {
    if (!isIntersecting) return;
    target.classList.remove('wait');
    io.unobserve(target);
  }), {rootMargin:'0px 0px 60px 0px'});
  $$('.reveal').forEach(section => {
    if(section.getBoundingClientRect().top > innerHeight) {
      section.classList.add('wait');
      io.observe(section);
    }
  });
}

