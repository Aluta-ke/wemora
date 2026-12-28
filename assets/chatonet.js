(function () {
  "use strict";

  var REG = "https://lipahub.com/register.php?ref=MartinKe";

  function practiceLanguage(row) {
    if (!row) return "English";
    var i;
    for (i = 2; i < row.length; i += 1) {
      if (row[i] && row[i] !== "English") return row[i];
    }
    return row[2] || "English";
  }

  function isChatLaunch(link) {
    return !!(link.classList.contains("lgc-chat-btn") && !link.classList.contains("is-in-chat") && link.closest("[data-live-chat]"));
  }

  var PARTNER_KEY = "chatonet.chat.partner";
  var knownPhotos = {
    hannah: 1, michael: 1, rachel: 1, ethan: 1, oliver: 1, harry: 1, charlotte: 1,
    lena: 1, felix: 1, camille: 1, louis: 1, sanne: 1, daan: 1, freja: 1, henrik: 1,
    megan: 1, nathan: 1, chloe: 1, luca: 1, maja: 1, priya: 1, hana: 1, nora: 1,
    petra: 1, ruby: 1, sophie: 1, lauren: 1, elena: 1, victor: 1, lukas: 1, jack: 1,
    antoine: 1, paolo: 1, ken: 1, thomas: 1, bram: 1, magnus: 1, clara: 1, eva: 1,
    adrian: 1, anika: 1, mateo: 1, amina: 1, otieno: 1, neema: 1, joseph: 1, nakato: 1,
    kato: 1, ama: 1, kwame: 1, claudine: 1, eric: 1, chioma: 1, tunde: 1, asha: 1,
    halima: 1, wanjiku: 1, akinyi: 1, efua: 1, adwoa: 1, namazzi: 1, keza: 1, njeri: 1,
    baraka: 1, jabari: 1, okello: 1, kofi: 1, mugisha: 1, ibrahim: 1, samuel: 1,
    chinedu: 1, tayo: 1
  };
  var LIVE_FOREIGNERS = [
    { name: "Hannah", country: "US", place: "the United States", age: 28, photo: "hannah" },
    { name: "Michael", country: "US", place: "the United States", age: 32, photo: "michael" },
    { name: "Rachel", country: "US", place: "the United States", age: 26, photo: "rachel" },
    { name: "Ethan", country: "US", place: "the United States", age: 38, photo: "ethan" },
    { name: "Oliver", country: "GB", place: "the United Kingdom", age: 30, photo: "oliver" },
    { name: "Harry", country: "GB", place: "the United Kingdom", age: 34, photo: "harry" },
    { name: "Charlotte", country: "GB", place: "the United Kingdom", age: 27, photo: "charlotte" },
    { name: "Lena", country: "DE", place: "Germany", age: 28, photo: "lena" },
    { name: "Felix", country: "DE", place: "Germany", age: 29, photo: "felix" },
    { name: "Camille", country: "FR", place: "France", age: 26, photo: "camille" },
    { name: "Louis", country: "FR", place: "France", age: 29, photo: "louis" },
    { name: "Sanne", country: "NL", place: "the Netherlands", age: 25, photo: "sanne" },
    { name: "Daan", country: "NL", place: "the Netherlands", age: 31, photo: "daan" },
    { name: "Freja", country: "NO", place: "Norway", age: 26, photo: "freja" },
    { name: "Henrik", country: "NO", place: "Norway", age: 28, photo: "henrik" },
    { name: "Megan", country: "CA", place: "Canada", age: 28, photo: "megan" },
    { name: "Nathan", country: "CA", place: "Canada", age: 24, photo: "nathan" },
    { name: "Chloe", country: "AU", place: "Australia", age: 26, photo: "chloe" },
    { name: "Luca", country: "IT", place: "Italy", age: 36, photo: "luca" },
    { name: "Maja", country: "SE", place: "Sweden", age: 27, photo: "maja" },
    { name: "Priya", country: "US", place: "the United States", age: 31, photo: "priya" },
    { name: "Hana", country: "CA", place: "Canada", age: 26, photo: "hana" },
    { name: "Nora", country: "NO", place: "Norway", age: 29, photo: "nora" },
    { name: "Petra", country: "DE", place: "Germany", age: 33, photo: "petra" },
    { name: "Ruby", country: "GB", place: "the United Kingdom", age: 25, photo: "ruby" },
    { name: "Sophie", country: "FR", place: "France", age: 28, photo: "sophie" },
    { name: "Lauren", country: "CA", place: "Canada", age: 27, photo: "lauren" },
    { name: "Elena", country: "IT", place: "Italy", age: 26, photo: "elena" },
    { name: "Victor", country: "US", place: "the United States", age: 29, photo: "victor" },
    { name: "Lukas", country: "DE", place: "Germany", age: 27, photo: "lukas" },
    { name: "Jack", country: "AU", place: "Australia", age: 23, photo: "jack" },
    { name: "Antoine", country: "FR", place: "France", age: 34, photo: "antoine" },
    { name: "Paolo", country: "IT", place: "Italy", age: 30, photo: "paolo" },
    { name: "Ken", country: "CA", place: "Canada", age: 24, photo: "ken" },
    { name: "Thomas", country: "GB", place: "the United Kingdom", age: 32, photo: "thomas" },
    { name: "Bram", country: "NL", place: "the Netherlands", age: 28, photo: "bram" },
    { name: "Magnus", country: "NO", place: "Norway", age: 25, photo: "magnus" },
    { name: "Clara", country: "US", place: "the United States", age: 26, photo: "clara" },
    { name: "Eva", country: "NL", place: "the Netherlands", age: 24, photo: "eva" },
    { name: "Adrian", country: "US", place: "the United States", age: 27, photo: "adrian" },
    { name: "Anika", country: "GB", place: "the United Kingdom", age: 28, photo: "anika" },
    { name: "Mateo", country: "IT", place: "Italy", age: 29, photo: "mateo" }
  ];
  var LIVE_AFRICANS = [
    { name: "Amina", country: "KE", place: "Kenya", age: 24, photo: "amina" },
    { name: "Otieno", country: "KE", place: "Kenya", age: 27, photo: "otieno" },
    { name: "Neema", country: "TZ", place: "Tanzania", age: 23, photo: "neema" },
    { name: "Joseph", country: "TZ", place: "Tanzania", age: 22, photo: "joseph" },
    { name: "Nakato", country: "UG", place: "Uganda", age: 24, photo: "nakato" },
    { name: "Kato", country: "UG", place: "Uganda", age: 28, photo: "kato" },
    { name: "Ama", country: "GH", place: "Ghana", age: 26, photo: "ama" },
    { name: "Kwame", country: "GH", place: "Ghana", age: 29, photo: "kwame" },
    { name: "Claudine", country: "RW", place: "Rwanda", age: 24, photo: "claudine" },
    { name: "Eric", country: "RW", place: "Rwanda", age: 27, photo: "eric" },
    { name: "Chioma", country: "NG", place: "Nigeria", age: 28, photo: "chioma" },
    { name: "Tunde", country: "NG", place: "Nigeria", age: 29, photo: "tunde" },
    { name: "Asha", country: "KE", place: "Kenya", age: 25, photo: "asha" },
    { name: "Halima", country: "TZ", place: "Tanzania", age: 28, photo: "halima" },
    { name: "Wanjiku", country: "KE", place: "Kenya", age: 26, photo: "wanjiku" },
    { name: "Akinyi", country: "KE", place: "Kenya", age: 23, photo: "akinyi" },
    { name: "Efua", country: "GH", place: "Ghana", age: 24, photo: "efua" },
    { name: "Adwoa", country: "GH", place: "Ghana", age: 27, photo: "adwoa" },
    { name: "Namazzi", country: "UG", place: "Uganda", age: 22, photo: "namazzi" },
    { name: "Keza", country: "RW", place: "Rwanda", age: 25, photo: "keza" },
    { name: "Njeri", country: "KE", place: "Kenya", age: 48, photo: "njeri" },
    { name: "Baraka", country: "KE", place: "Kenya", age: 29, photo: "baraka" },
    { name: "Jabari", country: "TZ", place: "Tanzania", age: 26, photo: "jabari" },
    { name: "Okello", country: "UG", place: "Uganda", age: 27, photo: "okello" },
    { name: "Kofi", country: "GH", place: "Ghana", age: 30, photo: "kofi" },
    { name: "Mugisha", country: "RW", place: "Rwanda", age: 24, photo: "mugisha" },
    { name: "Ibrahim", country: "NG", place: "Nigeria", age: 28, photo: "ibrahim" },
    { name: "Samuel", country: "GH", place: "Ghana", age: 52, photo: "samuel" },
    { name: "Chinedu", country: "NG", place: "Nigeria", age: 31, photo: "chinedu" },
    { name: "Tayo", country: "NG", place: "Nigeria", age: 26, photo: "tayo" }
  ];

  function shuffleCopy(list) {
    var copy = list.slice();
    var i;
    var j;
    var tmp;
    for (i = copy.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function samePeople(a, b) {
    var seen = {};
    var i;
    if (!a || !b || a.length !== b.length) return false;
    for (i = 0; i < a.length; i++) seen[a[i].photo] = 1;
    for (i = 0; i < b.length; i++) {
      if (!seen[b[i].photo]) return false;
    }
    return true;
  }

  function pickRandomPeople(pool, count, previous) {
    var picked = [];
    var tries = 0;
    var size = Math.min(count, pool.length);
    do {
      picked = shuffleCopy(pool).slice(0, size);
      tries += 1;
    } while (tries < 20 && previous && previous.length && samePeople(picked, previous));
    return picked;
  }

  function portraitUrl(key) {
    var name = String(key || "").toLowerCase();
    return knownPhotos[name] ? "/assets/people/" + name + ".jpg" : "/assets/people/fallback.jpg";
  }

  function readChosenPartner() {
    var stored = null;
    try { stored = JSON.parse(sessionStorage.getItem(PARTNER_KEY) || "null"); } catch (e) { stored = null; }
    if (!stored || !stored.name || !knownPhotos[String(stored.photo || "").toLowerCase()]) return null;
    return stored;
  }

  function writeChosenPartner(person) {
    if (!person || !person.name) {
      sessionStorage.removeItem(PARTNER_KEY);
      return;
    }
    sessionStorage.setItem(PARTNER_KEY, JSON.stringify({
      name: person.name,
      country: person.country,
      place: person.place || person.country,
      photo: person.photo || String(person.name || "").toLowerCase(),
      age: person.age || ""
    }));
  }

  document.addEventListener("click", function (event) {
    var link = event.target && event.target.closest ? event.target.closest("a") : null;
    if (!link || !isChatLaunch(link)) return;
    event.preventDefault();
    if (!link.classList.contains("lgc-chat-btn")) writeChosenPartner(null);
    window.location.href = "/chat/country/";
  }, true);

  function keepChatOnSite() {
    var links = document.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      var text = (links[i].textContent || "").replace(/\s+/g, " ").trim();
      if (text === "Start Chat" || text === "Start Chat →") {
        links[i].setAttribute("href", REG);
        links[i].setAttribute("target", "_blank");
        links[i].setAttribute("rel", "noopener noreferrer");
        continue;
      }
      if (!isChatLaunch(links[i])) continue;
      links[i].setAttribute("href", "/chat/country/");
      links[i].removeAttribute("target");
    }
  }
  var KEYS = {
    profile: "chatonet.profile",
    articles: "chatonet.articles",
    courses: "chatonet.courses",
    trivia: "chatonet.trivia",
    age: "chatonet.age",
    entries: "chatonet.entries"
  };

  function markLively() {
    keepChatOnSite();
    var links = document.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      var text = links[i].textContent.replace(/\s+/g, " ").trim();
      if (text === "Contact Us") links[i].classList.add("contact-btn");
      else if (text === "Chat on WhatsApp") links[i].classList.add("wa-live");
    }
    var labels = document.querySelectorAll(".pill-live, .card .meta");
    for (var j = 0; j < labels.length; j++) {
      if (labels[j].textContent.replace(/\s+/g, " ").trim() === "Active") labels[j].classList.add("is-active-pop");
    }
  }

  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  function profile() {
    var data = read(KEYS.profile, { displayName: "", region: guessRegion() });
    if (data.region === "UG") data.region = "KE";
    return data;
  }

  function guessRegion() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (tz === "Africa/Nairobi") return "KE";
    } catch (e) {}
    return "OTHER";
  }

  function bonusCopy(region) {
    if (region === "KE" || region === "UG") {
      return {
        place: "Kenya",
        amount: "KSH 300",
        status: "Promotion. Added to your Kenyan active accounts immediately after activation."
      };
    }
    return {
      place: "Other regions",
      amount: "USD 3",
      status: "Promotion. Added to active accounts in other regions immediately after activation. Each country with its own currency."
    };
  }

  function initHeroType() {
    var root = document.querySelector("[data-hero-type]");
    if (!root || !document.documentElement.classList.contains("type-ready")) return;
    var live = root.querySelector(".hero-type-live");
    if (!live) return;
    var plain = "Connect. Chat. ";
    var italic = "Discover opportunities.";
    var sequence = [];
    var index;
    for (index = 0; index < plain.length; index += 1) sequence.push({ t: plain.charAt(index), em: false });
    for (index = 0; index < italic.length; index += 1) sequence.push({ t: italic.charAt(index), em: true });
    var cursor = 0;
    var em = null;
    function tick() {
      if (cursor >= sequence.length) {
        root.classList.add("is-done");
        return;
      }
      var item = sequence[cursor];
      cursor += 1;
      if (item.em) {
        if (!em) {
          em = document.createElement("em");
          live.appendChild(em);
        }
        em.appendChild(document.createTextNode(item.t));
      } else {
        live.appendChild(document.createTextNode(item.t));
      }
      var wait = item.t === " " ? 18 : 12;
      if (cursor === plain.length) wait += 70;
      window.setTimeout(tick, wait);
    }
    window.setTimeout(tick, 140);
  }

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme) {
    var light = theme === "light";
    if (light) document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
    try { localStorage.setItem("chatonet.theme", light ? "light" : "dark"); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", light ? "#ede9fe" : "#0f172a");
    var btn = document.querySelector("[data-theme-toggle]");
    if (!btn) return;
    btn.setAttribute("aria-pressed", light ? "true" : "false");
    btn.setAttribute("aria-label", light ? "Switch to the existing colour" : "Switch to light");
    btn.title = light ? "Existing colour" : "Light";
  }

  function initTheme() {
    var saved = "";
    try { saved = localStorage.getItem("chatonet.theme") || ""; } catch (e) {}
    applyTheme(saved === "dark" ? "dark" : "light");
    var btn = document.querySelector("[data-theme-toggle]");
    if (!btn) return;
    btn.addEventListener("click", function () {
      applyTheme(currentTheme() === "light" ? "dark" : "light");
    });
  }

  function initNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var nav = document.querySelector("[data-nav]");
    if (!toggle || !nav) return;
    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setOpen(false);
    });
  }

  function initCopy() {
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var el = document.querySelector(btn.getAttribute("data-copy"));
        var value = (el ? (el.value || el.textContent || "") : REG).trim();
        var done = function () {
          btn.textContent = "Copied";
          setTimeout(function () { btn.textContent = "Copy link"; }, 1600);
        };
        var fallback = function () {
          var input = document.createElement("textarea");
          input.value = value;
          document.body.appendChild(input);
          input.select();
          var ok = false;
          try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
          input.remove();
          if (ok) done();
          else btn.textContent = "Select the link";
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(done).catch(fallback);
        } else fallback();
      });
    });
  }

  function addEntry(detail) {
    var entries = read(KEYS.entries, []);
    entries.unshift({ detail: detail, at: new Date().toISOString() });
    write(KEYS.entries, entries.slice(0, 12));
  }

  function initPreviewForms() {
    document.querySelectorAll("[data-preview-form]").forEach(function (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var data = new FormData(form);
        var activity = data.get("activity") || "Activity";
        var notes = (data.get("notes") || "").toString().trim();
        addEntry(activity + (notes ? ": " + notes.slice(0, 80) : ""));
        var slot = form.querySelector("[data-form-result]");
        if (slot) slot.textContent = "Saved. This activity is now in your dashboard history.";
        form.reset();
      });
    });
  }

  function initSaveItems() {
    document.querySelectorAll("[data-save-item]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var name = btn.getAttribute("data-save-item");
        addEntry("Saved " + name);
        var slot = btn.parentElement && btn.parentElement.parentElement
          ? btn.parentElement.parentElement.querySelector("[data-save-result]")
          : null;
        if (slot) slot.textContent = name + " is on your list.";
      });
    });
  }

  function initProfileForm() {
    var form = document.querySelector("[data-profile-form]");
    if (!form) return;
    var current = profile();
    if (form.displayName) form.displayName.value = current.displayName || "";
    if (form.region) form.region.value = current.region || "OTHER";
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      write(KEYS.profile, {
        displayName: (form.displayName.value || "").trim().slice(0, 40),
        region: form.region.value === "KE" ? "KE" : "OTHER"
      });
      var slot = form.querySelector("[data-form-result]");
      if (slot) slot.textContent = "Saved. This promotion is added to your active account wallet and credited for active users immediately after activation.";
      paintBonus();
      paintDashboard();
    });
  }

  function paintBonus() {
    var data = bonusCopy(profile().region);
    document.querySelectorAll("[data-bonus-amount]").forEach(function (el) { el.textContent = data.amount; });
    document.querySelectorAll("[data-bonus-place]").forEach(function (el) { el.textContent = data.place; });
    document.querySelectorAll("[data-bonus-status]").forEach(function (el) { el.textContent = data.status; });
  }

  function initReading() {
    var article = document.querySelector("[data-article]");
    var bar = document.querySelector("[data-read-bar]");
    if (!article) return;
    var slug = article.getAttribute("data-article");
    function paint() {
      var rect = article.getBoundingClientRect();
      var viewed = Math.min(rect.height, Math.max(0, window.innerHeight - rect.top));
      var seen = rect.height ? Math.min(100, Math.max(0, Math.round((viewed / rect.height) * 100))) : 0;
      if (bar) bar.style.width = seen + "%";
      var all = read(KEYS.articles, {});
      all[slug] = Math.max(all[slug] || 0, seen);
      write(KEYS.articles, all);
      var label = document.querySelector("[data-read-label]");
      if (label) label.textContent = seen + "% of this article is in view";
    }
    paint();
    window.addEventListener("scroll", paint, { passive: true });
  }

  function initCourses() {
    document.querySelectorAll("[data-course]").forEach(function (box) {
      var id = box.getAttribute("data-course");
      var saved = read(KEYS.courses, {});
      var done = saved[id] || [];
      box.querySelectorAll("[data-lesson]").forEach(function (input) {
        var lesson = input.getAttribute("data-lesson");
        input.checked = done.indexOf(lesson) !== -1;
        input.addEventListener("change", function () {
          var current = read(KEYS.courses, {});
          var list = current[id] || [];
          if (input.checked && list.indexOf(lesson) === -1) list.push(lesson);
          if (!input.checked) list = list.filter(function (item) { return item !== lesson; });
          current[id] = list;
          write(KEYS.courses, current);
          paintCourse(box, id);
        });
      });
      paintCourse(box, id);
    });
  }

  function paintCourse(box, id) {
    var inputs = box.querySelectorAll("[data-lesson]");
    var done = (read(KEYS.courses, {})[id] || []).length;
    var label = box.querySelector("[data-course-label]");
    if (label) label.textContent = done + " of " + inputs.length + " lessons marked complete on this device";
    var bar = box.querySelector("[data-course-bar]");
    if (bar) bar.style.width = (inputs.length ? Math.round((done / inputs.length) * 100) : 0) + "%";
  }

  function initQuiz() {
    var root = document.querySelector("[data-quiz]");
    if (!root) return;
    if (root.hasAttribute("data-quiz-step")) {
      initStepQuiz(root);
      return;
    }
    var button = root.querySelector("[data-grade]");
    var result = root.querySelector("[data-quiz-result]");
    if (!button) return;
    button.addEventListener("click", function () {
      var questions = root.querySelectorAll("[data-correct]");
      var score = 0;
      questions.forEach(function (q) {
        var expected = q.getAttribute("data-correct");
        var chosen = q.querySelector("input:checked");
        q.querySelectorAll(".choice").forEach(function (choice) { choice.classList.remove("is-correct", "is-wrong"); });
        q.querySelectorAll(".choice").forEach(function (choice) {
          var input = choice.querySelector("input");
          if (!input) return;
          if (input.value === expected) choice.classList.add("is-correct");
          else if (chosen && input === chosen) choice.classList.add("is-wrong");
        });
        if (chosen && chosen.value === expected) score += 1;
      });
      var category = root.getAttribute("data-quiz") || "practice";
      var history = read(KEYS.trivia, []);
      history.unshift({ category: category, score: score, total: questions.length, at: new Date().toISOString() });
      write(KEYS.trivia, history.slice(0, 12));
      if (result) {
        result.textContent = "Score: " + score + " / " + questions.length + ". Saved to your dashboard.";
      }
    });
  }

  function initStepQuiz(root) {
    var questions = Array.prototype.slice.call(root.querySelectorAll("[data-correct]"));
    var next = root.querySelector("[data-next]");
    var result = root.querySelector("[data-quiz-result]");
    var progress = root.querySelector("[data-quiz-progress]");
    var explain = root.querySelector("[data-quiz-explain]");
    var index = 0;
    var score = 0;
    var locked = false;
    if (!questions.length) return;

    function show() {
      questions.forEach(function (q, i) { q.hidden = i !== index; });
      root.querySelectorAll("[data-quiz-heading]").forEach(function (heading) {
        heading.hidden = heading.getAttribute("data-quiz-heading") !== questions[index].getAttribute("data-group");
      });
      if (progress) progress.textContent = "Question " + (index + 1) + " of " + questions.length;
      if (explain) explain.textContent = "";
      if (next) next.hidden = true;
      locked = false;
    }

    questions.forEach(function (q) {
      q.addEventListener("change", function () {
        if (locked || q.hidden) return;
        var expected = q.getAttribute("data-correct");
        var chosen = q.querySelector("input:checked");
        if (!chosen) return;
        locked = true;
        q.querySelectorAll(".choice").forEach(function (choice) {
          var input = choice.querySelector("input");
          if (!input) return;
          choice.classList.remove("is-correct", "is-wrong");
          if (input.value === expected) choice.classList.add("is-correct");
          else if (input === chosen) choice.classList.add("is-wrong");
          input.disabled = true;
        });
        var correctInput = q.querySelector('input[value="' + expected + '"]');
        var correctText = correctInput ? correctInput.parentElement.textContent.replace(/\s+/g, " ").trim() : "";
        var right = chosen.value === expected;
        if (right) score += 1;
        if (explain) explain.textContent = (right ? "Correct. " : "Incorrect. ") + "The answer is " + correctText + ".";
        if (next) {
          next.hidden = false;
          next.textContent = index === questions.length - 1 ? "See score" : "Next Question";
        }
      });
    });

    if (next) {
      next.addEventListener("click", function () {
        if (!locked) return;
        if (index < questions.length - 1) {
          index += 1;
          show();
          return;
        }
        next.hidden = true;
        var history = read(KEYS.trivia, []);
        history.unshift({ category: root.getAttribute("data-quiz") || "practice", score: score, total: questions.length, at: new Date().toISOString() });
        write(KEYS.trivia, history.slice(0, 12));
        if (result) result.textContent = "Final score: " + score + " / " + questions.length + ".";
        if (explain) explain.textContent = "";
        if (progress) progress.textContent = "Quiz complete";
      });
    }
    show();
  }

  function wheelAngle(el) {
    var transform = window.getComputedStyle(el).transform;
    if (!transform || transform === "none") return 0;
    var values = transform.match(/-?\d+\.?\d*(?:e-?\d+)?/gi);
    if (!values || values.length < 4) return 0;
    var angle = Math.atan2(parseFloat(values[1]), parseFloat(values[0])) * (180 / Math.PI);
    return angle < 0 ? angle + 360 : angle;
  }

  function initSpin() {
    var wheel = document.querySelector("[data-wheel]");
    var stage = document.querySelector(".wheel-stage");
    var button = document.querySelector("[data-spin]");
    var result = document.querySelector("[data-spin-result]");
    if (!wheel || !button) return;
    var busy = false;
    var motion = 0;
    var segments = ["Chat", "Trivia", "Spin", "Conversation", "Practice quiz", "Chat"];
    var reduceQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    if (!reduceQuery || !reduceQuery.matches) wheel.classList.add("is-idling");

    function spin(fromUser) {
      if (busy) return;
      var today = new Date().toISOString().slice(0, 10);
      var spins = read("chatonet.spins", { date: today, count: 0 });
      if (spins.date !== today) spins = { date: today, count: 0 };
      if (spins.count >= 5) {
        if (fromUser && result) result.textContent = "You have used today's five spins. Come back tomorrow.";
        return;
      }
      busy = true;
      var ticket = ++motion;
      var reduce = reduceQuery && reduceQuery.matches;
      var start = wheelAngle(wheel);
      var rotation = start + (reduce ? 60 : 1800 + Math.floor(Math.random() * 360));
      wheel.classList.remove("is-idling");
      wheel.style.transition = "none";
      wheel.style.transform = "rotate(" + start + "deg)";
      if (stage) stage.classList.add("is-spinning");
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          wheel.style.transition = "";
          wheel.style.transform = "rotate(" + rotation + "deg)";
        });
      });
      if (result) result.textContent = "Spinning…";
      window.setTimeout(function () {
        busy = false;
        var landed = ((rotation % 360) + 360) % 360;
        var index = Math.floor((((360 - landed) % 360) / 60)) % segments.length;
        var reward = segments[index];
        spins.count += 1;
        write("chatonet.spins", spins);
        addEntry("Spin reward: " + reward);
        if (result) result.textContent = "You landed on " + reward + ". It is saved in your dashboard. " + spins.count + " of 5 spins used today.";
        if (stage) stage.classList.remove("is-spinning");
        if (!reduce) {
          window.setTimeout(function () {
            if (ticket !== motion) return;
            wheel.style.transition = "none";
            wheel.style.setProperty("--wheel-base", landed + "deg");
            wheel.classList.add("is-idling");
            wheel.style.transform = "";
          }, 1200);
        }
      }, reduce ? 250 : 4700);
    }

    button.addEventListener("click", function () { spin(true); });

    if (reduceQuery && reduceQuery.matches) return;
    var seen = false;
    function begin() {
      if (seen) return;
      seen = true;
      spin(false);
    }
    if (stage && "IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          begin();
        });
      }, { threshold: 0.55 });
      observer.observe(stage);
    } else {
      begin();
    }
  }

  function initSpinCards() {
    var photos = document.querySelectorAll(".card-photo-spin");
    if (!photos.length) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle("is-turning", entry.isIntersecting);
      });
    }, { threshold: 0.6 });
    Array.prototype.forEach.call(photos, function (photo) { observer.observe(photo); });
  }

  function initMusic() {
    var list = document.querySelector("[data-track-list]");
    var status = document.querySelector("[data-player-status]");
    var bar = document.querySelector("[data-player-bar]");
    var toggle = document.querySelector("[data-player-toggle]");
    if (!list) return;
    var tracks = [
      { title: "Paper Lantern", category: "Calm", src: "/assets/music/paper-lantern.wav" },
      { title: "Study Window", category: "Focus", src: "/assets/music/study-window.wav" }
    ];
    var colors = ["#1c2433,#e3b15a", "#246247,#f4efe6"];
    var audio = new Audio();
    audio.preload = "metadata";
    var current = 0;

    function paintButton() {
      if (toggle) toggle.textContent = audio.paused ? "Play" : "Pause";
    }

    function load(index, autoplay) {
      current = index;
      list.querySelectorAll(".track").forEach(function (el, i) {
        el.classList.toggle("is-active", i === index);
      });
      var track = tracks[index];
      if (audio.getAttribute("src") !== track.src) {
        audio.src = track.src;
        if (bar) bar.style.width = "0%";
      }
      if (status) status.textContent = (autoplay ? "Playing " : "") + track.title + " · " + track.category;
      if (autoplay) {
        var pending = audio.play();
        if (pending && pending.catch) {
          pending.catch(function () {
            if (status) status.textContent = "Press Play to hear " + track.title + ".";
          });
        }
      }
      paintButton();
    }

    tracks.forEach(function (track, index) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "track" + (index === 0 ? " is-active" : "");
      btn.innerHTML = '<span class="art" style="background:linear-gradient(135deg,' + colors[index] + ')"></span><span><strong>' + track.title + '</strong><br><span class="muted">' + track.category + "</span></span><span>Play</span>";
      btn.addEventListener("click", function () { load(index, true); });
      list.appendChild(btn);
    });

    audio.addEventListener("timeupdate", function () {
      if (!bar || !audio.duration || !isFinite(audio.duration)) return;
      bar.style.width = Math.min(100, (audio.currentTime / audio.duration) * 100) + "%";
    });
    audio.addEventListener("play", paintButton);
    audio.addEventListener("pause", paintButton);
    audio.addEventListener("ended", function () {
      if (bar) bar.style.width = "0%";
      paintButton();
      if (status) status.textContent = "Finished " + tracks[current].title + ".";
    });
    audio.addEventListener("error", function () {
      if (status) status.textContent = "This song could not be played.";
    });
    if (toggle) {
      toggle.addEventListener("click", function () {
        if (!audio.getAttribute("src")) load(0, true);
        else if (audio.paused) load(current, true);
        else {
          audio.pause();
          if (status) status.textContent = "Paused. " + tracks[current].title + ".";
        }
      });
    }
    audio.src = tracks[0].src;
    if (status) status.textContent = "Paper Lantern and Study Window are ready. Press Play.";
  }

  function initCatalog() {
    var search = document.querySelector("[data-filter-search]");
    var select = document.querySelector("[data-filter-category]");
    var cards = document.querySelectorAll("[data-filter-item]");
    if (!search && !select) return;
    function apply() {
      var q = search ? search.value.trim().toLowerCase() : "";
      var cat = select ? select.value : "all";
      cards.forEach(function (card) {
        var name = (card.getAttribute("data-name") || "").toLowerCase();
        var category = card.getAttribute("data-category") || "";
        var visible = (!q || name.indexOf(q) !== -1) && (cat === "all" || category === cat);
        card.hidden = !visible;
      });
    }
    if (search) search.addEventListener("input", apply);
    if (select) select.addEventListener("change", apply);
  }

  function initAge() {
    var gate = document.querySelector("[data-age-gate]");
    if (!gate) return;
    var panel = gate.querySelector("[data-age-panel]");
    var content = gate.querySelector("[data-age-content]");
    function open() {
      if (panel) panel.hidden = true;
      if (content) content.hidden = false;
    }
    if (sessionStorage.getItem(KEYS.age) === "yes") open();
    gate.querySelectorAll("[data-age]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.getAttribute("data-age") === "yes") {
          sessionStorage.setItem(KEYS.age, "yes");
          open();
        } else if (panel) {
          panel.innerHTML = "<h2>This section is limited to adults</h2><p class='lede'>This section stays hidden because you did not confirm that you are 18 or older.</p>";
        }
      });
    });
  }

  function paintDashboard() {
    if (!document.querySelector("[data-dashboard]")) return;
    var person = profile();
    var name = document.querySelector("[data-display-name]");
    if (name) name.textContent = person.displayName || "Not set on this device";
    var history = document.querySelector("[data-task-history]");
    if (history) {
      var trivia = read(KEYS.trivia, []);
      var entries = read(KEYS.entries, []);
      history.innerHTML = "";
      if (!trivia.length && !entries.length) {
        history.innerHTML = "<li>No activity results yet. Spin, take a quiz, or save an item.</li>";
      }
      entries.forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = item.detail + " · " + item.at.slice(0, 10);
        history.appendChild(li);
      });
      trivia.forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = "Quiz " + item.category + ": " + item.score + "/" + item.total + " · " + item.at.slice(0, 10);
        history.appendChild(li);
      });
    }
    var learn = document.querySelector("[data-learning-summary]");
    if (learn) {
      var articles = read(KEYS.articles, {});
      var courses = read(KEYS.courses, {});
      var articleBits = Object.keys(articles).map(function (key) { return key + " " + articles[key] + "%"; });
      var courseBits = Object.keys(courses).map(function (key) { return key + " (" + courses[key].length + " lessons checked)"; });
      var parts = articleBits.concat(courseBits);
      learn.textContent = parts.length ? parts.join(" · ") : "No saved progress is stored in this browser yet.";
    }
    var notes = document.querySelector("[data-notifications]");
    if (notes) {
      notes.innerHTML = "";
      [
        bonusCopy(person.region).status,
        person.displayName ? "Display name is saved only in this browser." : "You can save a display name on this device. It is not an account."
      ].forEach(function (text) {
        var li = document.createElement("li");
        li.textContent = text;
        notes.appendChild(li);
      });
    }
  }

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(function () {});
  }

  markLively();
  initTheme();
  initNav();
  initHeroType();
  initActivityFeed();
  initCopy();
  initPreviewForms();
  initSaveItems();
  initProfileForm();
  paintBonus();
  initReading();
  initCourses();
  initQuiz();
  initSpin();
  initSpinCards();
  initMusic();
  initCatalog();
  initAge();
  paintDashboard();
  initLiveChat();
  initChatGate();

  function initActivityFeed() {
    var africa = [
      ["ke", "Kenya", ["Amina", "Otieno", "Wanjiku", "Njeri", "Baraka", "Akinyi"]],
      ["ug", "Uganda", ["Nakato", "Kato", "Namazzi", "Okello", "Akello", "Ssemanda"]],
      ["tz", "Tanzania", ["Neema", "Joseph", "Halima", "Jabari", "Rehema", "Juma"]],
      ["rw", "Rwanda", ["Claudine", "Eric", "Keza", "Mugisha", "Uwase", "Habimana"]],
      ["bi", "Burundi", ["Aline", "Jean", "Diane", "Claude", "Iradukunda"]],
      ["ss", "South Sudan", ["Nyabol", "Deng", "Ayen", "Garang", "Achol"]],
      ["so", "Somalia", ["Hodan", "Ahmed", "Fadumo", "Abdi", "Sagal"]],
      ["cd", "DR Congo", ["Grace", "Patrick", "Divine", "Josue", "Merveille"]],
      ["et", "Ethiopia", ["Meron", "Abel", "Hanna", "Dawit", "Selamawit"]],
      ["er", "Eritrea", ["Selam", "Rahel", "Yonatan", "Senait", "Filmon"]],
      ["dj", "Djibouti", ["Ayan", "Hassan", "Nasra", "Omar", "Ifrah"]],
      ["zm", "Zambia", ["Mwansa", "Chipo", "Mutale", "Bwalya", "Thandiwe"]],
      ["bw", "Botswana", ["Neo", "Kagiso", "Boitumelo", "Tshepo", "Lesego"]],
      ["ng", "Nigeria", ["Chioma", "Tunde", "Chinedu", "Tayo", "Ngozi", "Emeka"]],
      ["gh", "Ghana", ["Ama", "Kwame", "Efua", "Kofi", "Adwoa", "Yaw"]],
      ["cm", "Cameroon", ["Marie", "Paul", "Brigitte", "Serge", "Nadine"]],
      ["za", "South Africa", ["Thabo", "Lerato", "Sipho", "Naledi", "Ayanda"]],
      ["sn", "Senegal", ["Awa", "Moussa", "Fatou", "Ibrahima", "Khady"]],
      ["ci", "Ivory Coast", ["Aya", "Kouame", "Affoue", "Yao", "Akissi"]],
      ["ml", "Mali", ["Aminata", "Mamadou", "Fatoumata", "Sekou", "Oumou"]],
      ["ma", "Morocco", ["Salma", "Youssef", "Imane", "Hamza", "Nadia"]],
      ["eg", "Egypt", ["Nour", "Mostafa", "Mariam", "Tarek", "Farida"]],
      ["mz", "Mozambique", ["Lucia", "Armando", "Celia", "Nelson", "Ivone"]],
      ["mw", "Malawi", ["Chimwemwe", "Tamanda", "Kondwani", "Mphatso", "Chisomo"]],
      ["zw", "Zimbabwe", ["Tariro", "Tendai", "Rudo", "Farai", "Nyasha"]],
      ["ao", "Angola", ["Esperanca", "Mateus", "Domingas", "Helder", "Teresa"]],
      ["na", "Namibia", ["Ndeshi", "Johannes", "Selma", "Petrus", "Hilma"]],
      ["mg", "Madagascar", ["Hanta", "Rindra", "Voahangy", "Tojo", "Mialy"]],
      ["tg", "Togo", ["Afi", "Kodjo", "Akosua", "Komlan", "Essi"]],
      ["bj", "Benin", ["Rachelle", "Codjo", "Sika", "Romaric", "Fifame"]],
      ["bf", "Burkina Faso", ["Rokia", "Issa", "Aicha", "Boukary", "Salimata"]],
      ["ne", "Niger", ["Hadiza", "Souley", "Aissa", "Idrissa", "Fati"]],
      ["gn", "Guinea", ["Mariama", "Alpha", "Kadiatou", "Ousmane", "Hawa"]],
      ["sl", "Sierra Leone", ["Adama", "Ibrahim", "Isata", "Mohamed", "Mabinty"]],
      ["lr", "Liberia", ["Patience", "Emmanuel", "Korto", "Prince", "Massa"]],
      ["gm", "Gambia", ["Jainaba", "Lamin", "Binta", "Bakary", "Isatou"]],
      ["ga", "Gabon", ["Nadège", "Steeve", "Prisca", "Boris", "Mireille"]],
      ["cg", "Congo", ["Chancelvie", "Gildas", "Ornella", "Brice", "Grâce"]],
      ["sd", "Sudan", ["Amani", "Tarig", "Rania", "Khalid", "Samia"]],
      ["tn", "Tunisia", ["Amira", "Yassine", "Ines", "Mehdi", "Sarra"]],
      ["dz", "Algeria", ["Yasmine", "Karim", "Lina", "Sofiane", "Samira"]],
      ["mu", "Mauritius", ["Priya", "Kevin", "Anisha", "Raj", "Leela"]]
    ];
    var outside = [
      ["us", "United States", ["Hannah", "Michael", "Rachel", "Ethan"]],
      ["gb", "United Kingdom", ["Oliver", "Charlotte", "Ruby", "Harry"]],
      ["de", "Germany", ["Lena", "Felix", "Lukas", "Petra"]],
      ["fr", "France", ["Camille", "Louis", "Sophie", "Antoine"]],
      ["nl", "Netherlands", ["Sanne", "Daan", "Eva", "Bram"]],
      ["no", "Norway", ["Freja", "Henrik", "Nora", "Magnus"]],
      ["ca", "Canada", ["Megan", "Nathan", "Hana", "Lauren"]],
      ["au", "Australia", ["Chloe", "Jack", "Mia"]],
      ["it", "Italy", ["Luca", "Elena", "Paolo", "Mateo"]],
      ["se", "Sweden", ["Maja", "Erik", "Linnea"]],
      ["in", "India", ["Anika", "Rohan", "Meera", "Arjun"]],
      ["br", "Brazil", ["Rafael", "Camila", "Lucas", "Larissa"]],
      ["es", "Spain", ["Marta", "Javier", "Carmen"]],
      ["pt", "Portugal", ["Catarina", "Tiago", "Mariana"]],
      ["ie", "Ireland", ["Aoife", "Cian", "Niamh"]],
      ["pl", "Poland", ["Zofia", "Piotr", "Ania"]],
      ["jp", "Japan", ["Yuki", "Haruto", "Aiko"]],
      ["mx", "Mexico", ["Sofia", "Diego", "Valeria"]],
      ["ph", "Philippines", ["Maria", "Jose", "Angela"]],
      ["ae", "United Arab Emirates", ["Layla", "Rashid", "Noor"]],
      ["tr", "Turkey", ["Elif", "Emre", "Zeynep"]],
      ["id", "Indonesia", ["Siti", "Budi", "Dewi"]],
      ["pk", "Pakistan", ["Ayesha", "Bilal", "Fatima"]],
      ["ar", "Argentina", ["Florencia", "Tomas", "Julieta"]],
      ["co", "Colombia", ["Valentina", "Santiago", "Daniela"]],
      ["nz", "New Zealand", ["Aroha", "James", "Isla"]],
      ["be", "Belgium", ["Emma", "Arthur", "Julie"]],
      ["ch", "Switzerland", ["Lara", "Noah", "Nina"]],
      ["dk", "Denmark", ["Sofie", "Mikkel", "Ida"]],
      ["fi", "Finland", ["Aino", "Elias", "Helmi"]],
      ["gr", "Greece", ["Eleni", "Nikos", "Dimitra"]],
      ["kr", "South Korea", ["Minji", "Joon", "Soo"]],
      ["th", "Thailand", ["Nok", "Anan", "Pim"]],
      ["vn", "Vietnam", ["Linh", "Minh", "Anh"]]
    ];
    var actions = [
      "just activated",
      "just joined ChatoNet",
      "just withdrawn",
      "just created an account"
    ];
    var people = [];
    var box = null;
    var flagEl = null;
    var textEl = null;
    var deck = [];
    var recentNames = [];
    var lastFlag = "";
    var lastAction = "";
    var timer = 0;
    var reduced = false;
    try { reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { reduced = false; }

    function addPeople(rows) {
      var r;
      var n;
      for (r = 0; r < rows.length; r++) {
        for (n = 0; n < rows[r][2].length; n++) {
          people.push({ flag: rows[r][0], place: rows[r][1], name: rows[r][2][n] });
        }
      }
    }
    addPeople(africa);
    addPeople(outside);

    function pick(list) {
      return list[Math.floor(Math.random() * list.length)];
    }

    function refill() {
      deck = shuffleCopy(people);
      if (deck.length > 1 && recentNames.indexOf(deck[0].name) !== -1) deck.push(deck.shift());
    }

    function takePerson() {
      var i;
      var person;
      if (!deck.length) refill();
      for (i = 0; i < deck.length; i++) {
        person = deck[i];
        if (person.flag !== lastFlag && recentNames.indexOf(person.name) === -1) {
          deck.splice(i, 1);
          return person;
        }
      }
      person = deck.shift();
      return person;
    }

    function nextNotice() {
      var person = takePerson();
      var action = pick(actions);
      if (action === lastAction) action = pick(actions);
      lastFlag = person.flag;
      lastAction = action;
      recentNames.push(person.name);
      if (recentNames.length > 40) recentNames.shift();
      return {
        flag: person.flag,
        text: person.name + " from " + person.place + " " + action
      };
    }

    function ensureBox() {
      if (box) return;
      box = document.createElement("aside");
      box.className = "activity-toast";
      box.setAttribute("role", "status");
      box.setAttribute("aria-live", "polite");
      box.setAttribute("aria-atomic", "true");
      flagEl = document.createElement("img");
      flagEl.alt = "";
      flagEl.width = 22;
      flagEl.height = 16;
      textEl = document.createElement("p");
      box.appendChild(flagEl);
      box.appendChild(textEl);
      document.body.appendChild(box);
    }

    function paint() {
      var item = nextNotice();
      ensureBox();
      flagEl.src = "/assets/flags/" + item.flag + ".svg";
      textEl.textContent = item.text;
      box.classList.remove("is-out");
      if (!reduced) {
        box.classList.remove("is-in");
        void box.offsetWidth;
        box.classList.add("is-in");
      }
    }

    paint();
    timer = window.setInterval(paint, 2000);
    window.addEventListener("pagehide", function () { window.clearInterval(timer); });
  }

  function initLiveChat() {
    var root = document.querySelector("[data-live-chat]");
    if (!root) return;
    var countEl = root.querySelector("[data-live-count]");
    var peopleEl = root.querySelector("[data-live-people]");
    var africanList = root.querySelector("[data-live-african-list]");
    var tickerTrack = root.querySelector("[data-live-ticker-track]");
    if (!countEl || !peopleEl) return;

    var counts = [208, 214, 221, 230, 226, 219, 212, 217, 224, 233, 218, 206];
    var countIndex = 0;
    var people = LIVE_FOREIGNERS;
    var africans = LIVE_AFRICANS;
    var visibleForeigners = [];
    var visibleAfricans = [];
    var foreignerBusy = {};
    var africanBusy = {};
    var messages = [
      { name: "Amina", country: "KE", mins: 0, text: "Habari from Nairobi. Swahili or English, either is fine." },
      { name: "Neema", country: "TZ", mins: 0, text: "Karibu. I can practise Swahili with you for a few minutes." },
      { name: "Claudine", country: "RW", mins: 0, text: "Muraho from Kigali. A short Kinyarwanda greeting is a good start." },
      { name: "Oliver", country: "GB", mins: 0, text: "Hello. Can we chat in English for a few minutes?" },
      { name: "Kwame", country: "GH", mins: 4, text: "Hello from Accra. English is perfect, and I know a little Twi." },
      { name: "Tunde", country: "NG", mins: 0, text: "Hello from Lagos. I can share a simple Yoruba greeting." },
      { name: "Joseph", country: "TZ", mins: 0, text: "I would like to practise English with someone outside Tanzania." },
      { name: "Nakato", country: "UG", mins: 0, text: "Hello from Kampala. English, and a little Luganda if you want." },
      { name: "Daan", country: "NL", mins: 6, text: "I want to learn a few words of Kinyarwanda." },
      { name: "Lena", country: "DE", mins: 7, text: "Hallo. I would love to practise Kinyarwanda slowly." },
      { name: "Hannah", country: "US", mins: 0, text: "How do you say thank you in Swahili?" },
      { name: "Freja", country: "NO", mins: 4, text: "Hello from Oslo. Can we practise English together?" },
      { name: "Camille", country: "FR", mins: 1, text: "Bonjour. Can we chat in English and a little Swahili?" },
      { name: "Michael", country: "US", mins: 8, text: "I popped in earlier. Anyone up for a short Swahili chat?" },
      { name: "Louis", country: "FR", mins: 0, text: "I am online now. Let's try a short English chat." },
      { name: "Eric", country: "RW", mins: 0, text: "Muraho. I can help with a Kinyarwanda greeting." },
      { name: "Felix", country: "DE", mins: 1, text: "I would like to learn Kinyarwanda greetings." },
      { name: "Otieno", country: "KE", mins: 2, text: "I was active a few minutes ago. Swahili or English works." },
      { name: "Harry", country: "GB", mins: 0, text: "Hello from Manchester. Happy to practise English." },
      { name: "Kato", country: "UG", mins: 3, text: "Hello. I can stay for a short Luganda and English chat." }
    ];
    var tickerIcons = {
      join: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="6" cy="5.2" r="2.1" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.6 13c.4-2.1 1.8-3.2 3.4-3.2s3 .1 3.4 3.2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M11 6.2v3.6M9.2 8h3.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
      register: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2.4" width="10" height="11.2" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M5.4 6.4h5.2M5.4 9h3.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
      chat: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.8 3.2h10.4v6.8H6.4L2.8 12.6V3.2z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
      activity: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.2l1.4 3 3.3.4-2.4 2.2.7 3.3L8 9.5 4.9 11.1l.7-3.3L3.2 5.6l3.3-.4z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
      bonus: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.4" y="7" width="11.2" height="6.4" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8 7v6.4M2.4 9.2h11.2" stroke="currentColor" stroke-width="1.3"/><path d="M8 7C6.8 4.8 4.6 5 4.6 6.4S7 7 8 7s2.4-1.4 3.4-.6S9.2 4.8 8 7z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'
    };
    var activities = [
      { country: "RW", kind: "join", text: "Eric from Rwanda joins ChatoNet." },
      { country: "KE", kind: "register", text: "Amina from Kenya registers an account." },
      { country: "TZ", kind: "chat", text: "Neema from Tanzania opens a Swahili chat." },
      { country: "NG", kind: "chat", text: "Tunde from Nigeria says hello in English." },
      { country: "GH", kind: "activity", text: "Kwame from Ghana tries trivia challenges." },
      { country: "DE", kind: "chat", text: "Lena from Germany practises Kinyarwanda." },
      { country: "GB", kind: "activity", text: "Oliver from the UK tries spin and win." },
      { country: "RW", kind: "chat", text: "Claudine from Rwanda shares a Kinyarwanda greeting." },
      { country: "FR", kind: "register", text: "Camille from France registers an account." },
      { country: "KE", kind: "bonus", text: "Amina from Kenya may qualify for KSH 300." },
      { country: "NG", kind: "join", text: "Chioma from Nigeria joins ChatoNet." },
      { country: "US", kind: "chat", text: "Hannah from the United States opens a chat." }
    ];
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function personByName(name) {
      var i;
      for (i = 0; i < people.length; i++) {
        if (people[i].name === name) return people[i];
      }
      for (i = 0; i < africans.length; i++) {
        if (africans[i].name === name) return africans[i];
      }
      return people[0];
    }

    function soften(node) {
      if (reduce || !node) return;
      node.classList.remove("lgc-soft");
      void node.offsetWidth;
      node.classList.add("lgc-soft");
    }

    function portrait(sizeClass) {
      var box = document.createElement("div");
      box.className = "lgc-avatar " + sizeClass;
      var img = document.createElement("img");
      img.alt = "";
      img.width = 160;
      img.height = 160;
      img.decoding = "async";
      box.appendChild(img);
      var dot = document.createElement("span");
      dot.className = "lgc-presence";
      dot.setAttribute("aria-hidden", "true");
      box.appendChild(dot);
      return box;
    }

    function flagNode() {
      var img = document.createElement("img");
      img.className = "lgc-flag";
      img.alt = "";
      img.width = 18;
      img.height = 12;
      return img;
    }

    function setFlag(img, code) {
      var next = "/assets/flags/" + code.toLowerCase() + ".svg";
      if (img.getAttribute("src") !== next) img.src = next;
    }

    function setPortrait(box, person) {
      var img = box.querySelector("img");
      var next = portraitUrl(person.photo || person.name);
      if (img.getAttribute("src") === next) return;
      img.onerror = function () {
        img.onerror = null;
        img.src = "/assets/people/fallback.jpg";
      };
      img.src = next;
    }

    function statusLabel(mins) {
      return mins ? mins + " min ago" : "Online";
    }

    function markBusy(list, count) {
      var busy = {};
      var picks = shuffleCopy(list).slice(0, Math.min(count, Math.max(0, list.length - 1)));
      var i;
      for (i = 0; i < picks.length; i++) busy[picks[i].photo] = 1;
      return busy;
    }

    function actionNode(person, locked) {
      var chat;
      if (locked) {
        chat = document.createElement("span");
        chat.className = "lgc-chat-btn is-in-chat";
        chat.innerHTML = '<svg class="lgc-lock" viewBox="0 0 16 16" aria-hidden="true"><rect x="3.4" y="7.1" width="9.2" height="6.4" rx="1.3" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M5.5 7.1V5.4a2.5 2.5 0 0 1 5 0v1.7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><span>In Chat</span>';
        chat.setAttribute("aria-disabled", "true");
        chat.setAttribute("aria-label", person.name + " is in a chat");
        return chat;
      }
      chat = document.createElement("a");
      chat.className = "lgc-chat-btn";
      chat.href = "/chat/country/";
      chat.textContent = "CHAT";
      chat.setAttribute("aria-label", "Chat with " + person.name + " from " + person.place);
      chat.addEventListener("click", function (chosen) {
        return function () { writeChosenPartner(chosen); };
      }(person));
      return chat;
    }

    function paintForeigners(animate) {
      peopleEl.innerHTML = "";
      peopleEl.scrollTop = 0;
      visibleForeigners.forEach(function (person) {
        var item = document.createElement("li");
        item.className = "lgc-person";
        var avatar = portrait("lgc-avatar-sm");
        avatar.classList.add("is-online");
        setPortrait(avatar, person);
        item.appendChild(avatar);
        var info = document.createElement("div");
        info.className = "lgc-person-info";
        var name = document.createElement("strong");
        name.className = "lgc-person-name";
        name.textContent = person.name;
        var meta = document.createElement("p");
        meta.className = "lgc-person-meta";
        var years = document.createElement("span");
        years.textContent = person.age + " years";
        var place = document.createElement("span");
        place.className = "lgc-person-place";
        var flag = flagNode();
        setFlag(flag, person.country);
        place.appendChild(flag);
        place.appendChild(document.createTextNode(person.place));
        var online = document.createElement("span");
        online.className = "lgc-person-online";
        online.textContent = "Online";
        meta.appendChild(years);
        meta.appendChild(place);
        meta.appendChild(online);
        info.appendChild(name);
        info.appendChild(meta);
        item.appendChild(info);
        item.appendChild(actionNode(person, !!foreignerBusy[person.photo]));
        peopleEl.appendChild(item);
        if (animate) soften(item);
      });
    }

    function africanStatus(index) {
      return index % 2 === 0 ? "Online" : "Typing";
    }

    function paintAfricans(animate) {
      if (!africanList) return;
      africanList.innerHTML = "";
      for (var i = 0; i < visibleAfricans.length; i++) {
        var person = visibleAfricans[i];
        var item = document.createElement("li");
        item.className = "lgc-african";
        var avatar = portrait("lgc-avatar-sm");
        avatar.classList.add("is-online");
        setPortrait(avatar, person);
        item.appendChild(avatar);
        var info = document.createElement("div");
        info.className = "lgc-person-info";
        var name = document.createElement("strong");
        name.className = "lgc-person-name";
        name.textContent = person.name;
        var meta = document.createElement("p");
        meta.className = "lgc-person-meta";
        var place = document.createElement("span");
        place.className = "lgc-person-place";
        var flag = flagNode();
        setFlag(flag, person.country);
        place.appendChild(flag);
        place.appendChild(document.createTextNode(person.place));
        var status = document.createElement("span");
        var label = africanStatus(i);
        status.className = "lgc-person-online" + (label === "Typing" ? " is-typing" : "");
        status.textContent = label === "Typing" ? "Typing" : "Online";
        if (label === "Typing") {
          status.innerHTML = 'Typing<span class="lgc-dots" aria-hidden="true"><i></i><i></i><i></i></span>';
        }
        meta.appendChild(place);
        meta.appendChild(status);
        info.appendChild(name);
        info.appendChild(meta);
        item.appendChild(info);
        item.appendChild(actionNode(person, !!africanBusy[person.photo]));
        africanList.appendChild(item);
        if (animate) soften(item);
      }
    }

    function iconNode(kind) {
      var wrap = document.createElement("span");
      wrap.className = "lgc-tick-icon lgc-tick-" + kind;
      wrap.innerHTML = tickerIcons[kind] || tickerIcons.join;
      return wrap;
    }

    function addTickerSet(hidden) {
      activities.forEach(function (item) {
        var tick = document.createElement("span");
        tick.className = "lgc-tick";
        if (hidden) tick.setAttribute("aria-hidden", "true");
        tick.appendChild(iconNode(item.kind));
        var flag = flagNode();
        setFlag(flag, item.country);
        tick.appendChild(flag);
        var label = document.createElement("span");
        label.className = "lgc-tick-text";
        label.textContent = item.text;
        tick.appendChild(label);
        tickerTrack.appendChild(tick);
      });
    }
    if (tickerTrack) {
      addTickerSet(false);
      addTickerSet(true);
    }

    function paintCount(animate) {
      var next = counts[countIndex] + "+";
      if (countEl.textContent === next) return;
      countEl.textContent = next;
      if (animate) soften(countEl);
    }

    visibleForeigners = pickRandomPeople(people, 8, []);
    visibleAfricans = pickRandomPeople(africans, 4, []);
    foreignerBusy = markBusy(visibleForeigners, 3);
    africanBusy = markBusy(visibleAfricans, 1);
    paintCount(false);
    paintForeigners(false);
    paintAfricans(false);
    window.setInterval(function () {
      countIndex = (countIndex + 1) % counts.length;
      visibleForeigners = pickRandomPeople(people, 8, visibleForeigners);
      visibleAfricans = pickRandomPeople(africans, 4, visibleAfricans);
      foreignerBusy = markBusy(visibleForeigners, 3);
      africanBusy = markBusy(visibleAfricans, 1);
      paintCount(true);
      paintForeigners(true);
      paintAfricans(true);
    }, 2500);
  }

  function ensureCountries(done) {
    if (window.VUMBELA_COUNTRIES) return done();
    var loader = document.createElement("script");
    loader.src = "/assets/countries.js";
    loader.onload = done;
    document.head.appendChild(loader);
  }

  function initCountryPage() {
    var root = document.querySelector("[data-country-page]");
    if (!root) return;
    ensureCountries(function () { buildCountryPage(root); });
  }

  function buildCountryPage(root) {
    var SESSION_KEY = "chatonet.chat.session";
    var localFlags = { US: 1, CA: 1, DE: 1, GB: 1, AU: 1, FR: 1, NL: 1, SE: 1, NO: 1, IT: 1, UG: 1, KE: 1, TZ: 1, RW: 1, BI: 1, SS: 1, SO: 1, CD: 1, ET: 1, ER: 1, DJ: 1, ZM: 1, BW: 1, NG: 1, GH: 1, CM: 1 };
    var list = root.querySelector("[data-country-list]");
    var search = root.querySelector("[data-country-search]");
    var empty = root.querySelector("[data-country-empty]");
    var continueBtn = root.querySelector("[data-country-continue]");
    var note = root.querySelector("[data-country-suggest]");
    var suggested = null;
    var picked = null;
    var chosenPartner = readChosenPartner();
    try { picked = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"); } catch (e) { picked = null; }
    if (picked && picked.code) continueBtn.disabled = false;

    function sessionPayload(row) {
      var next = { code: row[0], name: row[1], language: practiceLanguage(row) };
      if (chosenPartner && chosenPartner.name) next.partner = chosenPartner;
      return next;
    }

    function flagEmoji(code) {
      if (!code || code.length !== 2) return "";
      return String.fromCodePoint(127397 + code.charCodeAt(0), 127397 + code.charCodeAt(1));
    }

    function countryByCode(code) {
      for (var i = 0; i < window.VUMBELA_COUNTRIES.length; i++) {
        if (window.VUMBELA_COUNTRIES[i][0] === code) return window.VUMBELA_COUNTRIES[i];
      }
      return null;
    }

    function countryButton(row) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "option");
      var flag = document.createElement("span");
      flag.className = "v-flag";
      flag.setAttribute("aria-hidden", "true");
      if (localFlags[row[0]]) {
        var img = document.createElement("img");
        img.src = "/assets/flags/" + row[0].toLowerCase() + ".svg";
        img.alt = "";
        img.width = 20;
        img.height = 14;
        flag.appendChild(img);
      } else {
        flag.textContent = flagEmoji(row[0]);
      }
      var name = document.createElement("span");
      name.textContent = row[1];
      btn.appendChild(flag);
      btn.appendChild(name);
      if (suggested && suggested.code === row[0] && !search.value.trim()) {
        var hint = document.createElement("span");
        hint.className = "v-suggest";
        hint.textContent = "Suggested";
        btn.appendChild(hint);
      }
      btn.addEventListener("click", function () {
        picked = sessionPayload(row);
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(picked));
        window.location.href = "/chat/free/";
      });
      return btn;
    }

    function renderCountries() {
      var q = search.value.trim().toLowerCase();
      list.innerHTML = "";
      var shown = 0;
      var rows = window.VUMBELA_COUNTRIES.filter(function (row) {
        if (!q) return true;
        return row[1].toLowerCase().indexOf(q) !== -1 || row[0].toLowerCase().indexOf(q) !== -1;
      });
      if (!q && suggested) {
        rows = rows.filter(function (row) { return row[0] !== suggested.code; });
        var top = countryByCode(suggested.code);
        if (top) rows.unshift(top);
      }
      rows.forEach(function (row) {
        var li = document.createElement("li");
        var btn = countryButton(row);
        if (picked && picked.code === row[0]) btn.setAttribute("aria-selected", "true");
        li.appendChild(btn);
        list.appendChild(li);
        shown += 1;
      });
      empty.hidden = shown !== 0;
      if (!shown) continueBtn.disabled = true;
    }

    search.addEventListener("input", function () {
      picked = null;
      continueBtn.disabled = true;
      renderCountries();
    });

    function suggestCountry(code) {
      var row = countryByCode(code);
      if (!row) return;
      suggested = { code: row[0], name: row[1], language: practiceLanguage(row) };
      if (note) {
        note.textContent = chosenPartner && chosenPartner.name
          ? "You chose " + chosenPartner.name + " from " + (chosenPartner.place || "another country") + ". Suggested country: " + suggested.name + ". You can choose a different country."
          : "Suggested country: " + suggested.name + ". You can choose a different country.";
      }
      if (!picked) {
        picked = sessionPayload(row);
        continueBtn.disabled = false;
      }
      renderCountries();
    }

    var zones = {
      "Africa/Kampala": "UG", "Africa/Nairobi": "KE", "Africa/Dar_es_Salaam": "TZ", "Africa/Lagos": "NG", "Africa/Johannesburg": "ZA",
      "Africa/Kigali": "RW", "Africa/Bujumbura": "BI", "Africa/Addis_Ababa": "ET", "Africa/Accra": "GH", "Africa/Mogadishu": "SO",
      "Africa/Juba": "SS", "Africa/Lusaka": "ZM", "Africa/Harare": "ZW", "Africa/Maputo": "MZ", "Africa/Blantyre": "MW",
      "Africa/Gaborone": "BW", "Africa/Windhoek": "NA", "Africa/Cairo": "EG", "Africa/Casablanca": "MA", "Africa/Algiers": "DZ",
      "Africa/Tunis": "TN", "Africa/Tripoli": "LY", "Africa/Khartoum": "SD", "Africa/Dakar": "SN", "Africa/Abidjan": "CI",
      "Africa/Douala": "CM", "Africa/Kinshasa": "CD", "Africa/Lubumbashi": "CD", "Africa/Luanda": "AO", "Africa/Bamako": "ML",
      "Europe/London": "GB", "Europe/Paris": "FR", "Europe/Berlin": "DE", "Europe/Rome": "IT", "Europe/Amsterdam": "NL",
      "America/New_York": "US", "America/Chicago": "US", "America/Los_Angeles": "US", "America/Toronto": "CA",
      "Australia/Sydney": "AU", "Asia/Kolkata": "IN", "Asia/Dubai": "AE", "Asia/Tokyo": "JP"
    };
    var code = "";
    try { code = zones[Intl.DateTimeFormat().resolvedOptions().timeZone] || ""; } catch (e) { code = ""; }
    renderCountries();
    suggestCountry(code);
    continueBtn.addEventListener("click", function () {
      if (!picked || !picked.code) return;
      if (chosenPartner && chosenPartner.name) picked.partner = chosenPartner;
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(picked));
      window.location.href = "/chat/free/";
    });
    search.focus();
  }

  function initFreeChat() {
    var root = document.querySelector("[data-free-chat]");
    if (!root) return;
    var SESSION_KEY = "chatonet.chat.session";
    var session = null;
    try { session = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"); } catch (e) { session = null; }
    if (!session || !session.code || !session.name) {
      window.location.replace("/chat/country/");
      return;
    }
    ensureCountries(function () { buildFreeChat(root, session); });
  }

  function buildFreeChat(root, session) {
    var FREE_LIMIT = 2;
    var SESSION_KEY = "chatonet.chat.session";
    var MESSAGE_KEY = "chatonet.chat.inbox";
    var QUOTA_URL = "/api/chat-quota/";
    var localFlags = { US: 1, CA: 1, DE: 1, GB: 1, AU: 1, FR: 1, NL: 1, SE: 1, NO: 1, IT: 1, UG: 1, KE: 1, TZ: 1, RW: 1, BI: 1, SS: 1, SO: 1, CD: 1, ET: 1, ER: 1, DJ: 1, ZM: 1, BW: 1, NG: 1, GH: 1, CM: 1 };
    var compose = root.querySelector("[data-free-compose]");
    var sending = false;
    var serverUsed = 0;

    function flagEmoji(code) {
      if (!code || code.length !== 2) return "";
      return String.fromCodePoint(127397 + code.charCodeAt(0), 127397 + code.charCodeAt(1));
    }
    function readSession() {
      try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"); } catch (e) { return session; }
    }
    function writeSession(value) {
      session = value;
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(value));
    }
    function readMessages() {
      try {
        var data = JSON.parse(localStorage.getItem(MESSAGE_KEY) || "");
        if (!data || !Array.isArray(data.messages)) return { messages: [] };
        return data;
      } catch (e) { return { messages: [] }; }
    }
    var holdReply = false;
    var replyPhase = "";
    var greetingShown = readMessages().messages.length > 0;
    try {
      if (sessionStorage.getItem("chatonet.chat.greeted") === session.code) greetingShown = true;
    } catch (e) {}
    var replyTimers = [];
    function clearReplyTimers() {
      replyTimers.forEach(function (timer) { window.clearTimeout(timer); });
      replyTimers = [];
    }
    function releaseSend() {
      sending = false;
      var sendBtn = compose.querySelector("[data-chat-send]");
      if (sendBtn) sendBtn.disabled = false;
    }
    function stageReply(kind) {
      clearReplyTimers();
      replyPhase = "typing";
      if (kind === "answer") holdReply = true;
      paintOwn();
      replyTimers.push(window.setTimeout(function () {
        replyPhase = "sending";
        paintOwn();
      }, 10000));
      replyTimers.push(window.setTimeout(function () {
        replyPhase = "";
        holdReply = false;
        if (kind === "greeting") {
          greetingShown = true;
          try { sessionStorage.setItem("chatonet.chat.greeted", session.code); } catch (e) {}
        }
        paintOwn();
        releaseSend();
      }, 13000));
    }
    var WORDS = {
      Swahili: { hello: "habari", thanks: "asante" },
      Luganda: { hello: "oli otya", thanks: "webale" },
      Kinyarwanda: { hello: "muraho", thanks: "murakoze" },
      Kirundi: { hello: "bite", thanks: "urakoze" },
      English: { hello: "hello", thanks: "thank you" },
      French: { hello: "bonjour", thanks: "merci" },
      Arabic: { hello: "marhaba", thanks: "shukran" },
      Amharic: { hello: "selam", thanks: "ameseginalehu" },
      Yoruba: { hello: "bawo", thanks: "o se" },
      Igbo: { hello: "ndewo", thanks: "daalu" },
      Hausa: { hello: "sannu", thanks: "na gode" },
      Akan: { hello: "maakye", thanks: "medaase" },
      Zulu: { hello: "sawubona", thanks: "ngiyabonga" },
      Xhosa: { hello: "molo", thanks: "enkosi" },
      Sesotho: { hello: "dumela", thanks: "kea leboha" },
      Setswana: { hello: "dumela", thanks: "ke a leboga" },
      Afrikaans: { hello: "hallo", thanks: "dankie" },
      Shona: { hello: "mhoro", thanks: "ndatenda" },
      Somali: { hello: "salaam", thanks: "mahadsanid" },
      Lingala: { hello: "mbote", thanks: "matondi" },
      Portuguese: { hello: "olá", thanks: "obrigado" },
      Spanish: { hello: "hola", thanks: "gracias" },
      German: { hello: "hallo", thanks: "danke" },
      Italian: { hello: "ciao", thanks: "grazie" },
      Dutch: { hello: "hallo", thanks: "dank je" },
      Chinese: { hello: "nǐ hǎo", thanks: "xiè xie" },
      Japanese: { hello: "konnichiwa", thanks: "arigatō" },
      Korean: { hello: "annyeong", thanks: "gomawo" },
      Hindi: { hello: "namaste", thanks: "dhanyavaad" },
      Urdu: { hello: "assalam o alaikum", thanks: "shukriya" },
      Bengali: { hello: "nomoshkar", thanks: "dhonnobad" },
      Russian: { hello: "privet", thanks: "spasibo" },
      Turkish: { hello: "merhaba", thanks: "teşekkürler" },
      Greek: { hello: "geia", thanks: "efcharistó" },
      Polish: { hello: "cześć", thanks: "dziękuję" },
      Swedish: { hello: "hej", thanks: "tack" },
      Norwegian: { hello: "hei", thanks: "takk" },
      Danish: { hello: "hej", thanks: "tak" },
      Finnish: { hello: "hei", thanks: "kiitos" },
      Indonesian: { hello: "halo", thanks: "terima kasih" },
      Malay: { hello: "hello", thanks: "terima kasih" },
      Thai: { hello: "sawasdee", thanks: "khop khun" },
      Vietnamese: { hello: "xin chào", thanks: "cảm ơn" },
      Filipino: { hello: "kamusta", thanks: "salamat" },
      Persian: { hello: "salam", thanks: "moteshakeram" },
      Wolof: { hello: "nanga def", thanks: "jërëjëf" },
      Chichewa: { hello: "moni", thanks: "zikomo" },
      Bemba: { hello: "muli shani", thanks: "natotela" }
    };
    function clipChat(text) {
      var t = String(text || "").replace(/\s+/g, " ").trim();
      if (t.length > 60) t = t.slice(0, 60).trim() + "...";
      return t;
    }
    function partnerName() {
      return partner && partner.name ? partner.name : "there";
    }
    function partnerPlace() {
      return partner && partner.place ? partner.place : "abroad";
    }
    function ensureChatStyle() {
      if (session.chatStyle === "chat" || session.chatStyle === "learn") return session.chatStyle;
      session.chatStyle = Math.random() < 0.5 ? "chat" : "learn";
      writeSession(session);
      return session.chatStyle;
    }
    function hear(text) {
      var raw = String(text || "").replace(/\s+/g, " ").trim();
      var t = raw.toLowerCase();
      return {
        raw: raw,
        t: t,
        greeting: /^(hi|hello|hey|hiya|yo|good morning|good afternoon|good evening|habari|bonjour|hola|ciao|hallo|muraho|sawubona|selam)\b/.test(t),
        how: /\b(how are you|how r you|how're you|how's it going|how is your day|how do you do|what'?s up|whats up|wassup)\b/.test(t) || /^(fine|good|great|well|not bad|i am fine|i'm fine|im fine|i am good|i'm good|am good|am fine)\b/.test(t),
        yes: /^(yes|yeah|yep|yup|ok|okay|sure|of course|correct|right|ndio|sawa|ndiyo|oui|si)\b/.test(t),
        no: /^(no|nope|nah|not really|hapana|non)\b/.test(t),
        thanks: /\b(thank|thanks|asante|webale|merci|gracias)\b/.test(t),
        bye: /\b(bye|goodbye|see you|good night|take care)\b/.test(t),
        name: /\b(?:my name is|i am called|i'm called|call me)\s+([A-Za-z][A-Za-z'\- ]{1,24})/i.exec(raw),
        iam: /^(?:i am|i'm|im)\s+([A-Za-z][A-Za-z'\-]{1,20})\s*[.!]?\s*$/i.exec(raw),
        from: /\b(?:i am from|i'm from|im from|i live in)\b\s+(.{2,40})/i.exec(raw),
        like: /\b(?:i like|i love|i enjoy)\s+(.{2,40})/i.exec(raw),
        food: /\b(food|eat|eating|hungry|lunch|dinner|breakfast|rice|chapati|ugali|matoke|pizza|tea|coffee)\b/.test(t),
        weather: /\b(weather|rain|sunny|hot|cold|wind)\b/.test(t),
        work: /\b(work|job|school|study|student|class|office)\b/.test(t),
        music: /\b(music|song|sing)\b/.test(t),
        sport: /\b(football|soccer|sport|game|match)\b/.test(t),
        family: /\b(family|mother|father|mum|mom|dad|sister|brother|kids|children)\b/.test(t),
        question: /\?\s*$/.test(t) || /^(what|where|who|why|when|how|which|can you|do you|are you)\b/.test(t)
      };
    }
    function ownName(heard) {
      if (heard.name) return heard.name[1].replace(/\s+/g, " ").trim();
      if (!heard.iam) return "";
      var word = heard.iam[1].toLowerCase();
      if (/^(fine|good|ok|okay|well|great|tired|here|happy|busy|from|in)$/.test(word)) return "";
      return heard.iam[1];
    }
    function chatLine(index, userText) {
      var name = partnerName();
      var place = partnerPlace();
      var home = session.name || "your country";
      if (!index) {
        var opens = [
          "Hi, I am " + name + " from " + place + ". How is your day going?",
          "Hello, I am " + name + ". I am in " + place + ". What are you doing today?",
          "Hi, I am " + name + " from " + place + ". Nice to meet someone from " + home + ". What would you like to talk about?"
        ];
        return opens[((name.charCodeAt(0) || 0) + (session.code ? session.code.charCodeAt(0) : 0)) % opens.length];
      }
      var heard = hear(userText);
      var who = ownName(heard);
      if (heard.bye) return "It was good talking with you. Take care.";
      if (heard.thanks) return "You are welcome. What else is happening with you today?";
      if (heard.how) return "I am doing well, thank you. How is your day in " + home + "?";
      if (who) return "Nice to meet you, " + who + ". I am " + name + " from " + place + ". What do you enjoy doing?";
      if (heard.from) return "Thanks for telling me. I am in " + place + ". What is a normal day like for you?";
      if (heard.like) return "That is a nice thing to enjoy. What do you like most about " + clipChat(heard.like[1]) + "?";
      if (heard.food) return "That sounds good. Do you usually have that at home?";
      if (heard.weather) return "I hope the weather is kind where you are. It is an ordinary day here in " + place + ".";
      if (heard.work) return "That sounds busy. Do you enjoy it?";
      if (heard.music) return "I like music too. What do you listen to?";
      if (heard.sport) return "That sounds fun. Do you play, or do you watch?";
      if (heard.family) return "Family matters. Are they close by?";
      if (heard.yes) return index === 1 ? "Good. Tell me a little more about your day." : "I am glad. What are you hoping to do later?";
      if (heard.no) return "That is all right. What would you rather talk about?";
      if (heard.greeting) return "Hello. I am " + name + ". How are you today?";
      if (/\b(pay|payment|money|withdraw|bonus|earn)\b/.test(heard.t)) return "I am just here to chat. How is your day going?";
      if (heard.question) {
        if (/\b(where|from)\b/.test(heard.t)) return "I am in " + place + ". Where are you chatting from?";
        if (/\b(name|who are you|who're you)\b/.test(heard.t)) return "I am " + name + ", from " + place + ". What is your name?";
        if (/\b(age|old)\b/.test(heard.t)) return "I would rather talk about the day. What are you doing right now?";
        if (/\b(language|speak)\b/.test(heard.t)) return "I am writing in English here. Which language do you use at home?";
        return "Good question. I am here for an ordinary chat from " + place + ". What about you?";
      }
      if (index === 1) return "Thanks for that. What is something you like about " + home + "?";
      if (index === 2) return "That is interesting. Is that part of your usual day?";
      return "I am glad we are talking. Tell me one more thing about your day.";
    }
    function learnLine(language, index, userText) {
      var name = partnerName();
      var place = partnerPlace();
      var words = WORDS[language] || { hello: "", thanks: "" };
      var hello = words.hello;
      var thanks = words.thanks;
      var helloAsk = hello ? "Is " + hello + " how you say hello in " + language + "?" : "Can you type hello in " + language + "?";
      var thanksAsk = thanks ? "Does " + thanks + " mean thank you?" : "What is the word for thank you in " + language + "?";
      if (!index) return "Hi, I am " + name + " from " + place + ". I want to learn " + language + ". Can you help me practice in this chat?";
      var heard = hear(userText);
      var who = ownName(heard);
      if (heard.bye) return "Thank you for the practice. Take care.";
      if (heard.no) return "That is okay. If you have a moment, could you still type hello in " + language + "?";
      if (hello && heard.t.indexOf(hello) !== -1) return "Yes, " + hello + ". I will use that for hello. " + thanksAsk;
      if (thanks && heard.t.indexOf(thanks) !== -1) return "Thank you. I have " + thanks + " now. Can you use it in one short sentence?";
      if (heard.how) return "I am well, thank you. How do I ask that in " + language + "?";
      if (who) return "Nice to meet you, " + who + ". I am " + name + ". " + helloAsk;
      if (heard.yes) return index === 1 ? "Thank you. " + helloAsk : "Good. " + thanksAsk;
      if (heard.greeting) return "Hello. I want to answer in " + language + ". " + helloAsk;
      if (heard.food) return "That sounds nice. What is the " + language + " word for food?";
      if (heard.weather) return "I hope the weather is good there. How do I say that in " + language + "?";
      if (heard.like) return "That is good to hear. Can you tell me the " + language + " word for it?";
      if (heard.question && /\b(who|name)\b/.test(heard.t)) return "I am " + name + " from " + place + ". I am here to learn " + language + ". What is your name?";
      if (heard.question && /\bwhere\b/.test(heard.t)) return "I am in " + place + ". Can you still show me one simple " + language + " word?";
      if (heard.raw && heard.raw.length <= 24 && heard.raw.indexOf(" ") === -1) return "Is " + heard.raw + " a " + language + " word I should learn?";
      if (index === 1) return "Thank you for writing. " + helloAsk;
      if (index === 2) return "I am following you. " + thanksAsk;
      return "This is helping. Please type one short " + language + " line I can copy.";
    }
    function lineFor(language, index, countryName, userText) {
      if (ensureChatStyle() === "chat") return chatLine(index, userText);
      return learnLine(language, index, userText);
    }
    function pickPartner(code) {
      var pool = LIVE_FOREIGNERS;
      var n = (code.charCodeAt(0) || 0) + (code.charCodeAt(1) || 0);
      for (var i = 0; i < pool.length; i++) {
        var person = pool[(n + i) % pool.length];
        if (person.country !== code) return person;
      }
      return pool[0];
    }
    (function alignCountryLanguage() {
      if (!window.VUMBELA_COUNTRIES || readMessages().messages.length) return;
      var row = null;
      var i;
      for (i = 0; i < window.VUMBELA_COUNTRIES.length; i += 1) {
        if (window.VUMBELA_COUNTRIES[i][0] === session.code) { row = window.VUMBELA_COUNTRIES[i]; break; }
      }
      var local = practiceLanguage(row);
      if (local && session.language !== local) {
        session.language = local;
        writeSession(session);
      }
    })();
    var partner = session.partner && session.partner.name && session.partner.country && knownPhotos[String(session.partner.photo || "").toLowerCase()] ? session.partner : pickPartner(session.code);
    function usedCount() { return Math.max(readMessages().messages.length, serverUsed); }
    function remaining() { return Math.max(0, FREE_LIMIT - usedCount()); }
    function countLabel() {
      var left = remaining();
      return left === 1 ? "1 free message remaining." : left + " free messages remaining.";
    }
    function paintCount() {
      var el = compose.querySelector("[data-chat-count]");
      if (el) el.textContent = countLabel();
    }
    function paintOwn() {
      var feed = compose.querySelector("[data-own-feed]");
      var language = session.language || "English";
      var saved = readMessages().messages;
      var lines = [];
      if (greetingShown) lines.push({ role: "partner", text: lineFor(language, 0, session.name) });
      saved.forEach(function (item, index) {
        lines.push({ role: "you", text: item.text, country: item.country || session.code });
        var waiting = holdReply && index === saved.length - 1;
        if (!waiting) lines.push({ role: "partner", text: lineFor(language, index + 1, session.name, item.text) });
      });
      feed.innerHTML = "";
      lines.forEach(function (item) {
        var row = document.createElement("div");
        row.className = "bubble-row " + (item.role === "you" ? "is-mine" : "is-them");
        var msg = document.createElement("p");
        msg.textContent = item.text;
        row.appendChild(msg);
        feed.appendChild(row);
      });
      if (replyPhase) {
        var typing = document.createElement("div");
        typing.className = "bubble-row is-them";
        var status = document.createElement("p");
        if (replyPhase === "sending") {
          status.className = "typing-status";
          status.textContent = "Sending";
        } else {
          status.className = "typing-dots";
          status.setAttribute("aria-label", partner.name + " is typing");
          status.innerHTML = "<i></i><i></i><i></i>";
        }
        typing.appendChild(status);
        feed.appendChild(typing);
      }
      feed.scrollTop = saved.length ? feed.scrollHeight : 0;
    }
    function paintLanguages() {
      var wrap = compose.querySelector("[data-chat-langs]");
      wrap.innerHTML = "";
      var country = window.VUMBELA_COUNTRIES.filter(function (row) { return row[0] === session.code; })[0];
      var languages = country ? country.slice(2) : ["English"];
      if (languages.indexOf(session.language) === -1) session.language = languages[0];
      languages.forEach(function (language) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = language;
        if (language === session.language) btn.className = "is-on";
        btn.addEventListener("click", function () {
          session.language = language;
          writeSession(session);
          paintLanguages();
          paintOwn();
        });
        wrap.appendChild(btn);
      });
      var nameEl = compose.querySelector("[data-inbox-name]");
      if (nameEl) nameEl.textContent = partner.name;
      var placeEl = compose.querySelector("[data-inbox-place]");
      if (placeEl) placeEl.textContent = partner.place;
      var flagEl = compose.querySelector("[data-inbox-flag]");
      if (flagEl) {
        flagEl.innerHTML = "";
        if (localFlags[partner.country]) {
          var flag = document.createElement("img");
          flag.alt = "";
          flag.width = 18;
          flag.height = 12;
          flag.src = "/assets/flags/" + partner.country.toLowerCase() + ".svg";
          flagEl.appendChild(flag);
        } else {
          flagEl.textContent = flagEmoji(partner.country);
        }
      }
      var avatar = compose.querySelector("[data-inbox-avatar]");
      if (avatar && !avatar.querySelector("img")) {
        var photo = document.createElement("img");
        photo.alt = "";
        photo.src = portraitUrl(partner.photo);
        photo.onerror = function () { photo.onerror = null; photo.src = "/assets/people/fallback.jpg"; };
        avatar.appendChild(photo);
        var live = document.createElement("span");
        live.className = "inbox-live";
        live.setAttribute("aria-hidden", "true");
        avatar.appendChild(live);
      }
    }
    function applyQuota(data) {
      if (!data || !Array.isArray(data.messages)) return;
      var incoming = data.messages.filter(function (item) { return item && item.text; }).slice(0, FREE_LIMIT);
      if (incoming.length >= readMessages().messages.length) {
        try { localStorage.setItem(MESSAGE_KEY, JSON.stringify({ messages: incoming })); } catch (e) {}
      }
      serverUsed = Math.max(typeof data.used === "number" ? data.used : incoming.length, readMessages().messages.length);
      paintOwn();
      paintCount();
    }
    var regCard = document.createElement("div");
    regCard.innerHTML = '<h2 id="reg-title">Enjoying your conversation? 😊</h2><p class="lede">You\'ve used your 2 free messages!</p><p>Create your free account to continue chatting with people worldwide, connect with new friends and access earning opportunities.</p><ul class="v-benefits"><li>Continue chatting according to your account access.</li><li>Connect with people around the world.</li><li>Teach foreigners Swahili, Luganda and other local languages.</li><li>Access available earning opportunities.</li><li>Create an account to access eligible payment and withdrawal features.</li></ul><div class="v-modal-actions"><a class="btn btn-gold" href="' + REG + '" target="_blank" rel="noopener noreferrer">Create an Account</a><button class="btn btn-ghost" type="button" data-maybe-later>Maybe Later</button></div>';
    var regModal = document.createElement("div");
    regModal.className = "v-modal";
    regModal.hidden = true;
    var panel = document.createElement("div");
    panel.className = "v-modal-card v-modal-card-account";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-labelledby", "reg-title");
    panel.appendChild(regCard);
    regModal.appendChild(panel);
    document.body.appendChild(regModal);
    regCard.querySelector("[data-maybe-later]").addEventListener("click", function () { regModal.hidden = true; });
    compose.querySelector("[data-chat-form]").addEventListener("submit", function (event) {
      event.preventDefault();
      if (sending || replyPhase) return;
      var input = compose.querySelector("[data-chat-input]");
      var text = input.value.replace(/\s+/g, " ").trim();
      if (!text) return;
      if (remaining() <= 0) {
        regModal.hidden = false;
        return;
      }
      sending = true;
      var sendBtn = compose.querySelector("[data-chat-send]");
      sendBtn.disabled = true;
      fetch(QUOTA_URL, {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text, country: session.code, language: session.language || "English" })
      }).then(function (res) {
        return res.json().then(function (data) { return { ok: res.ok, status: res.status, data: data }; });
      }).then(function (result) {
        if (result.status === 403 || (result.data && result.data.limit)) {
          if (result.data) applyQuota(result.data);
          regModal.hidden = false;
          return;
        }
        var savedText = result.data && result.data.messages && result.data.messages.length ? result.data.messages[result.data.messages.length - 1].text : "";
        if (!result.ok || savedText !== text) {
          if (result.data) applyQuota(result.data);
          compose.querySelector("[data-chat-count]").textContent = "Message was not sent.";
          return;
        }
        if (result.data) applyQuota(result.data);
        input.value = "";
        input.readOnly = true;
        input.blur();
        paintCount();
        stageReply("answer");
      }).catch(function () {
        var local = readMessages();
        if (local.messages.length >= FREE_LIMIT) {
          regModal.hidden = false;
          return;
        }
        local.messages.push({ text: text, country: session.code, language: session.language || "English" });
        try { localStorage.setItem(MESSAGE_KEY, JSON.stringify(local)); } catch (e) {}
        serverUsed = local.messages.length;
        input.value = "";
        input.readOnly = true;
        input.blur();
        paintCount();
        stageReply("answer");
      }).then(function () {
        if (!replyPhase) releaseSend();
      });
    });
    paintLanguages();
    paintOwn();
    paintCount();
    if (!greetingShown) stageReply("greeting");
    var answerBox = compose.querySelector("[data-chat-input]");
    if (answerBox) {
      answerBox.readOnly = true;
      answerBox.addEventListener("pointerdown", function () { answerBox.readOnly = false; });
      answerBox.blur();
    }
    fetch(QUOTA_URL, { method: "GET", credentials: "same-origin", cache: "no-store" })
      .then(function (res) { return res.json(); })
      .then(applyQuota)
      .catch(function () {});
  }

  function initChatGate() {
    if (document.querySelector("[data-country-page]")) return initCountryPage();
    if (document.querySelector("[data-free-chat]")) return initFreeChat();
    var root = document.querySelector("[data-live-chat]");
    if (!root) return;
    if (!window.VUMBELA_COUNTRIES) {
      var loader = document.createElement("script");
      loader.src = "/assets/countries.js";
      loader.onload = function () { initChatGate(); };
      document.head.appendChild(loader);
      return;
    }
    var start = root.querySelector("[data-start-chat]");
    if (!start) return;
    var FREE_LIMIT = 2;
    var SESSION_KEY = "chatonet.chat.session";
    var MESSAGE_KEY = "chatonet.chat.messages";
    var QUOTA_URL = "/api/chat-quota/";
    var localFlags = { US: 1, CA: 1, DE: 1, GB: 1, AU: 1, FR: 1, NL: 1, SE: 1, NO: 1, IT: 1, UG: 1, KE: 1, TZ: 1, RW: 1, BI: 1, SS: 1, SO: 1, CD: 1, ET: 1, ER: 1, DJ: 1, ZM: 1, BW: 1, NG: 1, GH: 1, CM: 1 };
    var sending = false;
    var serverUsed = 0;
    var suggested = null;
    var body = root.querySelector(".lgc-body");
    var compose = document.createElement("div");
    compose.className = "lgc-compose";
    compose.hidden = true;
    compose.innerHTML = '<p class="lgc-compose-meta"><span data-chat-place></span><button type="button" data-change-country>Change country</button></p><p class="lgc-lang-label">Language to teach or practise</p><div class="lgc-langs" data-chat-langs></div><div class="lgc-own" data-own-feed></div><form data-chat-form><label>Your message<textarea data-chat-input maxlength="500" required></textarea></label><p class="lgc-count" data-chat-count role="status"></p><button class="btn btn-gold" type="submit" data-chat-send>Send</button></form>';
    body.insertBefore(compose, start);

    function flagEmoji(code) {
      if (!code || code.length !== 2) return "";
      return String.fromCodePoint(127397 + code.charCodeAt(0), 127397 + code.charCodeAt(1));
    }

    function readSession() {
      try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"); } catch (e) { return null; }
    }

    function writeSession(value) {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(value));
    }

    function readMessages() {
      try {
        var data = JSON.parse(localStorage.getItem(MESSAGE_KEY) || "");
        if (!data || !Array.isArray(data.messages)) return { messages: [] };
        return data;
      } catch (e) {
        return { messages: [] };
      }
    }

    function usedCount() {
      return Math.max(readMessages().messages.length, serverUsed);
    }

    function remaining() {
      return Math.max(0, FREE_LIMIT - usedCount());
    }

    function applyQuota(data) {
      if (!data || !Array.isArray(data.messages)) return;
      var incoming = data.messages.filter(function (item) { return item && item.text; }).slice(0, FREE_LIMIT);
      var local = readMessages();
      if (incoming.length >= local.messages.length) {
        try { localStorage.setItem(MESSAGE_KEY, JSON.stringify({ messages: incoming })); } catch (e) {}
      }
      serverUsed = Math.max(typeof data.used === "number" ? data.used : incoming.length, readMessages().messages.length);
      paintOwn();
      paintCount();
    }

    function loadQuota() {
      return fetch(QUOTA_URL, { method: "GET", credentials: "same-origin", cache: "no-store" })
        .then(function (res) {
          return res.json().then(function (data) { return { ok: res.ok, status: res.status, data: data }; }).catch(function () { return { ok: false, status: res.status, data: null }; });
        })
        .then(function (result) {
          if (result.data) applyQuota(result.data);
          return result;
        })
        .catch(function () { return null; });
    }

    function countLabel() {
      var left = remaining();
      return left === 1 ? "1 free message remaining." : left + " free messages remaining.";
    }

    function paintCount() {
      if (compose.hidden) return;
      var el = compose.querySelector("[data-chat-count]");
      if (el) el.textContent = countLabel();
    }

    function paintOwn() {
      var feed = compose.querySelector("[data-own-feed]");
      feed.innerHTML = "";
      readMessages().messages.forEach(function (item) {
        var row = document.createElement("article");
        row.className = "lgc-row";
        var avatar = document.createElement("div");
        avatar.className = "lgc-avatar lgc-avatar-sm";
        var letter = document.createElement("span");
        letter.className = "lgc-letter";
        letter.textContent = "Y";
        avatar.appendChild(letter);
        var copy = document.createElement("div");
        var who = document.createElement("p");
        who.className = "lgc-who";
        var strong = document.createElement("strong");
        strong.textContent = "You";
        who.appendChild(strong);
        var flag = document.createElement("img");
        flag.className = "lgc-flag";
        flag.alt = "";
        flag.width = 18;
        flag.height = 12;
        if (localFlags[item.country]) {
          flag.src = "/assets/flags/" + item.country.toLowerCase() + ".svg";
          who.appendChild(flag);
        } else if (item.country) {
          var emoji = document.createElement("span");
          emoji.className = "lgc-flag-emoji";
          emoji.textContent = flagEmoji(item.country);
          who.appendChild(emoji);
        }
        var online = document.createElement("span");
        online.className = "lgc-online";
        online.setAttribute("aria-label", "Online");
        who.appendChild(online);
        var msg = document.createElement("p");
        msg.className = "lgc-msg";
        msg.textContent = item.text;
        copy.appendChild(who);
        copy.appendChild(msg);
        row.appendChild(avatar);
        row.appendChild(copy);
        feed.appendChild(row);
      });
    }

    function paintLanguages(session) {
      var wrap = compose.querySelector("[data-chat-langs]");
      wrap.innerHTML = "";
      var country = window.VUMBELA_COUNTRIES.filter(function (row) { return row[0] === session.code; })[0];
      var languages = country ? country.slice(2) : ["English"];
      if (languages.indexOf(session.language) === -1) session.language = languages[0];
      languages.forEach(function (language) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = language;
        if (language === session.language) btn.className = "is-on";
        btn.addEventListener("click", function () {
          session.language = language;
          writeSession(session);
          paintLanguages(session);
        });
        wrap.appendChild(btn);
      });
      compose.querySelector("[data-chat-place]").textContent = session.name;
    }

    function openChat(session) {
      writeSession(session);
      compose.hidden = false;
      paintLanguages(session);
      paintOwn();
      paintCount();
    }

    function dialog(card) {
      var modal = document.createElement("div");
      modal.className = "v-modal";
      modal.hidden = true;
      var panel = document.createElement("div");
      panel.className = "v-modal-card";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "true");
      panel.appendChild(card);
      modal.appendChild(panel);
      document.body.appendChild(modal);
      return modal;
    }

    var countryCard = document.createElement("div");
    countryCard.innerHTML = '<h2 id="country-title">Which country are you from?</h2><p class="muted v-country-note" data-country-suggest>Choose your country to continue.</p><input class="v-search" type="search" data-country-search placeholder="Search countries" aria-label="Search countries"><ul class="v-country-list" data-country-list></ul><p class="muted" data-country-empty hidden>No country matches that search.</p><button class="btn btn-gold" type="button" data-country-continue disabled>Continue</button>';
    var countryModal = dialog(countryCard);
    countryCard.querySelector("h2").id = "country-title";
    countryModal.querySelector("[role=dialog]").setAttribute("aria-labelledby", "country-title");
    var list = countryCard.querySelector("[data-country-list]");
    var search = countryCard.querySelector("[data-country-search]");
    var empty = countryCard.querySelector("[data-country-empty]");
    var continueBtn = countryCard.querySelector("[data-country-continue]");
    var picked = null;

    function countryButton(row) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "option");
      var flag = document.createElement("span");
      flag.className = "v-flag";
      flag.setAttribute("aria-hidden", "true");
      if (localFlags[row[0]]) {
        var img = document.createElement("img");
        img.src = "/assets/flags/" + row[0].toLowerCase() + ".svg";
        img.alt = "";
        img.width = 20;
        img.height = 14;
        flag.appendChild(img);
      } else {
        flag.textContent = flagEmoji(row[0]);
      }
      var name = document.createElement("span");
      name.textContent = row[1];
      btn.appendChild(flag);
      btn.appendChild(name);
      if (suggested && suggested.code === row[0] && !search.value.trim()) {
        var hint = document.createElement("span");
        hint.className = "v-suggest";
        hint.textContent = "Suggested";
        btn.appendChild(hint);
      }
      btn.addEventListener("click", function () {
        picked = { code: row[0], name: row[1], language: practiceLanguage(row) };
        list.querySelectorAll("button").forEach(function (el) { el.setAttribute("aria-selected", el === btn ? "true" : "false"); });
        continueBtn.disabled = false;
      });
      return btn;
    }

    function countryByCode(code) {
      for (var i = 0; i < window.VUMBELA_COUNTRIES.length; i++) {
        if (window.VUMBELA_COUNTRIES[i][0] === code) return window.VUMBELA_COUNTRIES[i];
      }
      return null;
    }

    function renderCountries() {
      var q = search.value.trim().toLowerCase();
      list.innerHTML = "";
      var shown = 0;
      var rows = window.VUMBELA_COUNTRIES.filter(function (row) {
        if (!q) return true;
        return row[1].toLowerCase().indexOf(q) !== -1 || row[0].toLowerCase().indexOf(q) !== -1;
      });
      if (!q && suggested) {
        rows = rows.filter(function (row) { return row[0] !== suggested.code; });
        var top = countryByCode(suggested.code);
        if (top) rows.unshift(top);
      }
      rows.forEach(function (row) {
        var li = document.createElement("li");
        var btn = countryButton(row);
        if (picked && picked.code === row[0]) btn.setAttribute("aria-selected", "true");
        li.appendChild(btn);
        list.appendChild(li);
        shown += 1;
      });
      empty.hidden = shown !== 0;
      if (!shown) continueBtn.disabled = true;
    }

    function suggestCountry(code) {
      var row = countryByCode(code);
      if (!row) return;
      suggested = { code: row[0], name: row[1], language: practiceLanguage(row) };
      var note = countryCard.querySelector("[data-country-suggest]");
      if (note) note.textContent = "Suggested country: " + suggested.name + ". You can choose a different country.";
      if (!picked) {
        picked = { code: suggested.code, name: suggested.name, language: suggested.language };
        continueBtn.disabled = false;
      }
      renderCountries();
    }

    function detectCountry() {
      var zones = {
        "Africa/Kampala": "UG", "Africa/Nairobi": "KE", "Africa/Dar_es_Salaam": "TZ", "Africa/Lagos": "NG", "Africa/Johannesburg": "ZA",
        "Africa/Kigali": "RW", "Africa/Bujumbura": "BI", "Africa/Addis_Ababa": "ET", "Africa/Accra": "GH", "Africa/Mogadishu": "SO",
        "Africa/Juba": "SS", "Africa/Lusaka": "ZM", "Africa/Harare": "ZW", "Africa/Maputo": "MZ", "Africa/Blantyre": "MW",
        "Africa/Gaborone": "BW", "Africa/Windhoek": "NA", "Africa/Cairo": "EG", "Africa/Casablanca": "MA", "Africa/Algiers": "DZ",
        "Africa/Tunis": "TN", "Africa/Tripoli": "LY", "Africa/Khartoum": "SD", "Africa/Dakar": "SN", "Africa/Abidjan": "CI",
        "Africa/Douala": "CM", "Africa/Kinshasa": "CD", "Africa/Lubumbashi": "CD", "Africa/Luanda": "AO", "Africa/Bamako": "ML",
        "Africa/Conakry": "GN", "Africa/Freetown": "SL", "Africa/Monrovia": "LR", "Africa/Niamey": "NE", "Africa/Ndjamena": "TD",
        "Africa/Bangui": "CF", "Africa/Libreville": "GA", "Africa/Brazzaville": "CG", "Africa/Malabo": "GQ", "Africa/Porto-Novo": "BJ",
        "Africa/Lome": "TG", "Africa/Ouagadougou": "BF", "Africa/Nouakchott": "MR", "Africa/Banjul": "GM", "Africa/Bissau": "GW",
        "Africa/Asmara": "ER", "Africa/Djibouti": "DJ", "Africa/Maseru": "LS", "Africa/Mbabane": "SZ", "Africa/Kigali": "RW",
        "Europe/London": "GB", "Europe/Paris": "FR", "Europe/Berlin": "DE", "Europe/Rome": "IT", "Europe/Amsterdam": "NL",
        "Europe/Stockholm": "SE", "Europe/Oslo": "NO", "Europe/Madrid": "ES", "Europe/Lisbon": "PT", "Europe/Brussels": "BE",
        "Europe/Dublin": "IE", "Europe/Zurich": "CH", "Europe/Vienna": "AT", "Europe/Warsaw": "PL", "Europe/Athens": "GR",
        "America/New_York": "US", "America/Chicago": "US", "America/Denver": "US", "America/Los_Angeles": "US", "America/Phoenix": "US",
        "America/Toronto": "CA", "America/Vancouver": "CA", "America/Winnipeg": "CA", "America/Halifax": "CA",
        "Australia/Sydney": "AU", "Australia/Melbourne": "AU", "Australia/Perth": "AU", "Australia/Brisbane": "AU",
        "Asia/Kolkata": "IN", "Asia/Karachi": "PK", "Asia/Dhaka": "BD", "Asia/Tokyo": "JP", "Asia/Shanghai": "CN",
        "Asia/Dubai": "AE", "Asia/Riyadh": "SA", "Asia/Singapore": "SG", "Pacific/Auckland": "NZ"
      };
      var code = "";
      try { code = zones[Intl.DateTimeFormat().resolvedOptions().timeZone] || ""; } catch (e) { code = ""; }
      if (!code) {
        var match = /-([A-Za-z]{2})\b/.exec(navigator.language || "");
        if (match) code = match[1].toUpperCase();
      }
      suggestCountry(code);
    }

    search.addEventListener("input", function () {
      picked = null;
      continueBtn.disabled = true;
      renderCountries();
    });
    renderCountries();

    function showCountry() {
      if (!picked && suggested) {
        picked = { code: suggested.code, name: suggested.name, language: suggested.language };
        continueBtn.disabled = false;
      }
      renderCountries();
      countryModal.hidden = false;
      var selected = list.querySelector('[aria-selected="true"]');
      if (selected && selected.scrollIntoView) selected.scrollIntoView({ block: "nearest" });
      search.focus();
    }

    continueBtn.addEventListener("click", function () {
      if (!picked) return;
      countryModal.hidden = true;
      openChat(picked);
    });

    var regCard = document.createElement("div");
    regCard.innerHTML = '<h2 id="reg-title">Enjoying your conversation? 😊</h2><p class="lede">You\'ve used your 2 free messages!</p><p>Create your free account to continue chatting with people worldwide, connect with new friends and access earning opportunities.</p><ul class="v-benefits"><li>Continue chatting according to your account access.</li><li>Connect with people around the world.</li><li>Teach foreigners Swahili, Luganda and other local languages.</li><li>Access available earning opportunities.</li><li>Create an account to access eligible payment and withdrawal features.</li></ul><div class="v-modal-actions"><a class="btn btn-gold" href="' + REG + '" target="_blank" rel="noopener noreferrer">Create an Account</a><button class="btn btn-ghost" type="button" data-maybe-later>Maybe Later</button></div>';
    var regModal = dialog(regCard);
    regModal.querySelector("[role=dialog]").classList.add("v-modal-card-account");
    regModal.querySelector("[role=dialog]").setAttribute("aria-labelledby", "reg-title");
    regCard.querySelector("[data-maybe-later]").addEventListener("click", function () { regModal.hidden = true; });

    function showRegister() {
      regModal.hidden = false;
    }

    compose.querySelector("[data-change-country]").addEventListener("click", function () {
      var session = readSession();
      picked = session && session.code ? { code: session.code, name: session.name, language: session.language || "English" } : null;
      continueBtn.disabled = !picked;
      search.value = "";
      showCountry();
    });

    compose.querySelector("[data-chat-form]").addEventListener("submit", function (event) {
      event.preventDefault();
      if (sending) return;
      var input = compose.querySelector("[data-chat-input]");
      var text = input.value.replace(/\s+/g, " ").trim();
      if (!text) return;
      if (remaining() <= 0) {
        showRegister();
        return;
      }
      var session = readSession();
      if (!session) {
        showCountry();
        return;
      }
      sending = true;
      var sendBtn = compose.querySelector("[data-chat-send]");
      sendBtn.disabled = true;
      fetch(QUOTA_URL, {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text, country: session.code, language: session.language || "English" })
      }).then(function (res) {
        return res.json().then(function (data) { return { ok: res.ok, status: res.status, data: data }; });
      }).then(function (result) {
        if (result.data) applyQuota(result.data);
        if (result.status === 403 || (result.data && result.data.limit)) {
          showRegister();
          return;
        }
        var savedText = result.data && result.data.messages && result.data.messages.length ? result.data.messages[result.data.messages.length - 1].text : "";
        if (!result.ok || savedText !== text) {
          compose.querySelector("[data-chat-count]").textContent = "Message was not sent.";
          return;
        }
        input.value = "";
        paintOwn();
        paintCount();
      }).catch(function () {
        compose.querySelector("[data-chat-count]").textContent = "Message was not sent.";
      }).then(function () {
        sending = false;
        sendBtn.disabled = false;
      });
    });

    start.addEventListener("click", function () {
      var session = readSession();
      if (session && session.code && session.name) openChat(session);
      else showCountry();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      if (!countryModal.hidden) countryModal.hidden = true;
      if (!regModal.hidden) regModal.hidden = true;
    });

    detectCountry();
    loadQuota();
    window.addEventListener("storage", function (event) {
      if (event.key !== MESSAGE_KEY) return;
      serverUsed = Math.max(serverUsed, readMessages().messages.length);
      paintOwn();
      paintCount();
    });
  }
})();
