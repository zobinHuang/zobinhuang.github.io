// Renders content.js into the page and handles the language switch.
// English is the default; the choice is remembered, and ?lang=zh works as a link.

(function () {
  const LANGS = ["en", "zh"];

  // Logos are drawn inline from here, so the page loads nothing from other sites.
  const ICONS = {
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="1"/><path d="M2 5l10 8 10-8"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>'
  };

  function pickLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    const saved = localStorage.getItem("lang");
    if (LANGS.includes(saved)) return saved;
    return "en";
  }

  function t(v, lang) {
    if (v == null) return "";
    return typeof v === "string" ? v : (v[lang] ?? v.en ?? "");
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // Only https links and links inside this site are allowed; anything else
  // (javascript:, data:, plain http) is dropped.
  function safeHref(href) {
    if (!href) return null;
    try {
      const u = new URL(href, location.href);
      if (u.protocol === "https:") return u.href;
      if (u.origin === location.origin) return u.href;
    } catch (e) { /* not a URL */ }
    return null;
  }

  // An outside link opens in a new tab with no access back to this page and no referrer.
  function linkHTML(href, inner) {
    const safe = safeHref(href);
    if (!safe) return inner;
    const outside = new URL(safe).origin !== location.origin;
    const extra = outside ? ' target="_blank" rel="noopener noreferrer nofollow"' : "";
    return `<a href="${esc(safe)}"${extra}>${inner}</a>`;
  }

  function linksHTML(links, lang) {
    return (links || [])
      .map(l => {
        const a = linkHTML(l.href, esc(t(l.label, lang)));
        // Preprints keep arXiv's red; a venue stays a venue even when it
        // points at the arXiv copy.
        return /^arXiv/.test(l.label.en) ? a.replace("<a ", '<a class="arxiv" ') : a;
      })
      .join("");
  }

  function contactHTML(lang) {
    return SITE.contact.map((c, i) => {
      const inner = `<span class="icon">${ICONS[c.icon] || ""}</span>${esc(t(c.label, lang))}`;
      if (c.email) return `<a href="#" class="contact" data-mail="${i}">${inner}</a>`;
      return linkHTML(c.href, inner).replace("<a ", '<a class="contact" ');
    }).join("");
  }

  // Turns [[name]] into that place's logo.
  function withLogos(html) {
    const img = k => SITE.logos && SITE.logos[k]
      ? `<img class="logo" src="${esc(SITE.logos[k])}" alt="">` : "";
    // Keep each logo on the same line as the link, the word or, in Chinese,
    // the one character after it, so a long phrase can still wrap.
    return html.replace(/\[\[(\w+)\]\]\s*(<a\b[^>]*>.*?<\/a>|[A-Za-z0-9][\w.'’-]*|[^\s<])?/g, (m, k, next) =>
      next ? `<span class="nowrap">${img(k)} ${next}</span>` : img(k));
  }

  // Links written by hand in the content get the same rules as the rest.
  function hardenLinks(root) {
    root.querySelectorAll("a[href]").forEach(a => {
      const safe = safeHref(a.getAttribute("href"));
      if (!safe) { a.replaceWith(...a.childNodes); return; }
      a.setAttribute("href", safe);
      if (new URL(safe).origin !== location.origin) {
        a.target = "_blank";
        a.rel = "noopener noreferrer nofollow";
      }
    });
  }

  // A picture path, or { video, poster } for a silent looping animation.
  // once: a video in the carousel plays through one time and is started by the carousel.
  function mediaHTML(m, alt, once) {
    if (typeof m === "string") return `<img src="${esc(m)}" alt="${esc(alt)}" loading="lazy">`;
    const play = once ? "" : " autoplay loop";
    return `<video src="${esc(m.video)}"${m.poster ? ` poster="${esc(m.poster)}"` : ""}${play} muted playsinline preload="metadata" aria-label="${esc(alt)}"></video>`;
  }

  function endWithPeriod(s) {
    return /[.?!]$/.test(s) ? s : s + ".";
  }

  // "What I am building" and "What I have built": one slide at a time. A
  // video slide turns when its video has played to the end; a picture or a
  // looping animation turns after a few seconds. Nothing turns while the
  // pointer is over it.
  const SLIDE_SECONDS = 7;

  function makeCarousel(id, items) {
    const box = document.getElementById(id);
    const c = { i: 0, timer: null, hover: false, pending: false };

    function render(lang) {
      box.querySelector(".carousel-track").innerHTML = items().map(b => {
        const media = Array.isArray(b.media) ? b.media[0] : b.media;
        return `
        <article class="slide">
          <div class="slide-media">${media ? mediaHTML(media, t(b.title, lang), true) : ""}</div>
          <div class="slide-text">
            <div class="slide-head">
              <h3>${b.logo ? `<img class="slide-logo" src="${esc(b.logo)}" alt="">` : ""}${t(b.title, lang)}</h3>
              ${b.links && b.links.length ? `<p class="links">${linksHTML(b.links, lang)}</p>` : ""}
            </div>
            ${b.date ? `<p class="slide-date">${esc(t(b.date, lang))}</p>` : ""}
            <p>${t(b.text, lang)}</p>
          </div>
        </article>`;
      }).join("");
      box.querySelectorAll(".slide video").forEach(v => {
        v.addEventListener("ended", () => { if (v === current()) advance(); });
        // A video that cannot play falls back to the timer.
        v.addEventListener("error", () => { if (v === current()) armTimer(); });
      });
      show(c.i);
    }

    function show(i) {
      const n = items().length;
      c.i = (i + n) % n;
      box.querySelector(".carousel-track").style.transform = `translateX(-${c.i * 100}%)`;
      box.querySelector(".carousel-count").textContent = `${c.i + 1} / ${n}`;
      arm();
    }

    function current() {
      const slide = box.querySelectorAll(".slide")[c.i];
      return slide ? slide.querySelector("video") : null;
    }

    // Start the slide now shown: its video from the beginning, or the timer.
    function arm() {
      clearTimeout(c.timer);
      c.pending = false;
      const v = current();
      box.querySelectorAll(".slide video").forEach(o => { if (o !== v) o.pause(); });
      if (v) {
        v.currentTime = 0;
        const p = v.play();
        if (p) p.catch(() => armTimer());
        // In case "ended" never comes, turn a little after the video's length.
        const backup = () => {
          if (v !== current() || !isFinite(v.duration)) return;
          clearTimeout(c.timer);
          c.timer = setTimeout(advance, (v.duration + 2) * 1000);
        };
        if (v.readyState >= 1) backup(); else v.addEventListener("loadedmetadata", backup, { once: true });
      } else {
        armTimer();
      }
    }

    function armTimer() {
      clearTimeout(c.timer);
      c.timer = setTimeout(advance, SLIDE_SECONDS * 1000);
    }

    function advance() {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (c.hover) { c.pending = true; return; }
      show(c.i + 1);
    }

    box.querySelector(".carousel-prev").addEventListener("click", e => { e.preventDefault(); show(c.i - 1); });
    box.querySelector(".carousel-next").addEventListener("click", e => { e.preventDefault(); show(c.i + 1); });
    box.addEventListener("mouseenter", () => {
      c.hover = true;
      if (!current()) clearTimeout(c.timer);
    });
    box.addEventListener("mouseleave", () => {
      c.hover = false;
      if (c.pending) { c.pending = false; setTimeout(advance, 1500); }
      else if (!current()) armTimer();
    });

    return { render };
  }

  const building = makeCarousel("building", () => SITE.building);
  const built = makeCarousel("projects", () => SITE.projects);

  // Which of SITE.stages a news date such as "Oct 2022" falls in: the
  // earliest stage that had not ended by then.
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function stageOf(date) {
    const m = /^(\w{3}) (\d{4})$/.exec(date || "");
    if (!m) return 0;
    const at = Number(m[2]) * 12 + MONTHS.indexOf(m[1]);
    const month = s => { const [y, mo] = s.split("-").map(Number); return y * 12 + mo - 1; };
    let found = 0;
    SITE.stages.forEach((st, i) => { if (!st.to || month(st.to) >= at) found = i; });
    return found;
  }

  function render(lang) {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t(SITE.name, lang);

    document.querySelectorAll("[data-text]").forEach(el => {
      el.innerHTML = t(SITE[el.dataset.text], lang);
    });

    const bio = document.getElementById("bio");
    bio.innerHTML = t(SITE.bio, lang).map(p => `<p>${withLogos(p)}</p>`).join("");
    hardenLinks(bio);

    document.getElementById("contact").innerHTML = contactHTML(lang);

    building.render(lang);
    built.render(lang);

    const news = document.getElementById("news");
    news.innerHTML = SITE.news.map(n => {
      const date = t(n.date, lang);
      return `
      <li${n.pinned ? ' class="pinned"' : ""} data-stage="${stageOf(n.date && n.date.en)}" data-year="${esc(((n.date && n.date.en) || "").slice(-4))}">
        <p class="news-date">${esc(date)}${n.pinned ? `<span class="pin-badge"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 3a1 1 0 0 1 .7 1.7L15.4 6l2.6 5.2 1.3-1.3a1 1 0 0 1 1.4 1.4l-3.5 3.5-2.8-.2-3.6 3.6.2 2.8-1.4 1.4-3.6-5.6L2.7 22.7a1 1 0 0 1-1.4-1.4l5.9-5.9-5.6-3.6L3 10.4l2.8.2 3.6-3.6-.2-2.8L12.7.7a1 1 0 0 1 1.4 1.4L12.8 3.4l5.2 2.6z"/></svg>${esc(t(SITE.pinned, lang))}</span>` : ""}</p>
        <div class="news-body">
        ${n.text ? `<p>${withLogos(t(n.text, lang))}${n.links && n.links.length ? ` <span class="links inline">${linksHTML(n.links, lang)}</span>` : ""}</p>` : ""}
        ${n.partners ? `<p class="partners-title">${esc(t(n.partnersTitle, lang))}</p><ul class="partners">${
          n.partners.map(p => p.wordmark
            ? `<li><img class="wordmark" src="${esc(p.logo)}" alt="${esc(p.name)}"></li>`
            : `<li><img src="${esc(p.logo)}" alt="" width="20" height="20">${esc(p.name)}</li>`).join("")
        }</ul>` : ""}
        ${n.images && n.images.length ? `<div class="news-images">${
          n.images.map(im => {
            if (typeof im === "string") return `<figure>${mediaHTML(im, "")}</figure>`;
            const cap = t(im.caption, lang);
            return `<figure>${mediaHTML(im.src, cap.replace(/\n/g, " "))}${cap ? `<figcaption>${esc(cap).replace(/\n/g, lang === "zh" ? "<br>" : " <br>")}</figcaption>` : ""}</figure>`;
          }).join("")
        }</div>` : ""}
        </div>
      </li>`;
    }).join("");
    hardenLinks(news);

    document.getElementById("papers").innerHTML = SITE.papers.map(p => {
      const first = (p.links || []).find(l => l.href);
      const title = first
        ? linkHTML(first.href, esc(p.title)).replace("<a ", '<a class="paper-title" ')
        : `<span class="paper-title">${esc(p.title)}</span>`;
      const items = (p.links || []).map(l => l.href
        ? linkHTML(l.href, esc(t(l.label, lang)))
        : `<span class="badge">${esc(t(l.label, lang))}</span>`);
      // An award sits right after the venue badge.
      if (p.note) items.splice(1, 0, `<span class="badge award">${esc(t(p.note, lang))}</span>`);
      const badges = items.length ? `<span class="links">${items.join("")}</span>` : "";
      return `
      <li>
        ${title}
        <span class="paper-authors">${endWithPeriod(p.authors)}</span>
        ${badges ? `<span class="paper-badges">${badges}</span>` : ""}
      </li>`;
    }).join("");

    document.querySelectorAll("[data-lang]").forEach(a => {
      a.classList.toggle("current", a.dataset.lang === lang);
    });
  }

  // The email button shows the address as a picture, so it is never page text.
  const contactEl = document.getElementById("contact");
  const closeMail = () => {
    const pop = document.getElementById("mail-pop");
    if (pop) pop.remove();
  };
  contactEl.addEventListener("click", e => {
    const a = e.target.closest("[data-mail]");
    if (!a) return;
    e.preventDefault();
    e.stopPropagation();
    if (document.getElementById("mail-pop")) { closeMail(); return; }
    const pop = document.createElement("span");
    pop.id = "mail-pop";
    pop.innerHTML = '<img src="images/email.png" width="186" height="22" alt="">';
    pop.style.left = a.offsetLeft + "px";
    pop.style.top = (a.offsetTop + a.offsetHeight + 10) + "px";
    contactEl.appendChild(pop);
  });
  document.addEventListener("click", e => {
    if (!e.target.closest("#mail-pop")) closeMail();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMail(); });

  document.querySelectorAll("[data-lang]").forEach(a => {
    a.addEventListener("click", e => {
      e.preventDefault();
      const lang = a.dataset.lang;
      localStorage.setItem("lang", lang);
      const url = new URL(location.href);
      if (lang === "en") url.searchParams.delete("lang"); else url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
      render(lang);
      queueCursor();
    });
  });

  // The news timeline: a tag left of the line points at it with an arrow,
  // follows the middle of the screen, and names where I was studying then.
  // Entries it has passed get a filled dot.
  const timeline = document.querySelector(".timeline");
  const cursor = timeline.querySelector(".era-cursor");
  const cursorText = cursor.querySelector("span");
  const cursorFace = cursor.querySelector("img");
  function avatarFor(year) {
    const years = Object.keys(SITE.avatars || {}).map(Number).sort((a, b) => a - b);
    if (!years.length) return "";
    const y = Number(year);
    const pick = years.filter(v => v <= y).pop() ?? years[0];
    return SITE.avatars[pick];
  }
  // Load every avatar up front so the swap is instant.
  Object.values(SITE.avatars || {}).forEach(src => { new Image().src = src; });
  let era = -1, queued = false;

  function placeCursor() {
    queued = false;
    const items = [...timeline.querySelectorAll("#news > li")];
    if (!items.length) return;
    // On a phone the line runs down each whole entry, date included, and the
    // tag sits right of it; on a wider screen it runs beside the text, the tag
    // on its left among the dates.
    const phone = matchMedia("(max-width: 600px)").matches;
    const lineOf = li => phone ? li : li.querySelector(".news-body");
    const box = timeline.getBoundingClientRect();
    const first = lineOf(items[0]).getBoundingClientRect();
    const last = lineOf(items[items.length - 1]).getBoundingClientRect();
    const xFor = w => phone ? first.left - box.left + 3 : first.left - box.left - 4 - w;
    // The arrow points at the line, between the first dot and the last.
    const DOT = 11, GAP = 6;
    const top = first.top - box.top + DOT;
    const bottom = Math.max(top, last.top - box.top + DOT);
    let y = Math.min(bottom, Math.max(top, innerHeight * 0.45 - box.top));

    const setLabel = () => {
      // The stage there: that of the last entry whose top the tag has reached.
      let now = 0, year = "";
      items.forEach(li => {
        if (li.getBoundingClientRect().top - box.top <= y) { now = Number(li.dataset.stage); year = li.dataset.year || year; }
      });
      if (!year && items.length) year = items[0].dataset.year;
      const src = avatarFor(year);
      if (src && cursorFace.getAttribute("src") !== src) cursorFace.src = src;
      const label = t(SITE.stages[now].label, document.documentElement.lang === "zh-CN" ? "zh" : "en");
      if (now !== era || cursorText.textContent !== label) {
        const turned = era !== -1 && now !== era;
        era = now;
        cursorText.textContent = label;
        if (turned && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          cursor.classList.remove("flip");
          void cursor.offsetWidth;
          cursor.classList.add("flip");
        }
      }
    };
    setLabel();

    // The tag never covers a date: when it would, it jumps to the nearer
    // side of that date, staying on the line.
    // arrow: how far down the tag its arrow sits, which is the point on the line.
    const arrowAt = () => cursor.querySelector("i").offsetTop;
    let h = cursor.offsetHeight, w = cursor.offsetWidth, k = arrowAt();
    let x = xFor(w);
    const lo = first.top - box.top + k, hi = last.bottom - box.top - (h - k);
    for (const li of items) {
      const r = li.querySelector(".news-date").getBoundingClientRect();
      if (r.right <= box.left + x || r.left >= box.left + x + w) continue;
      const dTop = r.top - box.top - GAP, dBottom = r.bottom - box.top + GAP;
      if (y + (h - k) <= dTop || y - k >= dBottom) continue;
      const above = dTop - (h - k), below = dBottom + k;
      const choices = [above, below].filter(c => c >= lo && c <= hi);
      if (!choices.length) continue;
      y = choices.reduce((a, b) => Math.abs(a - y) <= Math.abs(b - y) ? a : b);
    }
    setLabel();
    h = cursor.offsetHeight; w = cursor.offsetWidth; k = arrowAt();
    x = xFor(w);
    cursor.style.transform = `translate(${x}px, ${y - k}px)`;

    // Entries the tag has passed fill their dot.
    items.forEach(li => {
      const dot = lineOf(li).getBoundingClientRect().top - box.top + DOT;
      li.classList.toggle("passed", dot <= y);
    });
  }



  function queueCursor() {
    if (!queued) { queued = true; requestAnimationFrame(placeCursor); }
  }
  // The tag shows only while the page scrolls, and fades out once it stops.
  let idle = null;
  addEventListener("scroll", () => {
    queueCursor();
    timeline.classList.add("scrolling");
    clearTimeout(idle);
    idle = setTimeout(() => timeline.classList.remove("scrolling"), 800);
  }, { passive: true });
  addEventListener("resize", queueCursor);
  // Pictures change the height of the list as they load.
  if ("ResizeObserver" in window) new ResizeObserver(queueCursor).observe(timeline);

  render(pickLang());
  queueCursor();
})();
