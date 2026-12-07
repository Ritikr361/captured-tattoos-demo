// Captured Tattoos — demo site
const WA = "919691374003";
const LABEL = {script:"Names & Script",spiritual:"Spiritual",mandala:"Mandala & Bands",floral:"Floral & Butterfly",realism:"Realism",coverup:"Cover-up",sketch:"Sketch"};

// studio film: dikhte hi bina awaaz chale, button se awaaz ke saath shuru se
const film = document.getElementById("filmVid"), sound = document.getElementById("sound");
new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) film.play().catch(() => {}); else film.pause();
}), {threshold: 0.4}).observe(film);
sound.addEventListener("click", () => {
  film.muted = false; film.loop = false; film.currentTime = 0; film.controls = true;
  film.play(); sound.hidden = true;
});

// WhatsApp links
document.querySelectorAll("[data-wa]").forEach(a => {
  a.href = `https://wa.me/${WA}?text=${encodeURIComponent(a.dataset.wa)}`;
  a.target = "_blank"; a.rel = "noopener";
});

// nav background on scroll
const nav = document.getElementById("nav");
addEventListener("scroll", () => nav.classList.toggle("solid", scrollY > 40), {passive:true});

// gallery
const grid = document.getElementById("grid");
const items = window.WORK || [];
grid.innerHTML = items.map((w, i) => `
  <figure class="card" data-c="${w.c}" data-i="${i}">
    <img src="${w.img}?v=5" alt="${w.title} tattoo by Captured Tattoos, Jhabua" loading="lazy">
    ${w.t === "reel" ? '<span class="play" aria-hidden="true"></span>' : ""}
    <figcaption class="meta"><span>${w.title}</span><small>${LABEL[w.c]}</small></figcaption>
  </figure>`).join("");

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), {rootMargin:"0px 0px -40px"});
grid.querySelectorAll(".card").forEach(c => io.observe(c));

document.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => {
  document.querySelector(".filters .on").classList.remove("on");
  b.classList.add("on");
  const f = b.dataset.f;
  grid.querySelectorAll(".card").forEach(c => {
    const show = f === "all" || c.dataset.c === f;
    c.classList.toggle("hide", !show);
    if (show) c.classList.add("in");
  });
}));

// lightbox
const lb = document.getElementById("lb"), media = lb.querySelector(".lb-media"), cap = lb.querySelector("figcaption");
let cur = 0;
const visible = () => [...grid.querySelectorAll(".card:not(.hide)")].map(c => +c.dataset.i);
function show(i) {
  cur = i; const w = items[i];
  media.innerHTML = w.vid
    ? `<video src="${w.vid}" poster="${w.img}" controls autoplay playsinline></video>`
    : `<img src="${w.img}" alt="${w.title}">`;
  cap.innerHTML = `${w.title} · <span style="color:#999">${LABEL[w.c]}</span>` +
    (w.ig ? `<a href="${w.ig}" target="_blank" rel="noopener">View on Instagram ↗</a>` : "");
  lb.hidden = false; document.body.style.overflow = "hidden";
}
function close() { lb.hidden = true; media.innerHTML = ""; document.body.style.overflow = ""; }
function step(d) { const v = visible(); show(v[(v.indexOf(cur) + d + v.length) % v.length]); }
grid.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) show(+c.dataset.i); });
lb.querySelector(".lb-x").onclick = close;
lb.querySelector(".prev").onclick = () => step(-1);
lb.querySelector(".next").onclick = () => step(1);
lb.addEventListener("click", e => { if (e.target === lb) close(); });
addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") close();
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});
