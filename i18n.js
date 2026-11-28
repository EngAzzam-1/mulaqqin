/* Shared language switcher for all pages (Arabic / English).
   Each page defines window.I18N = { ar: {...}, en: {...} } before loading this file.
   Elements use: data-i18n (text), data-i18n-html (markup), data-i18n-ph (placeholder),
   data-i18n-aria (aria-label), data-i18n-content (meta content). The key "_title" sets document.title.
   Any element with data-lang-toggle switches the language. Choice is saved for all pages. */
(function(){
  var KEY = "mulaqqin-lang";
  var lang = null;
  try {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "ar" || q === "en") { lang = q; localStorage.setItem(KEY, q); }
    else lang = localStorage.getItem(KEY);
  } catch (e) {}
  if (lang !== "ar" && lang !== "en") lang = "ar";

  function dict(l){ return (window.I18N && window.I18N[l]) || {}; }
  function t(k){
    var d = dict(lang);
    if (k in d) return d[k];
    var a = dict("ar");
    return k in a ? a[k] : k;
  }
  function each(sel, fn){ Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  function apply(){
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    each("[data-i18n]", function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
    each("[data-i18n-html]", function(el){ el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    each("[data-i18n-ph]", function(el){ el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    each("[data-i18n-aria]", function(el){ el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    each("[data-i18n-content]", function(el){ el.setAttribute("content", t(el.getAttribute("data-i18n-content"))); });
    if ("_title" in dict(lang) || "_title" in dict("ar")) document.title = t("_title");
    each("[data-lang-toggle]", function(el){
      el.textContent = lang === "ar" ? "English" : "العربية";
      el.setAttribute("lang", lang === "ar" ? "en" : "ar");
    });
    try { document.dispatchEvent(new CustomEvent("langchange", { detail: lang })); } catch (e) {}
  }
  function set(l){
    if (l !== "ar" && l !== "en") return;
    lang = l;
    try { localStorage.setItem(KEY, l); } catch (e) {}
    apply();
  }

  document.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest("[data-lang-toggle]");
    if (b) { e.preventDefault(); set(lang === "ar" ? "en" : "ar"); }
  });

  window.L = { t: t, set: set, apply: apply, get lang(){ return lang; } };
  apply();
})();
