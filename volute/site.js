// ---- Edit these two lines before publishing ----
const CONTACT_EMAIL = "utkucikmaz@gmail.com";
const APP_STORE_URL = "https://apps.apple.com/app/id6846443739";
// -------------------------------------------------

(function () {
  const langs = ["tr", "en", "de", "ja", "fr"];
  let saved = null;
  try { saved = localStorage.getItem("spiral.lang"); } catch (e) {}
  const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
  set(saved && langs.includes(saved) ? saved : (langs.includes(nav) ? nav : "en"));

  function set(l) {
    document.documentElement.lang = l;
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.set === l));
    document.querySelectorAll("img[data-src-lang]").forEach(img => { img.src = img.dataset.srcLang.replace("{l}", l); });
    const t = document.querySelector(`meta[name="title-${l}"]`);
    if (t) document.title = t.content;
    try { localStorage.setItem("spiral.lang", l); } catch (e) {}
  }
  document.addEventListener("click", e => {
    const b = e.target.closest(".lang button");
    if (b) set(b.dataset.set);
  });
  document.querySelectorAll("[data-email]").forEach(a => { a.href = "mailto:" + CONTACT_EMAIL; a.textContent = CONTACT_EMAIL; });
  document.querySelectorAll("[data-appstore]").forEach(a => { a.href = APP_STORE_URL; });
})();
