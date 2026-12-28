import { mkdir, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createCanvas, GlobalFonts, loadImage } from "@napi-rs/canvas";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://chatonet.com";
const REG = "https://lipahub.com/register.php?ref=MartinKe";
const WA = "https://wa.me/254119098794";
const WA_CONTACT = `${WA}?text=${encodeURIComponent("Hello, Interested in ChatoNet")}`;
const EMAIL = "helmarmartin98@gmail.com";

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function current(pathname, href) {
  if (href === "/") return pathname === "/" ? ' aria-current="page"' : "";
  return pathname === href || pathname.startsWith(href) ? ' aria-current="page"' : "";
}

function shell({ title, description, pathname, body, noindex = false }) {
  const canonical = SITE + (pathname === "/" ? "/" : pathname);
  const websiteSchema = pathname === "/"
    ? `<script type="application/ld+json">
{"@context":"https://schema.org","@type":"WebSite","name":"ChatoNet","alternateName":"ChatoNet International","url":"https://chatonet.com/"}
</script>
`
    : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow"}">
<meta name="author" content="ChatoNet">
<meta name="theme-color" content="#ede9fe">
<script>
(function () {
  try {
    if (localStorage.getItem("chatonet.theme") !== "dark") {
      document.documentElement.setAttribute("data-theme", "light");
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", "#ede9fe");
    }
  } catch (e) {}
})();
</script>
<meta name="application-name" content="ChatoNet">
<link rel="canonical" href="${canonical}">
<meta property="og:site_name" content="ChatoNet">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}/assets/og-chatonet.png?v=4">
<meta property="og:image:alt" content="ChatoNet - Connect. Chat. Explore Opportunities.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE}/assets/og-chatonet.png?v=4">
${websiteSchema}
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png">
<link rel="icon" type="image/png" sizes="512x512" href="/favicon-512.png">
<link rel="apple-touch-icon" href="/favicon-192.png">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/chatonet.css?v=68">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <a class="brand" href="/"><img src="/assets/logo.svg?v=2" alt="" width="40" height="40"><span class="brand-text"><strong>ChatoNet</strong><em>Connect. Chat. Earn</em></span></a>
  <button class="theme-toggle" type="button" data-theme-toggle aria-pressed="true" aria-label="Switch to the existing colour" title="Existing colour">
    <svg class="theme-icon theme-icon-sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
    <svg class="theme-icon theme-icon-moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15.2 3.2A8.6 8.6 0 1 0 20.8 15 7 7 0 0 1 15.2 3.2z" fill="currentColor"/></svg>
  </button>
  <a class="btn btn-gold header-join" href="${REG}" target="_blank" rel="noopener noreferrer">Join</a>
  <button class="nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="site-nav">Menu</button>
  <nav class="nav" id="site-nav" data-nav>
    <p class="menu-label">Activities</p>
    ${activities.map(([title, , href]) => `<a href="${href}"${current(pathname, href)}>${esc(title)}</a>`).join("")}
    <a class="btn btn-gold menu-join" href="${REG}" target="_blank" rel="noopener noreferrer">Join ChatoNet</a>
    <a class="btn btn-wa menu-contact" href="${WA_CONTACT}" target="_blank" rel="noopener noreferrer">Contact Us</a>
  </nav>
</header>
<main id="main">${body}</main>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <strong>Explore</strong>
      <div class="link-list">
        <a href="/chat/">Chat with foreigners</a>
        <a href="/activities/">Activities</a>
        <a href="/bonus/">Welcome bonus</a>
      </div>
    </div>
  </div>
  <div class="wrap fine" style="margin-top:18px">Copyright © 2026 ChatoNet. Designed with ❤️ by ChatoNet. All rights reserved.</div>
</footer>
<script src="/assets/chatonet.js?v=26" defer></script>
<script src="/pwa-install.js?v=7" defer></script>
</body>
</html>`;
}

const activities = [
  ["Chat with foreigners", "Open a conversation with people in other countries. You can use your phone or laptop.", "/chat/", "activity-chat.jpg", "Active"],
  ["Spin and win", "Spin the wheel and collect an activity reward. Credits are added to your own account.", "/spin/", "activity-spin.jpg", "Active"],
  ["Trivia challenges", "Answer questions and keep your score. The credits that you get on the trivia challenges are added to your account directly.", "/trivia/", "activity-trivia.jpg", "Active"]
];

function startLink() {
  return `<a class="btn btn-gold start-btn" href="${REG}" target="_blank" rel="noopener noreferrer">Start</a>`;
}

function activityCards(featured) {
  return activities.map(([title, text, href, image, label], index) => {
    const cls = index === 0 && featured ? "card feature-card" : "card";
    const frame = image === "activity-spin.jpg" ? " card-photo-spin" : "";
    const start = href === "/chat/"
      ? `<a class="btn btn-gold start-btn start-chat-pop" href="${REG}" target="_blank" rel="noopener noreferrer">Start Chat</a>`
      : startLink();
    const photoVer = image === "activity-spin.jpg" ? "3" : "2";
    return `<article class="${cls}"><a class="card-link" href="${href}"><img class="card-photo${frame}" src="/assets/activities/${image}?v=${photoVer}" alt=""><div class="icon-row"><span class="pill pill-live">Active</span></div><h3>${title}</h3><p class="muted">${text}</p><p class="meta" style="margin-top:auto">${label}</p></a>${start}</article>`;
  }).join("");
}

function countryChip(code, name) {
  return `<li><img src="/assets/flags/${code}.svg" alt="" width="28" height="20"> ${name}</li>`;
}

function activeCountries() {
  const east = [["ug", "Uganda"], ["ke", "Kenya"], ["tz", "Tanzania"], ["rw", "Rwanda"], ["bi", "Burundi"], ["ss", "South Sudan"], ["so", "Somalia"], ["cd", "DR Congo"], ["et", "Ethiopia"], ["er", "Eritrea"], ["dj", "Djibouti"]];
  const other = [["zm", "Zambia"], ["bw", "Botswana"], ["ng", "Nigeria"], ["gh", "Ghana"], ["cm", "Cameroon"]];
  return `<div class="active-countries">
      <h3>Countries where it's active</h3>
      <div class="country-group">
        <p class="kicker">East Africa</p>
        <ul class="country-list">${east.map(([code, name]) => countryChip(code, name)).join("")}</ul>
      </div>
      <div class="country-group">
        <p class="kicker">Other countries</p>
        <ul class="country-list">${other.map(([code, name]) => countryChip(code, name)).join("")}<li>99+ others</li></ul>
      </div>
    </div>`;
}

const articles = [
  {
    slug: "respectful-conversations",
    title: "How to start a respectful conversation across countries",
    category: "Communication",
    description: "A short guide to introductions, listening, and boundaries in international chat.",
    paragraphs: [
      "A good conversation usually starts smaller than people expect. Say who you are, mention one ordinary detail from your day, and leave room for the other person to answer. A greeting that assumes friendship too quickly can feel confusing, especially when you do not share a language or a city.",
      "Ask questions that a stranger can answer comfortably: food, weather, study, music, or a festival. Avoid questions about money, home address, identification documents, or romantic plans. If someone asks you for a payment, a code, or a private photo, stop and use the account tools on the registration platform rather than continuing in the chat.",
      "Language mistakes are part of exchange. Repeat a word you did not catch, or type it slowly. Short sentences travel better than long speeches. If you are practicing Swahili, Luganda, or another language, agree on that before the chat so both people know it is practice.",
      "End clearly. Thank the person, say you are leaving, and do not promise a meeting or a payment you cannot keep. ChatoNet does not match people inside this website. Conversation access, if it is available to you, opens from your registered account."
    ]
  },
  {
    slug: "practice-a-language",
    title: "Practice a language for fifteen minutes",
    category: "Language exchange",
    description: "A simple daily routine for Swahili, Luganda, and other languages you are learning.",
    paragraphs: [
      "Fifteen quiet minutes can be enough. Spend three minutes reading yesterday’s phrases aloud. Spend five minutes writing four new sentences about your real day. Spend the last minutes saying them without looking.",
      "Use phrases you can check. For Swahili, “Jina langu ni…” means “My name is…” and “Asante” means “Thank you.” For Luganda, “Oli otya?” means “How are you?” and “Webale” means “Thank you.” Stop when you are unsure rather than inventing a sentence.",
      "Keep a small notebook with three columns: the phrase, the meaning, and a sentence of your own. Review only the phrases you missed. This is more useful than collecting a long list you never say.",
      "A teacher connection is not live on ChatoNet yet. Until it is, use these public lesson notes and, if you want conversation practice, open a chat account through the official registration page."
    ]
  },
  {
    slug: "creative-learning",
    title: "Creative habits for digital learning",
    category: "Digital learning",
    description: "Ways to stay with an online lesson without turning it into a race.",
    paragraphs: [
      "Choose one lesson and finish it before opening another tab. Write a single sentence at the end: what you can now do that you could not do at the start. That sentence is your progress note.",
      "Creative work needs a limit. A sketch, a short recording, or a five-line explanation is complete when it communicates one idea. Longer is not automatically better.",
      "Turn off alerts for the length of the lesson. If you stop, mark the lesson incomplete. ChatoNet course checkboxes are stored in this browser so you can return, and they are not a certificate.",
      "Share work only when you are comfortable. Do not post another person’s chat, photo, or voice note. Creative exchange still needs permission."
    ]
  },
  {
    slug: "reading-with-focus",
    title: "Reading an online article with focus",
    category: "Online education",
    description: "How to use the ChatoNet reading view and keep a honest progress mark.",
    paragraphs: [
      "Read the title and the first paragraph before you decide the article is for you. If it is not, leave it. Attention is a limited tool.",
      "The progress bar on a ChatoNet article follows how far the text has moved through the screen. It is saved in this browser. It does not mean a teacher reviewed your reading, and it does not pay a reward.",
      "When you finish, write one question the article did not answer. That question is a better memory aid than highlighting every line.",
      "Come back a day later and try to explain the article without opening it. What you can still say is what you actually learned."
    ]
  }
];

const courses = [
  {
    slug: "communication",
    title: "International communication basics",
    category: "Communication",
    description: "Four short lessons on greetings, clarity, safety, and closing a conversation.",
    lessons: [
      ["Greetings", "Use your name, your country, and one simple question. Let the other person choose how much to share."],
      ["Clarity", "Prefer short sentences. If you switch languages, say so. Ask for the spelling of a word you want to keep."],
      ["Safety", "Do not send passwords, payout details, or private documents in a chat. Report pressure inside the registered account, not by moving to a private number."],
      ["Closing", "Thank the person and say goodbye. A clear ending is part of a respectful exchange."]
    ]
  },
  {
    slug: "digital-skills",
    title: "Digital learning habits",
    category: "Online education",
    description: "Four lessons on planning study time, notes, reviews, and honest progress.",
    lessons: [
      ["A small plan", "Pick a start time and one lesson. Protect that block from extra tabs."],
      ["Notes", "Write what you will use tomorrow, not everything you saw."],
      ["Review", "The next day, recall the lesson before you reread it."],
      ["Progress", "Mark a lesson complete only after you can explain it. The mark stays on this device."]
    ]
  }
];

const products = [
  ["study-journal", "Language study journal", "Notes", "USD 8", "journal.png", "A notebook for phrase practice, with space for meanings and your own sentences."],
  ["practice-headset", "Practice headset", "Audio", "USD 18", "headset.png", "A headset for listening back to pronunciations and music lessons."],
  ["desk-lamp", "Reading lamp", "Study", "USD 14", "lamp.png", "A small lamp for evening reading and course work."],
  ["phrase-cards", "Phrase cards", "Notes", "USD 6", "cards.png", "Cards for Swahili and Luganda greetings you can review each day."],
  ["phone-accessories", "Phone Accessories", "Accessories", "$5", "phone.png", "A simple phone accessory. The price is shown in US dollars."],
  ["fashion-items", "Fashion Items", "Fashion", "$10", "fashion.png", "A fashion item with its price shown in US dollars."],
  ["beauty-products", "Beauty Products", "Beauty", "$8", "beauty.png", "A beauty product with its price shown in US dollars."],
  ["bags", "Bags", "Bags", "$12", "bag.png", "A bag with its price shown in US dollars."],
  ["watches", "Watches", "Watches", "$15", "watch.png", "A watch with its price shown in US dollars."]
];

const aiLessons = [
  ["what-tools-do", "What AI tools can and cannot do", "AI tools", "A tool can draft, sort, and explain. It can also be wrong. Check names, translations, and numbers before you use them."],
  ["clear-prompts", "Writing a clearer prompt", "AI skills", "Say the task, the audience, the length, and what to leave out. A short prompt with those four parts is easier to correct."],
  ["study-plans", "A study plan with AI assistance", "AI productivity", "Ask for a seven-day plan of fifteen-minute sessions. Then delete anything you do not understand. The plan is a draft, not a teacher."],
  ["everyday-productivity", "Everyday productivity", "AI productivity", "Use a tool to turn messy notes into a list. Keep the decisions yourself. Do not paste private chats or account passwords."],
  ["plan-a-video", "Plan a short video", "Video creation", "Write a beginning, one example, and an ending. A storyboard is enough for a first lesson. This page does not generate or pay for a video."]
];

function pageHero(kicker, title, lede) {
  const skip = new Set(["Promotion", "Dashboard", "Account", "Referrals", "About", "Support", "Terms", "Privacy", "Admin", "404"]);
  const start = skip.has(kicker) ? "" : `<div class="hero-actions">${startLink()}</div>`;
  return `<div class="wrap page-hero"><p class="kicker">${kicker}</p><h1>${title}</h1><p class="lede">${lede}</p>${start}</div>`;
}

const pages = [];

pages.push({
  pathname: "/",
  title: "ChatoNet - Connect. Chat. Explore Opportunities.",
  description: "ChatoNet - Connect. Chat. Explore Opportunities.",
  body: `<section class="hero-band"><div class="wrap hero">
    <div class="hero-copy">
      <h1><span class="hero-welcome">Welcome to ChatoNet</span><span class="hero-type" data-hero-type><span class="sr-only">Connect. Chat. Discover opportunities.</span><span class="hero-type-sizer" aria-hidden="true">Connect. Chat. <em>Discover opportunities.</em></span><span class="hero-type-live" aria-hidden="true"></span></span></h1>
      <script>(function(){try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("type-ready");}catch(e){}})();</script>
      <p class="lede">ChatoNet is a home of digital activities and earning opportunities. Choose your country, send two free messages, then create an account.</p>
      <div class="hero-actions">
        <a class="btn btn-gold btn-pop start-chat-pop" href="${REG}" target="_blank" rel="noopener noreferrer">Book Chat</a>
        <a class="btn btn-live" href="/chat/">How chat works</a>
        <a class="btn btn-wa" href="${WA_CONTACT}" target="_blank" rel="noopener noreferrer">Contact Us</a>
      </div>
    </div>
    <div class="hero-media"><picture><source media="(max-width: 700px)" srcset="/assets/hero/phones-phone.jpg?v=1"><img src="/assets/hero/phones.jpg?v=2" alt="People chatting on their phones" width="1600" height="582"></picture></div>
    <div class="hero-side">
    <div class="lgc-stack" data-live-chat>
      <aside class="lgc-card" aria-label="Live Global Chat">
        <header class="lgc-head">
          <div class="lgc-title">
            <span class="live-dot" aria-hidden="true"></span>
            <h2>Live Global Chat</h2>
          </div>
          <p class="lgc-status">
            <strong data-live-count>208+</strong>
            <span data-live-count-label>People online</span>
          </p>
        </header>
        <div class="lgc-body">
          <p class="lgc-foreigners-title">Live foreigners online</p>
          <ul class="lgc-people" data-live-people></ul>
          <div class="lgc-africans" data-live-africans>
            <p class="lgc-africans-title">Africans online</p>
            <ul class="lgc-african-list" data-live-african-list></ul>
          </div>
        </div>
      </aside>
      <div class="lgc-ticker" data-live-ticker aria-label="Illustrative activity examples">
        <p class="lgc-ticker-live"><span class="lgc-ticker-live-dot" aria-hidden="true"></span>LIVE</p>
        <div class="lgc-ticker-viewport">
          <div class="lgc-ticker-track" data-live-ticker-track></div>
        </div>
      </div>
    </div>
    </div>
  </div></section>
  <section class="wrap section">
    <h2>Start with three steps</h2>
    <div class="grid-3 steps" style="margin-top:16px">
      <article class="card step"><h3>Register</h3><p class="muted">Create your ChatoNet account and activate it to open chat and your welcome bonus.</p><p style="margin-top:14px"><a class="btn btn-gold btn-pop" href="${REG}" target="_blank" rel="noopener noreferrer">Sign up</a></p></article>
      <article class="card step"><h3>Open chat</h3><p class="muted">Start a conversation from your account. Say hello, pick a topic, and practice a language together.</p></article>
      <article class="card step"><h3>Withdraw at your own pleasure</h3><p class="muted">Withdraw your earnings at your own pleasure and receive them on your mobile money, bank, or crypto.</p></article>
    </div>
  </section>
  <section class="wrap section">
    <div class="bonus-band">
      <div>
        <p class="kicker">Welcome bonus</p>
        <h2>A promotion</h2>
        <p>Kenya: KSH 300. Other regions: USD 3. Added to your active account wallet and credited for active users immediately after activation.</p>
        <p style="margin-top:12px"><a class="btn btn-gold btn-pop" href="/bonus/">Read eligibility</a></p>
      </div>
      <div><div class="amount">KSH 300</div><p>Added to your Kenyan active accounts immediately after activation.</p></div>
      <div><div class="amount">USD 3</div><p>Added to active accounts in other regions immediately after activation. Each country with its own currency.</p></div>
    </div>
  </section>
  <section class="wrap section">
    <h2>Activities</h2>
    <p class="lede">Chat stays first. Every activity below is open.</p>
    <div class="activity-grid" style="margin-top:16px">${activityCards(true)}</div>
    ${activeCountries()}
  </section>
  <section class="wrap section grid-2 earn-row">
    <a class="btn btn-gold earn-btn" href="${REG}" target="_blank" rel="noopener noreferrer">Start earning</a>
    <article class="panel">
      <h2>Community</h2>
      <p class="muted">Contact buttons open WhatsApp at +254 119 098 794. Email is separate.</p>
      <div class="hero-actions">
        <a class="btn" href="${WA_CONTACT}" target="_blank" rel="noopener noreferrer">Contact Us</a>
        <a class="btn btn-ghost" href="${WA}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        <a class="btn btn-ghost" href="mailto:${EMAIL}">Email Support</a>
      </div>
    </article>
  </section>
  <section class="wrap section">
    <h2 class="faq-title">Frequently asked questions &amp; Answers</h2>
    <div class="grid-2 faq" style="margin-top:12px">
      <article class="panel"><h3>Where does chat happen?</h3><p class="muted">Choose your country on this site and send 2 free messages. Create an account when you want to continue.</p></article>
      <article class="panel"><h3>When is the welcome bonus credited?</h3><p class="muted">It is a promotion. It is added to your active account wallet and credited for active users immediately after activation.</p></article>
      <article class="panel"><h3>Is the welcome bonus already mine?</h3><p class="muted">It is a promotion. After activation it is added to your active account wallet. Active users are credited immediately after activation.</p></article>
      <article class="panel"><h3>Which link should I share?</h3><p class="muted">Share only the official registration URL published on the referral page.</p></article>
    </div>
  </section>`
});

pages.push({
  pathname: "/chat/",
  title: "Chat with foreigners — ChatoNet",
  description: "Start international conversation on ChatoNet through the official registration account. This page does not simulate a live chat.",
  body: `${pageHero("Chat", "Chat with foreigners", "Choose your country, then send 2 free messages. An account is only needed after those messages.").replace(startLink(), `<a class="btn btn-gold start-btn start-chat-pop" href="${REG}" target="_blank" rel="noopener noreferrer">Start Chat</a>`)}
  <section class="wrap section grid-2">
    <article class="panel">
      <h2>Start with your country</h2>
      <p class="muted">Pick your country, choose a language, and send your free messages on the next page.</p>
      <p style="margin-top:14px"><a class="btn btn-gold" href="${REG}" target="_blank" rel="noopener noreferrer">Choose country</a></p>
    </article>
    <article class="panel">
      <h2>What you can talk about</h2>
      <ul class="list">
        <li>Everyday life, study, food, music, and travel.</li>
        <li>Language practice in Swahili, Luganda, English, and other languages you actually speak.</li>
        <li>Culture, with patience for different habits and time zones.</li>
      </ul>
    </article>
  </section>
  <section class="wrap section">
    <div class="notice warn"><strong>Safety.</strong> Do not share passwords, wallet details, or identification documents. ChatoNet will not ask you to continue a chat on a private phone number. This page is not a messaging app.</div>
    <div class="grid-3" style="margin-top:14px">
      <article class="card"><h3>Be clear</h3><p class="muted">Short sentences are easier across languages.</p></article>
      <article class="card"><h3>Be patient</h3><p class="muted">People reply at different hours.</p></article>
      <article class="card"><h3>Be finished</h3><p class="muted">Say goodbye when you leave the conversation.</p></article>
    </div>
  </section>`
});

pages.push({
  pathname: "/chat/country/",
  title: "Choose your country — ChatoNet",
  description: "Choose your country before entering the free ChatoNet chat.",
  body: `<section class="wrap flow-page">
    <article class="lgc-card country-screen" data-country-page>
      <header class="lgc-head">
        <div class="lgc-title"><span class="live-dot" aria-hidden="true"></span><h2 id="country-title">Which country are you from?</h2></div>
      </header>
      <div class="lgc-body">
        <p class="muted v-country-note" data-country-suggest>Choose your country to continue.</p>
        <input class="v-search" type="search" data-country-search placeholder="Search countries" aria-label="Search countries">
        <ul class="v-country-list" data-country-list></ul>
        <p class="muted" data-country-empty hidden>No country matches that search.</p>
        <button class="lgc-join" type="button" data-country-continue disabled>Continue</button>
      </div>
    </article>
  </section>`
});

pages.push({
  pathname: "/chat/free/",
  title: "Free chat — ChatoNet",
  description: "Send your free messages in the ChatoNet global chat.",
  body: `<section class="wrap flow-page inbox-page" data-free-chat>
    <article class="inbox lgc-compose" data-free-compose>
      <header class="inbox-bar">
        <a class="inbox-back" href="/chat/country/" aria-label="Change country">←</a>
        <div class="inbox-avatar" data-inbox-avatar></div>
        <div class="inbox-id">
          <strong data-inbox-name>Chat</strong>
          <p><span class="inbox-online">Online</span> · <span data-inbox-place></span> <span data-inbox-flag></span></p>
        </div>
      </header>
      <p class="inbox-count" data-chat-count role="status">2 free messages remaining.</p>
      <div class="inbox-langs" data-chat-langs></div>
      <div class="inbox-thread" data-own-feed></div>
      <form class="inbox-form" data-chat-form>
        <label>Your answer<textarea data-chat-input maxlength="500" required placeholder="Answer their question"></textarea></label>
        <button class="btn btn-gold" type="submit" data-chat-send>Send</button>
      </form>
    </article>
  </section>`
});

pages.push({
  pathname: "/activities/",
  title: "Activities — ChatoNet",
  description: "Browse ChatoNet activities for chat with foreigners, spin and win, and trivia challenges.",
  body: `${pageHero("Activities", "Choose an activity", "Chat is listed first. Each activity is open and ready to use.")}
  <section class="wrap section"><div class="card-grid">${activityCards(false)}</div>${activeCountries()}</section>`
});

function wheelMarkup() {
  const segments = [
    ["Chat", "#1f4d3a", "#f7f1e6"],
    ["Trivia", "#b7791f", "#1f4d3a"],
    ["Spin", "#246247", "#f7f1e6"],
    ["Conversation", "#62456f", "#f7f1e6"],
    ["Practice quiz", "#b5523a", "#fffaf4"],
    ["Chat", "#2a3548", "#f7f1e6"]
  ];
  const cx = 160;
  const cy = 160;
  const radius = 150;
  const polar = (deg, dist) => {
    const rad = (deg * Math.PI) / 180;
    return [cx + dist * Math.sin(rad), cy - dist * Math.cos(rad)];
  };
  const wedges = segments.map((seg, index) => {
    const start = index * 60;
    const end = start + 60;
    const mid = start + 30;
    const [x0, y0] = polar(start, radius);
    const [x1, y1] = polar(end, radius);
    const [tx, ty] = polar(mid, 78);
    const [px, py] = polar(start, 138);
    const words = seg[0].split(" ");
    const label = words.length === 1
      ? esc(seg[0])
      : `<tspan x="${tx.toFixed(2)}" dy="-0.45em">${esc(words[0])}</tspan><tspan x="${tx.toFixed(2)}" dy="1.15em">${esc(words.slice(1).join(" "))}</tspan>`;
    return `<path d="M${cx} ${cy} L${x0.toFixed(2)} ${y0.toFixed(2)} A${radius} ${radius} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z" fill="${seg[1]}"/>
      <line x1="${cx}" y1="${cy}" x2="${x0.toFixed(2)}" y2="${y0.toFixed(2)}" stroke="#f6e7c1" stroke-width="2"/>
      <circle cx="${px.toFixed(2)}" cy="${py.toFixed(2)}" r="5" fill="#f8edd2" stroke="#8a5a12" stroke-width="1.2"/>
      <text x="${tx.toFixed(2)}" y="${ty.toFixed(2)}" fill="${seg[2]}" font-size="13" font-weight="650" text-anchor="middle" dominant-baseline="middle" transform="rotate(${mid} ${tx.toFixed(2)} ${ty.toFixed(2)})">${label}</text>`;
  }).join("");
  const bulbs = Array.from({ length: 18 }, (_, index) => {
    const angle = (index / 18) * Math.PI * 2 - Math.PI / 2;
    const x = 50 + 46.4 * Math.cos(angle);
    const y = 50 + 46.4 * Math.sin(angle);
    return `<i style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%"></i>`;
  }).join("");
  return `<div class="wheel-stage">
      <div class="wheel-rim">
        <div class="wheel-lights" aria-hidden="true">${bulbs}</div>
        <div class="wheel-rotor" data-wheel>
          <svg viewBox="0 0 320 320" aria-hidden="true">${wedges}</svg>
        </div>
        <div class="wheel-shine" aria-hidden="true"></div>
        <div class="wheel-hub" aria-hidden="true"></div>
        <div class="wheel-pointer" aria-hidden="true"></div>
      </div>
    </div>`;
}

pages.push({
  pathname: "/spin/",
  title: "Spin and win — ChatoNet",
  description: "Spin the ChatoNet wheel and collect an activity reward.",
  body: `${pageHero("Active", "Spin and win", "Give the wheel a spin. Your result is saved with your other activity rewards on this device.")}
  <section class="wrap section wheel-layout">
    <div>
      ${wheelMarkup()}
      <p style="text-align:center;margin-top:12px"><button class="btn btn-gold" type="button" data-spin>Spin</button></p>
      <p class="muted" style="text-align:center" data-spin-result>No spin yet.</p>
    </div>
    <div>
      <h2>Segments</h2>
      <ul class="legend">
        <li><i class="swatch" style="background:#1f4d3a"></i> Chat</li>
        <li><i class="swatch" style="background:#b7791f"></i> Trivia</li>
        <li><i class="swatch" style="background:#246247"></i> Spin</li>
        <li><i class="swatch" style="background:#62456f"></i> Conversation</li>
        <li><i class="swatch" style="background:#b5523a"></i> Practice quiz</li>
        <li><i class="swatch" style="background:#2a3548"></i> Chat</li>
      </ul>
      <h2 style="margin-top:18px">Rules</h2>
      <div class="notice">One spin at a time. The reward is an activity result, saved on this device and shown in your dashboard.</div>
      <ul class="list">
        <li>Each spin lands on one open activity.</li>
        <li>Results stay in your task history.</li>
        <li>Daily play is limited to five spins on this device.</li>
      </ul>
      <p class="fine" style="margin-top:14px">Prize-wheel photograph by Jesse James, <a href="https://commons.wikimedia.org/wiki/File:Wheel_of_Fortune_Live_(52568339335).jpg">CC BY 2.0</a>.</p>
    </div>
  </section>`
});

pages.push({
  pathname: "/trivia/",
  title: "Trivia challenges — ChatoNet",
  description: "Answer ChatoNet multiple-choice questions, see your score, and review practice categories. Rewards are not paid.",
  body: `${pageHero("Trivia", "Practice questions", "Choose a category, answer every question, and check your score. This quiz does not pay a reward.")}
  <section class="wrap section">
    <div class="notice">Reward information: payouts for trivia are not configured. A score is stored only in this browser.</div>
    <div data-quiz="practice" data-quiz-step class="quiz" style="margin-top:14px">
      <p data-quiz-progress class="muted"></p>
      <h2 data-quiz-heading="General knowledge">Category: General knowledge</h2>
      <h2 data-quiz-heading="World languages" hidden>Category: World languages</h2>
      <h2 data-quiz-heading="Digital learning" hidden>Category: Digital learning</h2>
      <fieldset class="q" data-group="General knowledge" data-correct="a"><legend>Which city is the capital of Kenya?</legend>
        <label class="choice"><input type="radio" name="g1" value="a"> Nairobi</label>
        <label class="choice"><input type="radio" name="g1" value="b"> Mombasa</label>
        <label class="choice"><input type="radio" name="g1" value="c"> Kisumu</label>
      </fieldset>
      <fieldset class="q" data-group="General knowledge" data-correct="b" hidden><legend>Which ocean is on the eastern side of Africa?</legend>
        <label class="choice"><input type="radio" name="g2" value="a"> Atlantic Ocean</label>
        <label class="choice"><input type="radio" name="g2" value="b"> Indian Ocean</label>
        <label class="choice"><input type="radio" name="g2" value="c"> Arctic Ocean</label>
      </fieldset>
      <fieldset class="q" data-group="General knowledge" data-correct="b" hidden><legend>How many horizontal stripes are on the Ugandan flag?</legend>
        <label class="choice"><input type="radio" name="g3" value="a"> Four</label>
        <label class="choice"><input type="radio" name="g3" value="b"> Six</label>
        <label class="choice"><input type="radio" name="g3" value="c"> Eight</label>
      </fieldset>
      <fieldset class="q" data-group="World languages" data-correct="b" hidden><legend>What does Swahili “Asante” mean?</legend>
        <label class="choice"><input type="radio" name="l1" value="a"> Hello</label>
        <label class="choice"><input type="radio" name="l1" value="b"> Thank you</label>
        <label class="choice"><input type="radio" name="l1" value="c"> Goodbye</label>
      </fieldset>
      <fieldset class="q" data-group="World languages" data-correct="a" hidden><legend>What does Luganda “Oli otya?” ask?</legend>
        <label class="choice"><input type="radio" name="l2" value="a"> How are you?</label>
        <label class="choice"><input type="radio" name="l2" value="b"> What is your name?</label>
        <label class="choice"><input type="radio" name="l2" value="c"> Where is the market?</label>
      </fieldset>
      <fieldset class="q" data-group="World languages" data-correct="c" hidden><legend>Which phrase means “My name is…” in Swahili?</legend>
        <label class="choice"><input type="radio" name="l3" value="a"> Habari yako</label>
        <label class="choice"><input type="radio" name="l3" value="b"> Kwaheri</label>
        <label class="choice"><input type="radio" name="l3" value="c"> Jina langu ni</label>
      </fieldset>
      <fieldset class="q" data-group="Digital learning" data-correct="b" hidden><legend>A useful study block on ChatoNet is closest to which habit?</legend>
        <label class="choice"><input type="radio" name="d1" value="a"> Opening every course at once</label>
        <label class="choice"><input type="radio" name="d1" value="b"> Finishing one short lesson</label>
        <label class="choice"><input type="radio" name="d1" value="c"> Sharing private chats publicly</label>
      </fieldset>
      <fieldset class="q" data-group="Digital learning" data-correct="a" hidden><legend>What should you do with an AI draft?</legend>
        <label class="choice"><input type="radio" name="d2" value="a"> Check it before you rely on it</label>
        <label class="choice"><input type="radio" name="d2" value="b"> Treat it as a certified teacher</label>
        <label class="choice"><input type="radio" name="d2" value="c"> Paste your passwords into it</label>
      </fieldset>
      <p data-quiz-explain role="status" class="lede"></p>
      <button class="btn" type="button" data-next hidden>Next Question</button>
      <p data-quiz-result role="status" class="lede"></p>
    </div>
  </section>`
});

pages.push({
  pathname: "/bonus/",
  title: "Welcome bonus — ChatoNet",
  description: "The ChatoNet welcome bonus is a promotion added to your active account wallet and credited immediately after activation.",
  body: `${pageHero("Promotion", "Welcome bonus", "This promotion is KSH 300 for Kenya and USD 3 for other regions. Each country with its own currency. It is added to your active account wallet and credited for active users immediately after activation.")}
  <section class="wrap section grid-2">
    <article class="panel"><p class="kicker">Your promotion</p><h2 data-bonus-place>Other regions</h2><p class="stat" data-bonus-amount>USD 3</p><p data-bonus-status class="muted"></p>
      <form data-profile-form class="form-grid" style="margin-top:12px">
        <label>Region for this display<select name="region"><option value="KE">Kenya</option><option value="OTHER">Other regions</option></select></label>
        <input type="hidden" name="displayName" value="">
        <button class="btn" type="submit">Update display</button>
        <p data-form-result class="muted" role="status"></p>
      </form>
    </article>
    <article class="panel">
      <h2>Eligibility</h2>
      <ul class="list">
        <li>Register through the official ChatoNet link and activate your account.</li>
        <li>One promotion per person.</li>
        <li>Kenya: KSH 300. Other regions: USD 3. Each country with its own currency.</li>
        <li>The promotion is added to your active account wallet.</li>
        <li>Active users are credited immediately after activation.</li>
      </ul>
      <p style="margin-top:12px"><a class="btn btn-gold" href="${REG}" target="_blank" rel="noopener noreferrer">Register</a></p>
    </article>
  </section>
  <section class="wrap section prose">
    <h2>Terms</h2>
    <p>The welcome bonus is a promotion. It is added to your active account wallet. Active users are credited immediately after activation. Kenya is credited KSH 300. Other regions are credited USD 3. Each country with its own currency.</p>
    <p>Duplicate accounts, misleading details, or a registration that does not use the official link fall outside this promotion.</p>
    <p>See also the <a href="/terms/">site terms</a> and your <a href="/dashboard/">dashboard status</a>.</p>
  </section>`
});

pages.push({
  pathname: "/dashboard/",
  noindex: true,
  title: "Dashboard — ChatoNet",
  description: "Your ChatoNet device dashboard for profile, learning progress, bonus status, and account notices.",
  body: `${pageHero("Dashboard", "Your space", "Profile preferences and learning progress on this device sit beside your welcome bonus promotion.")}
  <section class="wrap section dash" data-dashboard>
    <aside class="panel">
      <h2>Profile</h2>
      <p>Display name</p>
      <p class="stat" data-display-name>Not set on this device</p>
      <form data-profile-form class="form-grid">
        <label>Name on this device<input name="displayName" maxlength="40" type="text" autocomplete="nickname"></label>
        <label>Bonus region<select name="region"><option value="KE">Kenya</option><option value="OTHER">Other regions</option></select></label>
        <button class="btn" type="submit">Save on this device</button>
        <p data-form-result class="muted" role="status"></p>
      </form>
    </aside>
    <div class="grid-2">
      <article class="panel"><h3>Welcome bonus</h3><p data-bonus-place></p><p class="stat" data-bonus-amount></p><p data-bonus-status class="muted"></p><p><a href="/bonus/">Terms</a></p></article>
      <article class="panel"><h3>Account</h3><p class="muted">There is no login session on this website. Create an account on the registration platform.</p><p style="margin-top:8px"><a class="btn" href="${REG}" target="_blank" rel="noopener noreferrer">Register</a></p></article>
      <article class="panel"><h3>Active account wallet</h3><p class="stat" data-bonus-amount></p><p class="muted">The welcome bonus is a promotion. It is added to your active account wallet and credited for active users immediately after activation.</p></article>
      <article class="panel"><h3>Bonus credit</h3><p class="muted">Active users are credited immediately after activation. The amount is added to the active account wallet.</p></article>
      <article class="panel"><h3>Referral</h3><p class="muted">Share the official link. Tracking, if any, happens on the registration platform.</p><p style="margin-top:8px"><a href="/referrals/">Open referral page</a></p></article>
      <article class="panel"><h3>Learning progress</h3><p data-learning-summary class="muted"></p></article>
      <article class="panel"><h3>Task history</h3><ul class="list" data-task-history></ul></article>
      <article class="panel"><h3>Notifications</h3><ul class="list" data-notifications></ul></article>
    </div>
  </section>
  <section class="wrap section">
    <h2>Activities</h2>
    <div class="card-grid">${activityCards(false)}</div>
  </section>`
});

pages.push({
  pathname: "/login/",
  noindex: true,
  title: "Account access — ChatoNet",
  description: "ChatoNet accounts are created on the official registration page. This site does not host a separate password login.",
  body: `${pageHero("Account", "Registration and sign-in", "ChatoNet does not keep a local password database. New members use the official registration link. If you already have an account, use the sign-in option on that same registration site.")}
  <section class="wrap section panel">
    <p class="lede">The official destination is the ChatoNet referral registration URL. Please do not replace it with another link.</p>
    <p style="margin-top:14px"><a class="btn btn-gold" href="${REG}" target="_blank" rel="noopener noreferrer">Continue to registration</a></p>
  </section>`
});

pages.push({
  pathname: "/referrals/",
  title: "Referral link — ChatoNet",
  description: "Use the official ChatoNet registration and referral URL. Do not replace it with a different address.",
  body: `${pageHero("Referrals", "Official registration link", "Share this URL when the platform asks for the ChatoNet referral destination. Referral counts are not stored on this website.")}
  <section class="wrap section panel">
    <label>Registration URL<input id="ref-url" readonly value="${REG}"></label>
    <p style="margin-top:12px"><button class="btn" type="button" data-copy="#ref-url">Copy link</button> <a class="btn btn-gold" href="${REG}" target="_blank" rel="noopener noreferrer">Open registration</a></p>
    <p class="fine" style="margin-top:12px">If the registration platform tracks referrals, it does so after this link is used. ChatoNet does not invent referral totals.</p>
  </section>`
});

pages.push({
  pathname: "/about/",
  title: "About ChatoNet",
  description: "ChatoNet is a digital platform for international communication, language exchange, digital learning, and interactive activities.",
  body: `${pageHero("About", "About ChatoNet", "ChatoNet brings conversation, language exchange, and online education into one place, with a design and structure of its own.")}
  <section class="wrap section prose">
    <p>The most visible activity is chat with people in other countries. That chat remains on the registered account system. Spin and win and trivia challenges also live on this website.</p>
    <p>Every activity on the homepage is open. Chat still opens through your registered account. Spins and trivia scores stay with this browser.</p>
    <p>Support is available on WhatsApp at +254 119 098 794 and by email at ${EMAIL}.</p>
  </section>`
});

pages.push({
  pathname: "/contact/",
  title: "Contact ChatoNet",
  description: "Contact ChatoNet on WhatsApp at +254 119 098 794 or by email at helmarmartin98@gmail.com.",
  body: `${pageHero("Support", "Contact", "Message ChatoNet on WhatsApp or write to the support email. The WhatsApp number is +254 119 098 794.")}
  <section class="wrap section grid-3">
    <article class="panel"><h3>Contact Us</h3><p class="muted">Opens WhatsApp at +254 119 098 794.</p><p style="margin-top:10px"><a class="btn" href="${WA_CONTACT}" target="_blank" rel="noopener noreferrer">Contact Us</a></p></article>
    <article class="panel"><h3>WhatsApp</h3><p class="muted">The same number, ready for a direct chat.</p><p style="margin-top:10px"><a class="btn" href="${WA}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></p></article>
    <article class="panel"><h3>Email</h3><p class="muted">${EMAIL}</p><p style="margin-top:10px"><a class="btn btn-ghost" href="mailto:${EMAIL}">Email Support</a></p></article>
  </section>`
});

pages.push({
  pathname: "/terms/",
  title: "Terms — ChatoNet",
  description: "Terms for using the ChatoNet website, including promotions, learning tools, and activities that are not yet available.",
  body: `${pageHero("Terms", "Terms and conditions", "Last updated 2 November 2026.")}
  <section class="wrap section prose">
    <p>ChatoNet provides a website for international communication, language exchange, digital learning, and interactive activities. Chat accounts are created at the official registration URL. This website is not a second chat server.</p>
    <p>You agree not to misuse the site or attempt to break into it. Activity rewards and trivia scores on this website stay in your browser. They are not cash withdrawals.</p>
    <p>The welcome bonus is a promotion of KSH 300 for Kenya and USD 3 for other regions. Each country with its own currency. It is added to your active account wallet and credited for active users immediately after activation.</p>
    <p>Spin results and trivia scores stored in your browser can be cleared by you or by the browser. They are not a credential.</p>
    <p>Questions: <a href="mailto:${EMAIL}">${EMAIL}</a> or <a href="${WA}">WhatsApp +254 119 098 794</a>.</p>
  </section>`
});

pages.push({
  pathname: "/privacy/",
  title: "Privacy — ChatoNet",
  description: "How the ChatoNet website handles information stored in your browser and links to registration and support.",
  body: `${pageHero("Privacy", "Privacy policy", "Last updated 2 November 2026.")}
  <section class="wrap section prose">
    <p>This website can store a display name, a region choice for bonus display, and practice quiz scores in your browser. That information stays on your device. ChatoNet does not operate a member database from these pages.</p>
    <p>Registration happens on a separate site. Their handling of your account is covered by that site after you leave ChatoNet. WhatsApp messages are handled on WhatsApp’s platform.</p>
    <p>Email you send to ${EMAIL} is used to reply to your support request. Do not include passwords or payment card numbers.</p>
    <p>You can clear the local data by clearing this site’s storage in your browser.</p>
  </section>`
});

pages.push({
  pathname: "/admin/",
  noindex: true,
  title: "Activity status — ChatoNet",
  description: "Read-only status of ChatoNet activities. This page cannot create users, balances, or rewards.",
  body: `${pageHero("Admin", "Activity status", "This is a read-only map of what the static site can and cannot do. It is not a control panel for payments.")}
  <section class="wrap section table-wrap">
    <table>
      <thead><tr><th>Area</th><th>Status</th><th>Notes</th></tr></thead>
      <tbody>
        <tr><td>Chat handoff</td><td>Partial</td><td>Registration link is live. Messages stay on the account platform.</td></tr>
        <tr><td>Trivia challenges</td><td>Partial</td><td>The quiz works. Rewards are not paid.</td></tr>
        <tr><td>Spin and win</td><td>Active</td><td>Open on this website. Results are saved in the browser.</td></tr>
        <tr><td>Welcome bonus</td><td>Promotion</td><td>Added to the active account wallet and credited for active users immediately after activation.</td></tr>
      </tbody>
    </table>
  </section>`
});

pages.push({
  pathname: "/404.html",
  file: "404.html",
  noindex: true,
  title: "Page not found — ChatoNet",
  description: "This ChatoNet page is not available.",
  body: `${pageHero("404", "That page is not here", "Try the homepage, chat, or the activity list.")}
  <section class="wrap"><a class="btn" href="/">Back home</a></section>`
});

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function canvasOf(width, height, draw) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext("2d");
  draw(ctx, width, height);
  return canvas.toBuffer("image/png");
}

async function writePng(relative, buffer) {
  const file = path.join(root, relative);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, buffer);
}

function scene(ctx, w, h, a, b) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, a);
  g.addColorStop(1, b);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "rgba(255,250,244,0.18)";
  ctx.beginPath();
  ctx.arc(w * 0.82, h * 0.22, w * 0.18, 0, Math.PI * 2);
  ctx.fill();
}

function registerShareFonts() {
  const fonts = [
    ["C:\\Windows\\Fonts\\georgiab.ttf", "ChatoNet Serif"],
    ["C:\\Windows\\Fonts\\segoeui.ttf", "ChatoNet Sans"],
    ["C:\\Windows\\Fonts\\segoeuib.ttf", "ChatoNet Sans Bold"]
  ];
  for (const [file, name] of fonts) {
    try { GlobalFonts.registerFromPath(file, name); } catch {}
  }
}

function drawCover(ctx, image, w, h, focusY = 0.42) {
  const scale = Math.max(w / image.width, h / image.height);
  const dw = image.width * scale;
  const dh = image.height * scale;
  const dx = (w - dw) / 2;
  const dy = (h - dh) * focusY;
  ctx.drawImage(image, dx, dy, dw, dh);
}

function drawShareLogo(ctx, x, y, size) {
  ctx.fillStyle = "#d23b3b";
  roundRect(ctx, x, y, size, size, size * 0.28);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(x + size * 0.5, y + size * 0.32, size * 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = size * 0.07;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + size * 0.25, y + size * 0.64);
  ctx.quadraticCurveTo(x + size * 0.5, y + size * 0.4, x + size * 0.75, y + size * 0.64);
  ctx.stroke();
}

async function buildImages() {
  registerShareFonts();
  const photo = await loadImage(path.join(root, "assets/hero/phones.jpg"));
  await writePng("assets/og-chatonet.png", canvasOf(1200, 630, (ctx, w, h) => {
    drawCover(ctx, photo, w, h, 0.38);
    const wash = ctx.createLinearGradient(0, 0, w, h);
    wash.addColorStop(0, "rgba(28, 10, 18, 0.58)");
    wash.addColorStop(0.48, "rgba(76, 5, 25, 0.42)");
    wash.addColorStop(1, "rgba(67, 56, 202, 0.5)");
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, w, h);
    const vignette = ctx.createRadialGradient(w / 2, h / 2, 120, w / 2, h / 2, 620);
    vignette.addColorStop(0, "rgba(15, 23, 42, 0.08)");
    vignette.addColorStop(1, "rgba(15, 23, 42, 0.46)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255, 253, 248, 0.94)";
    roundRect(ctx, 318, 78, 564, 474, 28);
    ctx.fill();
    ctx.strokeStyle = "rgba(224, 177, 90, 0.7)";
    ctx.lineWidth = 2;
    roundRect(ctx, 318, 78, 564, 474, 28);
    ctx.stroke();

    drawShareLogo(ctx, 556, 112, 88);
    ctx.textAlign = "center";
    ctx.fillStyle = "#0f172a";
    ctx.font = "700 64px 'ChatoNet Serif', Georgia, serif";
    ctx.fillText("ChatoNet", 600, 268);
    ctx.fillStyle = "#e0b15a";
    ctx.fillRect(548, 292, 104, 4);
    ctx.fillStyle = "#334155";
    ctx.font = "600 22px 'ChatoNet Sans Bold', 'Segoe UI', sans-serif";
    ctx.fillText("ChatoNet - Connect. Chat. Explore Opportunities.", 600, 352);
    ctx.fillStyle = "#9f1239";
    ctx.font = "600 24px 'ChatoNet Sans', 'Segoe UI', sans-serif";
    ctx.fillText("chatonet.com", 600, 418);
    ctx.textAlign = "left";
  }));

  const icon = (size) => canvasOf(size, size, (ctx, w, h) => {
    ctx.fillStyle = "#d23b3b";
    roundRect(ctx, 0, 0, w, h, w * 0.28);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.32, w * 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = w * 0.07;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(w * 0.25, h * 0.64);
    ctx.quadraticCurveTo(w * 0.5, h * 0.4, w * 0.75, h * 0.64);
    ctx.stroke();
  });

  await writePng("favicon-48.png", icon(48));
  await writePng("favicon-192.png", icon(192));
  await writePng("favicon-512.png", icon(512));
  const png48 = icon(48);
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  const entry = Buffer.alloc(16);
  entry[0] = 48;
  entry[1] = 48;
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png48.length, 8);
  entry.writeUInt32LE(22, 12);
  await writeFile(path.join(root, "favicon.ico"), Buffer.concat([header, entry, png48]));

  const productArt = {
    "journal.png": (ctx, w, h) => {
      scene(ctx, w, h, "#f4efe6", "#e7d3b0");
      ctx.fillStyle = "#1f4d3a";
      roundRect(ctx, 70, 40, 220, 280, 16);
      ctx.fill();
      ctx.fillStyle = "#e3b15a";
      ctx.fillRect(150, 40, 18, 280);
    },
    "headset.png": (ctx, w, h) => {
      scene(ctx, w, h, "#1f4d3a", "#246247");
      ctx.strokeStyle = "#fffaf4";
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.arc(180, 170, 90, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = "#e3b15a";
      roundRect(ctx, 70, 160, 36, 70, 10);
      ctx.fill();
      roundRect(ctx, 254, 160, 36, 70, 10);
      ctx.fill();
    },
    "lamp.png": (ctx, w, h) => {
      scene(ctx, w, h, "#2a3548", "#b7791f");
      ctx.fillStyle = "#fffaf4";
      ctx.beginPath();
      ctx.moveTo(180, 50);
      ctx.lineTo(250, 180);
      ctx.lineTo(110, 180);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(168, 180, 24, 90);
      ctx.fillRect(130, 270, 100, 16);
    },
    "cards.png": (ctx, w, h) => {
      scene(ctx, w, h, "#fffaf4", "#f0d2c6");
      ctx.fillStyle = "#62456f";
      roundRect(ctx, 80, 70, 150, 200, 14);
      ctx.fill();
      ctx.fillStyle = "#1f4d3a";
      roundRect(ctx, 130, 110, 150, 200, 14);
      ctx.fill();
    }
  };
  for (const [name, draw] of Object.entries(productArt)) {
    await writePng(`assets/products/${name}`, canvasOf(640, 480, draw));
  }
  await writePng("assets/ai/storyboard.png", canvasOf(800, 480, (ctx, w, h) => scene(ctx, w, h, "#1f4d3a", "#e3b15a")));
  await writePng("assets/ai/prompt.png", canvasOf(800, 480, (ctx, w, h) => scene(ctx, w, h, "#62456f", "#f4efe6")));
  await writePng("assets/ai/edit.png", canvasOf(800, 480, (ctx, w, h) => scene(ctx, w, h, "#b5523a", "#1f4d3a")));
}

async function buildPages() {
  for (const page of pages) {
    const html = shell(page);
    const clean = page.pathname.replace(/^\/+|\/+$/g, "");
    const file = page.file
      ? path.join(root, page.file)
      : clean
        ? path.join(root, clean, "index.html")
        : path.join(root, "index.html");
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html);
  }
  const urls = pages
    .filter((page) => !page.noindex && page.pathname !== "/404.html")
    .map((page) => `  <url><loc>${SITE}${page.pathname === "/" ? "/" : page.pathname}</loc><lastmod>2026-11-02</lastmod></url>`)
    .join("\n");
  await writeFile(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}

const stale = [
  "assets/index-BA91RANk.js",
  "assets/index-BxJ28E2m.js",
  "assets/SiteFooter-BCEgAcxb.js",
  "assets/terms-DX1bOgGE.js",
  "assets/privacy-CTW2ydfS.js",
  "assets/contact-Wz-2baKe.js",
  "assets/about-xXvOyurZ.js",
  "assets/styles-5F5pSNYI.css",
  "assets/denichat-logo-CnMczFfq.webp",
  "denichat-logo.webp",
  "marketplace",
  "languages",
  "tiktok",
  "music",
  "ai-lessons"
];

await buildImages();
await buildPages();
for (const file of stale) {
  await rm(path.join(root, file), { force: true, recursive: true });
}
console.log(`Built ${pages.length} pages`);
