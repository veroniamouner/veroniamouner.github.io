/* ===== Veronia Mouner — Portfolio (v7) ===== */

/* ---------- Content (edit here to add or change work) ---------- */
/* FEATURED = the designs in the horizontal "Selected Work" scroll (in this order). */
const FEATURED = ["social-03", "egystone-11", "egystone-02", "ads-4", "social-11", "egystone-09", "social-14", "ads-1", "egystone-03", "social-20"];
const ALL_WORK = [
  ...Array.from({ length: 21 }, (_, i) => ({ id: `social-${String(i + 1).padStart(2, "0")}`, cat: "social" })),
  ...Array.from({ length: 12 }, (_, i) => ({ id: `egystone-${String(i + 1).padStart(2, "0")}`, cat: "social", tag: "egystone" })),
  ...Array.from({ length: 6 }, (_, i) => ({ id: `ads-${i + 1}`, cat: "ads" })),
].map((w) => ({ ...w, tag: w.tag || w.cat, src: `assets/work/${w.id}.jpg`, featured: FEATURED.includes(w.id) }));
const WORK = [
  ...FEATURED.map((id) => ALL_WORK.find((w) => w.id === id)),
  ...ALL_WORK.filter((w) => !w.featured),
];

const CASES = [
  {
    name: "Chef Master",
    cat: { en: "Restaurant identity", ar: "هوية مطعم" },
    text: {
      en: "A friendly chef mascot logo for a restaurant brand, applied to signage, take-away bags, uniforms and the dining space.",
      ar: "شعار بشخصية شيف ودودة لعلامة مطعم، مطبّق على اللافتات وأكياس التيك أواي والزي الموحد ومساحة المطعم.",
    },
    colors: ["#c8102e", "#1a1a1a", "#ffffff", "#f2e6d0"],
    images: [
      ["chef-2", "w4 h3 wide"], ["chef-1", "w2 h3"],
      ["chef-3", "w2 h3"], ["chef-4", "w2 h3"], ["chef-5", "w2 h3"],
    ],
  },
  {
    name: "Coffee Time",
    cat: { en: "Café identity", ar: "هوية كافيه" },
    text: {
      en: "A hand-drawn cup mark with warm orange tones for a café — tested on cups, signage, carriers and merch.",
      ar: "شعار فنجان مرسوم بدرجات برتقالية دافئة لكافيه — مطبّق على الأكواب واللافتات والحوامل والمنتجات.",
    },
    colors: ["#e8952b", "#3b2a20", "#f4ece2"],
    images: [
      ["coffee-1", "w2 h3"], ["coffee-2", "w2 h3"], ["coffee-3", "w2 h3"],
      ["coffee-4", "w3 h2"], ["coffee-5", "w3 h2"], ["coffee-6", "w3 h2"], ["coffee-7", "w3 h2 wide"],
    ],
  },
  {
    name: "Oura",
    cat: { en: "Skincare brand · Packaging", ar: "علامة عناية بالبشرة · تغليف" },
    text: {
      en: "“Purely Botanical” — a calm, natural identity for a skincare line, with packaging, bags and product visuals.",
      ar: "\"Purely Botanical\" — هوية هادئة وطبيعية لخط عناية بالبشرة، مع التغليف والشنط وصور المنتجات.",
    },
    colors: ["#9fb39a", "#e9ece4", "#5c6b58", "#ffffff"],
    images: [
      ["oura-1", "w3 h3"], ["oura-2", "w3 h3"], ["oura-3", "w3 h3"], ["oura-4", "w3 h3"],
      ["oura-5", "w2 h3"], ["oura-6", "w2 h3"], ["oura-7", "w2 h3 wide"], ["oura-8", "w6 h2 wide"],
    ],
  },
];

/* To show a screenshot instead of the live preview, save it as assets/web/<slug>.jpg
   (a tall full-page screenshot looks best — it scrolls on hover). */
const SITES = [
  {
    slug: "catalog-now",
    name: "Catalog Now",
    url: "https://catalog-now.com",
    brand: "#588157",
    logo: "https://catalog-now.com/wp-content/uploads/2026/10/Untitled-1-02.png",
    cat: { en: "New brand · Full website", ar: "علامة جديدة · موقع كامل" },
    text: {
      en: "A live stock catalogue for a newly launched brand — designed from the first concept to the final layout.",
      ar: "كتالوج مخزون مباشر لعلامة جديدة — صممته من أول فكرة لحد الشكل النهائي.",
    },
    points: {
      en: ["Bilingual site — English & Arabic", "Custom store page with category tabs: Corian, Compact, sinks, accessories, lockers, tables", "Custom header and components in HTML, CSS & JS"],
      ar: ["موقع بلغتين — إنجليزي وعربي", "صفحة متجر مخصصة بتابات للأقسام: كوريان، كومباكت، أحواض، إكسسوارات، لوكرز، ترابيزات", "هيدر ومكونات مخصصة بـ HTML وCSS وJS"],
    },
    stack: ["WordPress", "Elementor", "HTML", "CSS", "JavaScript"],
  },
  {
    slug: "onyxdecore",
    name: "Onyx Decore",
    url: "https://onyxdecore.com",
    brand: "#2b4a8b",
    cat: { en: "Brand website", ar: "موقع علامة تجارية" },
    text: {
      en: "A clean, premium website for an architectural surfaces brand working with Corian and Compact HPL.",
      ar: "موقع راقي وبسيط لعلامة أسطح معمارية متخصصة في الكوريان والكومباكت.",
    },
    points: {
      en: ["Minimal white layout with navy accents", "Custom HTML/CSS sections inside Elementor", "Responsive on mobile and desktop"],
      ar: ["تصميم أبيض بسيط بلمسات كحلي", "أقسام مخصصة بـ HTML/CSS جوه إليمنتور", "متجاوب مع الموبايل والكمبيوتر"],
    },
    stack: ["WordPress", "Elementor", "HTML", "CSS"],
  },
  {
    slug: "egystone",
    name: "Egy Stone",
    url: "https://egystone.com",
    brand: "#8ba04f",
    badge: { en: "Built from scratch", ar: "مبني من الصفر" },
    cat: { en: "Corporate website · Built from scratch", ar: "موقع شركة · بنيته من الصفر" },
    text: {
      en: "I built the Egy Stone website from the ground up — not just edits. I replaced the old page-builder site with a lighter, hand-coded one: every page designed and written by me, while keeping the brand's identity and its online shop.",
      ar: "بنيت موقع إيجي ستون من أوله — مش مجرد تعديلات. استبدلت الموقع القديم المعمول بالبيلدر بموقع أخف مكتوب بالكود بإيدي: كل صفحة صممتها وكتبتها بنفسي، مع الحفاظ على هوية البراند والمتجر الإلكتروني.",
    },
    points: {
      en: ["Full rebuild from scratch in hand-written HTML, CSS & JavaScript", "Bilingual — English & Arabic, with the WooCommerce shop", "Stock availability and color-swatch pages, faster and lighter on mobile"],
      ar: ["إعادة بناء كاملة من الصفر بكود HTML وCSS وJavaScript مكتوب بإيدي", "موقع بلغتين — إنجليزي وعربي، مع متجر ووكومرس", "صفحات المخزون المتاح وعينات الألوان، وأسرع وأخف على الموبايل"],
    },
    stack: ["WordPress", "HTML", "CSS", "JavaScript", "WooCommerce"],
  },
];

/* ---------- Translations ---------- */
const AR = {
  "nav.work": "أعمالي", "nav.branding": "الهويات", "nav.web": "المواقع", "nav.about": "عني", "nav.contact": "تواصل",
  "hero.status": "متاحة للعمل الحر والدوام الكامل",
  "hero.l1": "خلّي تصميمك", "hero.l2": "يتكلم.",
  "hero.name": "فيرونيا منير",
  "hero.role": "مصممة جرافيك · سوشيال ميديا · تصميم مواقع",
  "hero.lead": "بصمم تصميمات بتشتغل فعلًا — من بوستات السوشيال ميديا، للهويات البصرية، لمواقع ببنيها من الصفر.",
  "hero.cta1": "شوف أعمالي", "hero.cta2": "تحميل السي في", "hero.cta3": "تواصل معي",
  "work.more": "تصفح كل الأعمال", "work.less": "إخفاء الأرشيف",
  "stats.years": "سنين خبرة", "stats.designs": "تصميم نفّذته", "stats.brands": "هويات بصرية", "stats.sites": "مواقع بنيتها وبديرها",
  "work.title": "أعمال مختارة", "work.sub": "كمّل نزول — الشغل بيتحرك معاك. اضغط على أي تصميم عشان تشوفه بحجم كامل.",
  "work.end": "لسه في أكتر…", "work.endBtn": "تصفح كل الأعمال ↓",
  "f.all": "الكل", "f.social": "سوشيال ميديا", "f.ads": "إعلانات خارجية",
  "cases.title": "هويات بصرية", "cases.sub": "تصميم الشعار وإزاي العلامة بتعيش على التغليف والمنتجات والأماكن.",
  "web.title": "المواقع", "web.sub": "مواقع صممتها وبنيتها — من إعادة بناء كاملة بالكود، لمواقع ووردبريس وإليمنتور مع HTML وCSS وJavaScript. عدّي بالماوس على أي موقع عشان يتحرك.",
  "about.title": "عني وخبراتي",
  "about.p1": "مصممة جرافيك بخبرة سنتين في التصميم الرقمي، الهوية البصرية، السوشيال ميديا، فيديوهات الذكاء الاصطناعي وتصميم المواقع.",
  "about.p2": "حاليًا بدير الهوية البصرية لعلامتين في مجالين مختلفين — من محتوى السوشيال اليومي والمواد التسويقية لحد بناء مواقعهم.",
  "about.tools": "الأدوات والمهارات",
  "sk.1": "هوية بصرية", "sk.2": "تصميم سوشيال ميديا", "sk.4": "تصميم مواقع متجاوبة", "sk.5": "مواد تسويقية",
  "exp.1.when": "2025 — حتى الآن",
  "exp.1.title": "مصممة جرافيك · Egy Stone & Porta",
  "exp.1.a": "مسؤولة عن التواصل البصري لعلامتين في مجالين مختلفين.",
  "exp.1.b": "تصميم محتوى السوشيال ميديا لفيسبوك وإنستجرام وغيرهم.",
  "exp.1.c": "تصميم المواد التسويقية وعروض المنتجات ومواد الشركة.",
  "exp.1.d": "بنيت موقع إيجي ستون من الصفر بالكود، وصممت وبدير مواقع الشركة على ووردبريس وإليمنتور.",
  "exp.2.when": "2024 — 2025",
  "exp.2.title": "مصممة جرافيك ومتخصصة ما قبل الطباعة · Kastour Print",
  "exp.2.a": "تصميم مطبوعات تجارية وللشركات: كروت شخصية، نوت بوك، كتب وبانرات.",
  "exp.2.b": "تصميم لوجوهات وهويات بصرية لشركات صغيرة ومتوسطة.",
  "exp.2.c": "تجهيز الملفات للطباعة مع خبرة عملية في الألوان ومتطلبات الإنتاج.",
  "edu.title": "بكالوريوس اقتصاد وتجارة دولية · ECU",
  "edu.a": "الجامعة المصرية الصينية — تخصص تسويق.",
  "contact.title": "يلا نشتغل سوا", "contact.sub": "عندك براند أو حملة أو موقع في دماغك؟ ابعتلي رسالة.",
  "contact.cv": "السي في (PDF) ↓",
  "footer.loc": "القاهرة، مصر", "footer.top": "لأعلى ↑",
  "tag.social": "سوشيال ميديا", "tag.egystone": "سوشيال ميديا · إيجي ستون", "tag.ads": "إعلان خارجي · بورتا",
  "nav.videos": "الفيديوهات", "videos.title": "فيديوهات بالذكاء الاصطناعي", "videos.sub": "فيديوهات إعلانية لإيجي ستون، عملتها بأدوات الذكاء الاصطناعي — من الفكرة والمشاهد لحد المونتاج النهائي.",
  "sk.6": "فيديوهات بالذكاء الاصطناعي",
  "visit": "زيارة الموقع ↗",
};
const EN_TAGS = {
  "tag.egystone": "Social Media · Egy Stone", "work.more": "Browse all work", "work.less": "Hide the archive",
  "tag.social": "Social Media", "tag.ads": "Outdoor ad · Porta", "visit": "Visit live site ↗",
  "work.end": "There's more…", "work.endBtn": "Browse all work ↓",
};

let lang = "en";
const saved = (() => { try { return localStorage.getItem("lang"); } catch { return null; } })();
const EN = {}; // filled from the HTML on first load
const t = (key) => (lang === "ar" ? AR[key] : undefined) ?? EN[key] ?? EN_TAGS[key] ?? key;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("langBtn").textContent = lang === "ar" ? "English" : "عربي";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (!(k in EN)) EN[k] = el.textContent;
    el.textContent = lang === "ar" ? (AR[k] ?? EN[k]) : EN[k];
  });
  renderTrack();
  renderCases();
  renderSites();
  renderVideos();
  document.querySelectorAll(".item .tag").forEach((el) => (el.textContent = t(el.dataset.k)));
  moreBtn.textContent = t(archiveOpen ? "work.less" : "work.more");
  observeReveals();
  requestAnimationFrame(measureHS);
}

/* ---------- Moving showreel ---------- */
function renderReel() {
  const pick = (arr) => arr.map((w) => `<div class="reel-item" data-src="${w.src}"><img src="${w.src}" alt="" loading="lazy"></div>`).join("");
  const half = Math.ceil(WORK.length / 2);
  const a = WORK.slice(0, half), b = WORK.slice(half);
  /* each row is duplicated so the loop is seamless */
  document.getElementById("reelA").innerHTML = pick(a) + pick(a);
  document.getElementById("reelB").innerHTML = pick(b) + pick(b);
  document.querySelectorAll(".reel-item").forEach((el) => el.addEventListener("click", () => {
    const list = WORK.map((w) => ({ src: w.src, cap: t("tag." + w.tag) }));
    openLightbox(list, Math.max(0, WORK.findIndex((w) => w.src === el.dataset.src)));
  }));
}

/* ---------- Selected work: horizontal scroll ---------- */
const hs = document.getElementById("work");
const hsTrack = document.getElementById("hsTrack");
const hsBar = document.getElementById("hsBar");
const featured = WORK.filter((w) => w.featured);
let hsDist = 0;
const isDesktopHS = () => innerWidth > 900 && !reduceMotion;

function renderTrack() {
  hsTrack.innerHTML = featured.map((w, i) => `
    <figure class="hs-card" data-i="${i}">
      <span class="num">${String(i + 1).padStart(2, "0")}</span>
      <div class="frame"><img src="${w.src}" alt="${w.cat === "ads" ? "Outdoor advertising design" : "Social media design"}" loading="lazy"></div>
      <figcaption class="label"><em>${t("tag." + w.tag)}</em><i>↗</i></figcaption>
    </figure>`).join("") + `
    <div class="hs-end"><strong>${t("work.end")}</strong><button class="btn ghost" id="hsMore">${t("work.endBtn")}</button></div>`;
  hsTrack.querySelectorAll(".hs-card").forEach((c) => c.addEventListener("click", () =>
    openLightbox(featured.map((w) => ({ src: w.src, cap: t("tag." + w.tag) })), +c.dataset.i)));
  document.getElementById("hsMore").addEventListener("click", () => { if (!archiveOpen) toggleArchive(); document.getElementById("archive").scrollIntoView({ behavior: "smooth" }); });
}

function measureHS() {
  if (!isDesktopHS()) { hs.style.height = ""; hsDist = 0; hsTrack.style.transform = ""; return; }
  hsDist = Math.max(0, hsTrack.scrollWidth - innerWidth);
  hs.style.height = `${innerHeight + hsDist}px`;
}

function updateHS() {
  const cards = hsTrack.querySelectorAll(".hs-card");
  let p = 0;
  if (isDesktopHS()) {
    const top = hs.getBoundingClientRect().top;
    p = Math.min(1, Math.max(0, -top / (hsDist || 1)));
    hsTrack.style.transform = `translate3d(${-p * hsDist}px,0,0)`;
  } else {
    const vp = hsTrack.parentElement;
    p = vp.scrollLeft / Math.max(1, vp.scrollWidth - vp.clientWidth);
  }
  hsBar.style.transform = `scaleX(${p})`;
  /* depth: cards near the centre come forward, the rest tilt away */
  const mid = innerWidth / 2;
  cards.forEach((c) => {
    const r = c.getBoundingClientRect();
    const d = Math.max(-1, Math.min(1, (r.left + r.width / 2 - mid) / mid));
    const s = 1 - Math.abs(d) * 0.12;
    c.style.transform = reduceMotion ? "" : `perspective(1200px) rotateY(${d * -14}deg) scale(${s}) translateY(${Math.abs(d) * 24}px)`;
    c.style.opacity = 1 - Math.abs(d) * 0.35;
  });
}

/* phones: the carousel moves on its own until the visitor touches it */
let autoTimer = null;
function startAuto() {
  const vp = hsTrack.parentElement;
  vp.addEventListener("scroll", () => requestAnimationFrame(updateHS), { passive: true });
  const stop = () => { clearInterval(autoTimer); autoTimer = null; };
  vp.addEventListener("touchstart", stop, { passive: true });
  vp.addEventListener("pointerdown", stop);
  autoTimer = setInterval(() => {
    if (isDesktopHS() || reduceMotion) return;
    const r = vp.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const card = hsTrack.querySelector(".hs-card");
    const stepW = card ? card.offsetWidth + 22 : 300;
    const atEnd = vp.scrollLeft + vp.clientWidth >= vp.scrollWidth - 10;
    vp.scrollTo({ left: atEnd ? 0 : vp.scrollLeft + stepW, behavior: "smooth" });
  }, 2800);
}

/* ---------- Full archive grid ---------- */
const grid = document.getElementById("grid");
const moreBtn = document.getElementById("moreBtn");
const archiveBody = document.getElementById("archiveBody");
let lbList = []; let lbIndex = 0;
let filter = "all";
let archiveOpen = false;

function renderGrid() {
  grid.innerHTML = WORK.map((w, i) => `
    <figure class="item" data-cat="${w.cat}" data-i="${i}">
      <img src="${w.src}" alt="${w.cat === "ads" ? "Outdoor advertising design" : "Social media design"}" loading="lazy" width="900" height="880">
      <span class="tag" data-k="tag.${w.tag}">${t("tag." + w.tag)}</span>
    </figure>`).join("");
  grid.querySelectorAll(".item").forEach((el) => el.addEventListener("click", () => {
    const visible = [...grid.querySelectorAll(".item:not(.hide)")];
    openLightbox(visible.map((v) => ({ src: v.querySelector("img").src, cap: v.querySelector(".tag").textContent })), visible.indexOf(el));
  }));
  applyGridView();
}
function applyGridView() {
  grid.querySelectorAll(".item").forEach((it) => it.classList.toggle("hide", !(filter === "all" || it.dataset.cat === filter)));
  observeReveals();
}
function toggleArchive() {
  archiveOpen = !archiveOpen;
  archiveBody.hidden = !archiveOpen;
  moreBtn.textContent = t(archiveOpen ? "work.less" : "work.more");
  if (archiveOpen) observeReveals();
}
moreBtn.addEventListener("click", toggleArchive);
document.querySelectorAll(".chip").forEach((chip) => chip.addEventListener("click", () => {
  document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
  filter = chip.dataset.filter;
  applyGridView();
}));

/* ---------- AI videos ---------- */
const VIDEOS = [
  { n: 4, en: "A warranty that lasts a lifetime", ar: "ضمان يعيش معاك العمر كله", d: "2:11" },
  { n: 6, en: "Why choose Compact over any other material?", ar: "ليه تختار الكومباكت عن أي خامة تانية؟", d: "1:02" },
  { n: 5, en: "Compact HPL", ar: "كومباكت", d: "1:02" },
  { n: 7, en: "Water-resistant", ar: "مقاوم للمياه", d: "0:50" },
  { n: 3, en: "Some materials keep the stain, whatever you clean them with", ar: "في خامات… البقعة بتفضل فيها حتى لو استخدمتي منظفات كتير", d: "0:41" },
  { n: 2, en: "Stylish… but will it last?", ar: "شيك.. بس تفتكروا بيستحمل؟", d: "0:29" },
  { n: 1, en: "Time goes by", ar: "العمر بيعدي", d: "0:22" },
];
function renderVideos() {
  const box = document.getElementById("videoGrid");
  if (!box) return;
  box.innerHTML = VIDEOS.map((v, i) => `
    <article class="vcard reveal${i === 0 ? " big" : ""}">
      <div class="vframe">
        <video controls preload="none" playsinline poster="assets/videos/egystone-video-${v.n}.jpg">
          <source src="assets/videos/egystone-video-${v.n}.mp4" type="video/mp4">
        </video>
        <span class="vtime">${v.d}</span>
      </div>
      <h3>${v[lang]}</h3>
      <p class="vbrand">${lang === "ar" ? "إيجي ستون" : "Egy Stone"} · AI</p>
    </article>`).join("");
  box.querySelectorAll("video").forEach((vid) => vid.addEventListener("play", () => {
    box.querySelectorAll("video").forEach((o) => { if (o !== vid) o.pause(); });
  }));
}

/* ---------- Brand cases ---------- */
function renderCases() {
  const box = document.getElementById("cases");
  box.innerHTML = CASES.map((c, ci) => `
    <article class="case reveal">
      <div class="case-info">
        <h3>${c.name}</h3>
        <p class="cat">${c.cat[lang]}</p>
        <p>${c.text[lang]}</p>
        <div class="swatches">${c.colors.map((col) => `<i style="background:${col}" title="${col}"></i>`).join("")}</div>
      </div>
      <div class="case-gallery">
        ${c.images.map(([img, cls], ii) => `<div class="g ${cls}" data-c="${ci}" data-i="${ii}" style="transition-delay:${ii * 70}ms"><img src="assets/work/${img}.jpg" alt="${c.name} — brand application" loading="lazy"></div>`).join("")}
      </div>
    </article>`).join("");
  box.querySelectorAll(".g").forEach((g) => g.addEventListener("click", () => {
    const c = CASES[g.dataset.c];
    openLightbox(c.images.map(([img]) => ({ src: `assets/work/${img}.jpg`, cap: c.name })), +g.dataset.i);
  }));
}

/* ---------- Websites ---------- */
function renderSites() {
  const box = document.getElementById("webList");
  box.innerHTML = SITES.map((s) => `
    <article class="web-card reveal" style="--brand:${s.brand}">
      ${s.badge ? `<span class="badge">${s.badge[lang]}</span>` : ""}
      <div class="browser">
        <div class="browser-bar"><i></i><i></i><i></i><span class="url">${s.url.replace("https://", "")}</span></div>
        <a class="screen" href="${s.url}" target="_blank" rel="noopener" data-slug="${s.slug}" data-url="${s.url}" aria-label="${s.name}">
          <div class="ph">${s.logo ? `<img class="ph-logo" src="${s.logo}" alt="${s.name} logo" onerror="this.remove()">` : ""}<span>${s.name}</span></div>
        </a>
      </div>
      <div class="web-info">
        <span class="cat">${s.cat[lang]}</span>
        <h3>${s.name}</h3>
        <p>${s.text[lang]}</p>
        <ul>${s.points[lang].map((p) => `<li>${p}</li>`).join("")}</ul>
        <div class="stack">${s.stack.map((x) => `<span>${x}</span>`).join("")}</div>
        <a class="visit" href="${s.url}" target="_blank" rel="noopener">${t("visit")}</a>
      </div>
    </article>`).join("");
  box.querySelectorAll(".screen").forEach(loadScreen);
}

/* Screenshot if present, otherwise a live (scaled) preview; both scroll down on hover */
function loadScreen(screen) {
  const img = new Image();
  img.alt = screen.getAttribute("aria-label") + " website";
  img.onload = () => {
    screen.querySelector(".ph")?.remove(); screen.prepend(img);
    const card = screen.closest(".web-card");
    card.addEventListener("mouseenter", () => { img.style.transform = `translateY(${-(img.offsetHeight - screen.clientHeight)}px)`; });
    card.addEventListener("mouseleave", () => { img.style.transform = ""; });
  };
  img.onerror = () => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const f = document.createElement("iframe");
      f.src = screen.dataset.url; f.loading = "lazy"; f.tabIndex = -1;
      f.title = screen.getAttribute("aria-label") + " preview";
      f.setAttribute("aria-hidden", "true");
      screen.appendChild(f);
      scaleFrame(screen);
      const card = screen.closest(".web-card");
      card.addEventListener("mouseenter", () => scaleFrame(screen, true));
      card.addEventListener("mouseleave", () => scaleFrame(screen, false));
    }, { rootMargin: "300px" });
    io.observe(screen);
  };
  img.src = `assets/web/${screen.dataset.slug}.jpg`;
}
function scaleFrame(screen, down = false) {
  const f = screen.querySelector("iframe");
  if (!f) return;
  const s = screen.clientWidth / 1440;
  const maxY = 2700 - screen.clientHeight / s;
  f.style.transform = `scale(${s}) translateY(${down ? -maxY : 0}px)`;
}

/* ---------- Lightbox ---------- */
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCap = document.getElementById("lbCap");
function openLightbox(list, i) { lbList = list; lbIndex = i; showLb(); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; }
function showLb() { const x = lbList[lbIndex]; lbImg.src = x.src; lbCap.textContent = `${x.cap} · ${lbIndex + 1} / ${lbList.length}`; }
function closeLb() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
function step(d) { lbIndex = (lbIndex + d + lbList.length) % lbList.length; showLb(); }
document.getElementById("lbClose").onclick = closeLb;
document.getElementById("lbPrev").onclick = (e) => { e.stopPropagation(); step(-1); };
document.getElementById("lbNext").onclick = (e) => { e.stopPropagation(); step(1); };
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", (e) => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});
let touchX = 0;
lb.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - touchX; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); });

/* ---------- Reveal on scroll + count-up ---------- */
const revealIO = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); }
}), { threshold: 0.12 });
function observeReveals() { document.querySelectorAll(".reveal:not(.in), .item:not(.in)").forEach((el) => revealIO.observe(el)); }

const countIO = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  countIO.unobserve(e.target);
  const el = e.target, to = +el.dataset.to, t0 = performance.now(), dur = 1600;
  const tick = (now) => {
    const k = Math.min(1, (now - t0) / dur);
    el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(tick);
  };
  reduceMotion ? (el.textContent = to) : requestAnimationFrame(tick);
}), { threshold: 0.6 });
document.querySelectorAll(".count").forEach((el) => countIO.observe(el));

/* glowing border follows the mouse on the achievement cards */
document.querySelectorAll(".ach").forEach((card) => card.addEventListener("pointermove", (e) => {
  const r = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${e.clientX - r.left}px`);
  card.style.setProperty("--my", `${e.clientY - r.top}px`);
}));

/* ---------- Hero: avatar + floating cards follow the mouse ---------- */
const avatarWrap = document.getElementById("avatarWrap");
const floaters = document.querySelectorAll(".fl");
const glow = document.getElementById("cursorGlow");
let mx = 0, my = 0, cx = 0, cy = 0;
addEventListener("pointermove", (e) => {
  mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5;
  if (glow) glow.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
}, { passive: true });
function heroLoop() {
  cx += (mx - cx) * 0.06; cy += (my - cy) * 0.06;
  if (!reduceMotion && scrollY < innerHeight * 1.2) {
    avatarWrap.style.transform = `translate3d(${cx * 24}px,${cy * 16}px,0) rotate(${cx * 6}deg)`;
    floaters.forEach((f) => {
      const d = +f.dataset.depth;
      f.style.translate = `${cx * d * 2}px ${cy * d * 2 - scrollY * Math.abs(d) * 0.02}px`;
    });
  }
  requestAnimationFrame(heroLoop);
}

/* magnetic buttons */
document.querySelectorAll(".magnetic").forEach((b) => {
  b.addEventListener("pointermove", (e) => {
    const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
  });
  b.addEventListener("pointerleave", () => (b.style.transform = ""));
});

/* ---------- Scroll: progress bar, nav, showreel speed, active link ---------- */
const nav = document.querySelector(".nav");
const progress = document.getElementById("progress");
const reelRows = document.querySelectorAll(".reel-row");
const navLinks = [...document.querySelectorAll(".nav-links a")];
const spySections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
let lastY = scrollY, skew = 0;

function onScroll() {
  const y = scrollY;
  nav.classList.toggle("scrolled", y > 10);
  progress.style.transform = `scaleX(${y / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
  /* the strips lean with scroll speed */
  const v = y - lastY; lastY = y;
  skew += (Math.max(-12, Math.min(12, v * 0.25)) - skew) * 0.3;
  document.querySelectorAll(".reel-item").forEach((i) => i.style.setProperty("--skew", `${-skew}deg`));
  updateHS();
  let current = null;
  spySections.forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s; });
  navLinks.forEach((a) => a.classList.toggle("active", current && a.getAttribute("href") === "#" + current.id));
}
let ticking = false;
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); } }, { passive: true });
/* let the skew relax when scrolling stops */
setInterval(() => { if (Math.abs(skew) > 0.05) { skew *= 0.7; document.querySelectorAll(".reel-item").forEach((i) => i.style.setProperty("--skew", `${-skew}deg`)); } }, 60);
addEventListener("resize", () => { measureHS(); updateHS(); document.querySelectorAll(".screen").forEach((s) => scaleFrame(s)); });

document.getElementById("burger").onclick = () => nav.classList.toggle("open");
navLinks.forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("langBtn").onclick = () => {
  lang = lang === "en" ? "ar" : "en";
  try { localStorage.setItem("lang", lang); } catch {}
  applyLang();
};
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Init ---------- */
renderReel();
renderGrid();
if (saved === "ar") lang = "ar";
applyLang();
startAuto();
addEventListener("load", () => { measureHS(); updateHS(); });
measureHS(); updateHS();
heroLoop();
