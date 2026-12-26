(() => {
  const lang = document.documentElement.lang || "en";
  const rtl = document.documentElement.dir === "rtl";
  const words = {
    en: ["Contents", "Why Currency Must Go", "Back to site", "Copy link", "Link copied", "Close contents", "Copy failed"],
    fr: ["Sommaire", "Pourquoi la monnaie doit disparaître", "Retour au site", "Copier le lien", "Lien copié", "Fermer le sommaire", "Échec de la copie"],
    es: ["Contenido", "Por qué debe desaparecer la moneda", "Volver al sitio", "Copiar enlace", "Enlace copiado", "Cerrar contenido", "Error al copiar"],
    de: ["Inhalt", "Warum die Währung verschwinden muss", "Zur Website", "Link kopieren", "Link kopiert", "Inhalt schließen", "Kopieren fehlgeschlagen"],
    it: ["Indice", "Perché la moneta deve scomparire", "Torna al sito", "Copia link", "Link copiato", "Chiudi indice", "Copia non riuscita"],
    ru: ["Содержание", "Почему денежная система должна уйти", "На сайт", "Копировать ссылку", "Ссылка скопирована", "Закрыть содержание", "Не удалось скопировать"],
    zh: ["目录", "货币为何必须退出", "返回网站", "复制链接", "链接已复制", "关闭目录", "复制失败"],
    ar: ["المحتويات", "لماذا يجب أن تختفي العملة", "العودة إلى الموقع", "نسخ الرابط", "تم نسخ الرابط", "إغلاق المحتويات", "تعذر نسخ الرابط"]
  }[lang] || ["Contents", "Why Currency Must Go", "Back to site", "Copy link", "Link copied", "Close contents", "Copy failed"];
  const icons = {
    menu: '<svg class="reader-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    back: '<svg class="reader-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6M9 12h12"/></svg>',
    copy: '<svg class="reader-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
    close: '<svg class="reader-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>'
  };
  const bar = document.createElement("header");
  bar.className = "reader-bar"; bar.dir = rtl ? "rtl" : "ltr";
  bar.innerHTML = `<button id="readerMenuToggle" type="button" aria-label="${words[0]}" aria-expanded="false" aria-controls="readerSidebar">${icons.menu}</button><span class="reader-title">${words[1]}</span><div class="reader-actions"><a href="../index.html?lang=${encodeURIComponent(lang)}" aria-label="${words[2]}" title="${words[2]}">${icons.back}</a><button id="readerCopyLink" type="button" aria-label="${words[3]}" title="${words[3]}">${icons.copy}</button></div>`;
  const aside = document.createElement("aside");
  aside.className = "reader-sidebar"; aside.id = "readerSidebar"; aside.setAttribute("aria-label", words[0]);
  aside.innerHTML = `<div class="reader-sidebar-heading"><h2>${words[0]}</h2><button id="readerMenuClose" type="button" aria-label="${words[5]}">${icons.close}</button></div><nav aria-label="${words[0]}"><ul id="readerContents"></ul></nav>`;
  const scrim = document.createElement("div"); scrim.className = "reader-scrim";
  document.body.prepend(bar, aside, scrim);
  const main = document.querySelector("main");
  const toc = aside.querySelector("ul");
  main.querySelectorAll("h2,h3").forEach((heading, i) => {
    if (!heading.id) heading.id = `section-${i + 1}`;
    const item = document.createElement("li"); if (heading.tagName === "H3") item.className = "subitem";
    const link = document.createElement("a"); link.href = `#${heading.id}`; link.textContent = heading.textContent.trim(); item.append(link); toc.append(item);
  });
  const toggle = open => { aside.classList.toggle("is-open", open); scrim.classList.toggle("is-open", open); document.getElementById("readerMenuToggle").setAttribute("aria-expanded", String(open)); if (open) aside.querySelector("a")?.focus(); else document.getElementById("readerMenuToggle").focus(); };
  document.getElementById("readerMenuToggle").addEventListener("click", () => toggle(!aside.classList.contains("is-open")));
  document.getElementById("readerMenuClose").addEventListener("click", () => toggle(false));
  scrim.addEventListener("click", () => toggle(false));
  toc.addEventListener("click", event => { if (event.target.closest("a")) toggle(false); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && aside.classList.contains("is-open")) toggle(false); });
  const toast = document.createElement("div"); toast.className = "reader-copy-toast"; toast.setAttribute("role", "status"); toast.setAttribute("aria-live", "polite"); document.body.append(toast);
  document.getElementById("readerCopyLink").addEventListener("click", async event => {
    let copied = false;
    try { if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(location.href); copied = true; } } catch {}
    if (!copied) { const input = document.createElement("textarea"); input.value = location.href; input.setAttribute("readonly", ""); input.style.position = "fixed"; input.style.opacity = "0"; document.body.append(input); input.select(); try { copied = document.execCommand("copy"); } catch {} input.remove(); }
    toast.textContent = copied ? words[4] : words[6]; toast.classList.add("show"); clearTimeout(toast.timer); toast.timer = setTimeout(() => toast.classList.remove("show"), 2200); event.currentTarget.setAttribute("aria-label", copied ? words[4] : words[6]); setTimeout(() => event.currentTarget.setAttribute("aria-label", words[3]), 2300);
  });
})();
