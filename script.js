/* ===== CONFIG: edit these values ===== */
const CONFIG = {
  // Paste your real Facebook profile link here (example: "https://www.facebook.com/your.profile")
  facebookUrl: "https://www.facebook.com/share/1DRaxH7VYp/?mibextid=wwXIfr",
  // WhatsApp numbers in international format, digits only (no +, spaces or dashes)
  whatsapp: ["254181209092", "250793180456"],
  message: "Hello AJOU KIEU, I saw your portfolio and would like to discuss a website project.",
  // Optional looping video for the laptop screen, e.g. "assets/coding.mp4". Leave "" to use the animated code only.
  heroVideo: "",
  // Optional demo video opened by "Watch Demo", e.g. "assets/demo.mp4"
  demoVideo: ""
};

const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];

/* Toast message */
function toast(t) {
  const el = $("#toast"); el.textContent = t; el.classList.add("show");
  clearTimeout(toast.id); toast.id = setTimeout(() => el.classList.remove("show"), 3200);
}

/* Mobile menu */
const burger = $("#burger"), menu = $("#menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
$$("#menu a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

/* WhatsApp links: https://wa.me/NUMBER?text=MESSAGE */
const waUrl = n => "https://wa.me/" + n.replace(/\D/g, "") + "?text=" + encodeURIComponent(CONFIG.message);
$$(".wa-link").forEach(a => { a.href = waUrl(CONFIG.whatsapp[+a.dataset.n || 0]); a.target = "_blank"; a.rel = "noopener"; });

/* Facebook links: placeholder until CONFIG.facebookUrl is filled */
$$(".fb-link").forEach(a => {
  if (CONFIG.facebookUrl) { a.href = CONFIG.facebookUrl; a.target = "_blank"; a.rel = "noopener"; }
  else a.addEventListener("click", e => { e.preventDefault(); toast("Add your Facebook link in script.js (CONFIG.facebookUrl)"); });
});

/* Project "View Project" placeholders */
$$("[data-note]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); toast(a.dataset.note + " in index.html"); }));

/* Scroll reveal with Intersection Observer */
const io = new IntersectionObserver((entries, o) => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in-view"); o.unobserve(e.target); }
}), { threshold: .15 });
$$(".reveal").forEach(el => io.observe(el));

/* Animated code on the laptop */
const sample = `<span> // AJOU KIEU
const developer = {
  name: "AJOU KIEU",
  role: "Web Developer",
  skills: ["HTML","CSS","JavaScript"],
  location: "Kigali, Rwanda"
};

function buildWebsite(idea) {
  return idea.design().code().launch();
}

buildWebsite("your next big project");`.replace("<span>", "");
const codeEl = $("#code"); let ci = 0;
(function type() {
  codeEl.textContent = sample.slice(0, ci);
  ci = ci > sample.length + 40 ? 0 : ci + 1;
  setTimeout(type, ci > sample.length ? 60 : 45);
})();

/* Optional videos */
const vid = $("#bgVideo");
if (CONFIG.heroVideo) { vid.src = CONFIG.heroVideo; vid.play().catch(() => {}); }
$("#demoBtn").addEventListener("click", () => {
  if (CONFIG.demoVideo) window.open(CONFIG.demoVideo, "_blank");
  else toast("Add your demo video path in script.js (CONFIG.demoVideo)");
});

/* Portfolio animated previews */
$$(".pbtn").forEach(b => b.addEventListener("click", () => {
  const p = b.closest(".proj"), on = p.classList.toggle("playing");
  b.textContent = on ? "❚❚" : "▶";
}));

/* Skill bars animate when the About text enters view */
const sk = $(".skills");
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { sk.parentElement.classList.add("in-view"); o.disconnect(); } }, { threshold: .3 }).observe(sk);

/* Subtle parallax */
const px = $$("[data-parallax]");
addEventListener("scroll", () => px.forEach(el => el.style.translate = "0 " + (scrollY * -el.dataset.parallax) + "px"), { passive: true });

/* Testimonial slider */
const track = $("#track"), slides = $$(".slide"), dots = $("#dots"); let si = 0, timer;
slides.forEach((_, i) => dots.appendChild(document.createElement("i")));
function show(i) {
  si = (i + slides.length) % slides.length;
  track.style.transform = `translateX(-${si * 100}%)`;
  $$("i", dots).forEach((d, k) => d.classList.toggle("on", k === si));
}
const auto = () => { clearInterval(timer); timer = setInterval(() => show(si + 1), 5500); };
$("#prev").onclick = () => { show(si - 1); auto(); };
$("#next").onclick = () => { show(si + 1); auto(); };
show(0); auto();

/* Contact form: opens WhatsApp with the visitor's message */
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, n = f.name.value.trim(), m = f.email.value.trim(), t = f.msg.value.trim(), s = $("#status");
  if (!n || !/^\S+@\S+\.\S+$/.test(m) || !t) { s.textContent = "Please fill in your name, a valid email and a message."; return; }
  s.textContent = "Opening WhatsApp to send your message…";
  const text = `Hello AJOU KIEU, I'm ${n} (${m}). ${t}`;
  window.open("https://wa.me/" + CONFIG.whatsapp[0] + "?text=" + encodeURIComponent(text), "_blank");
  f.reset();
});

/* Floating glowing particles */
const cv = $("#fx"), cx = cv.getContext("2d"); let W, H, pts = [];
function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
size(); addEventListener("resize", size);
for (let i = 0; i < 55; i++) pts.push({ x: Math.random() * 2000, y: Math.random() * 1200, r: Math.random() * 2.2 + .6, v: Math.random() * .4 + .1 });
(function draw() {
  cx.clearRect(0, 0, W, H);
  pts.forEach(p => {
    p.y -= p.v; if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
    cx.beginPath(); cx.arc(p.x % W, p.y, p.r, 0, 7);
    cx.fillStyle = "rgba(192,110,255,.7)"; cx.shadowColor = "#a855f7"; cx.shadowBlur = 12; cx.fill();
  });
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(draw);
})();

$("#yr").textContent = new Date().getFullYear();
