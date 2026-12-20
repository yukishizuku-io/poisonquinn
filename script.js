// ---------- Theme (dark / light) ----------
var root = document.documentElement;
var themeBtn = document.getElementById("theme");
function setTheme(t) {
  root.setAttribute("data-theme", t);
  themeBtn.textContent = t === "dark" ? "🌙" : "☀️";
  try { localStorage.setItem("theme", t); } catch (e) {}
}
var saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
themeBtn.addEventListener("click", function () {
  setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// ---------- Mobile menu ----------
var menu = document.getElementById("menu");
document.getElementById("burger").addEventListener("click", function () { menu.classList.toggle("open"); });
menu.querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", function () { menu.classList.remove("open"); });
});

// ---------- Scroll reveal ----------
var io = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

// ---------- 3D diary ----------
var leaves = Array.prototype.slice.call(document.querySelectorAll("#book .leaf"));
var cur = 0;
var pn = document.getElementById("pn");
leaves.forEach(function (l, i) { l.style.zIndex = leaves.length - i; });
function render() {
  leaves.forEach(function (l, i) { l.classList.toggle("turned", i < cur); });
  pn.textContent = (cur + 1) + " / " + leaves.length;
}
function next() { if (cur < leaves.length - 1) { cur++; render(); } }
function prev() { if (cur > 0) { cur--; render(); } }
leaves.forEach(function (l, i) {
  l.addEventListener("click", function (e) {
    if (e.target.tagName === "A") return;
    if (i === leaves.length - 1) { cur = 0; render(); } else { next(); }
  });
});
document.getElementById("next").addEventListener("click", next);
document.getElementById("prev").addEventListener("click", prev);
render();

// ---------- Contact ----------
function send(type) {
  var name = document.getElementById("nm").value.trim();
  var msg = document.getElementById("ms").value.trim();
  if (!name || !msg) { alert("Please fill in your name and message."); return; }
  var text = "Hi Zaara, I'm " + name + ". " + msg;
  if (type === "wa") window.open("https://wa.me/8801746995491?text=" + encodeURIComponent(text), "_blank");
  else if (type === "sms") window.location.href = "sms:+8801746995491?body=" + encodeURIComponent(text);
  else window.location.href = "mailto:msomaia806@gmail.com?subject=" + encodeURIComponent("Hello from your portfolio") + "&body=" + encodeURIComponent(text);
}

// ---------- Projects (reads projects.js) ----------
(function () {
  var grid = document.getElementById("proj-grid");
  if (!grid || typeof PROJECTS === "undefined") return;
  function el(t, c, txt) { var e = document.createElement(t); if (c) e.className = c; if (txt) e.textContent = txt; return e; }
  PROJECTS.forEach(function (p) {
    var card = el("article", "glass card proj");
    var pm = el("div", "pm"), src = "assets/projects/" + p[2], m;
    if (/\.(mp4|webm)$/i.test(p[2])) {
      m = document.createElement("video");
      m.src = src; m.muted = true; m.loop = true; m.autoplay = true; m.playsInline = true;
    } else { m = document.createElement("img"); m.src = src; m.alt = p[0]; m.loading = "lazy"; }
    pm.appendChild(m);
    var pt = el("div", "pt");
    pt.appendChild(el("h3", "", p[0]));
    if (p[3]) pt.appendChild(el("p", "", p[3]));
    var row = el("div", "row");
    var live = el("a", "btn small", "Live ↗"); live.href = p[1]; live.target = "_blank"; live.rel = "noopener"; row.appendChild(live);
    var g = p[1].match(/^https?:\/\/([^.]+)\.github\.io\/([^\/]+)/);
    if (g) { var code = el("a", "btn small ghost", "Code ↗"); code.href = "https://github.com/" + g[1] + "/" + g[2]; code.target = "_blank"; code.rel = "noopener"; row.appendChild(code); }
    pt.appendChild(row); card.appendChild(pm); card.appendChild(pt); grid.appendChild(card);
  });
})();

// ---------- Background flashlight that follows the cursor ----------
(function () {
  var spot = document.getElementById("spot");
  if (!spot) return;
  var tx = innerWidth / 2, ty = innerHeight / 3, x = tx, y = ty;
  addEventListener("pointermove", function (e) { tx = e.clientX; ty = e.clientY; spot.classList.add("on"); }, { passive: true });
  document.addEventListener("pointerleave", function () { spot.classList.remove("on"); });
  (function loop() {
    x += (tx - x) * 0.12; y += (ty - y) * 0.12;
    spot.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    requestAnimationFrame(loop);
  })();
})();
