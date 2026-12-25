(function () {
  var RETURN_DATE = { en: "EID-ul-FITR", ar: "عيد الفطر" }; // edit these

  var ar = (document.documentElement.lang || "").indexOf("ar") === 0;
  var t = ar ? {
    msg: "نحن في إجازة قصيرة حتى " + RETURN_DATE.ar + ". يمكنكم إرسال طلبكم الآن، وسنتواصل معكم فور عودتنا.",
    ok: "حسناً", go: "إرسال الطلب", close: "إغلاق"
  } : {
    msg: "We're on a short break until " + RETURN_DATE.en + ". You can still send your request, and we'll contact you when we're back.",
    ok: "OK, got it", go: "Send request", close: "Close"
  };

  var style = document.createElement("style");
  style.textContent =
    ".bn-card,.bn-dlg{background:#fff;color:#111;border-radius:12px;padding:16px;box-shadow:0 8px 30px rgba(0,0,0,.25);font:16px/1.5 system-ui,sans-serif;text-align:center}" +
    ".bn-card{position:fixed;bottom:12px;left:12px;right:12px;max-width:380px;margin:auto;z-index:99999}" +
    ".bn-dlg{border:0;width:90%;max-width:400px}" +
    ".bn-dlg::backdrop{background:rgba(0,0,0,.4);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}" +
    ".bn-btn{display:inline-block;margin:10px 4px 0;padding:8px 18px;border:0;border-radius:8px;background:#111;color:#fff;font:inherit;text-decoration:none;cursor:pointer}" +
    ".bn-alt{background:#e5e5e5;color:#111}";
  document.head.appendChild(style);

  var wrap = document.createElement("div");
  wrap.setAttribute("data-nosnippet", "");
  wrap.dir = ar ? "rtl" : "ltr";
  wrap.innerHTML =
    '<div class="bn-card" role="status" hidden><div>' + t.msg + '</div><button type="button" class="bn-btn">' + t.ok + '</button></div>' +
    '<dialog class="bn-dlg"><div>' + t.msg + '</div><a class="bn-btn">' + t.go + '</a><button type="button" class="bn-btn bn-alt">' + t.close + '</button></dialog>';
  document.body.appendChild(wrap);

  var card = wrap.querySelector(".bn-card");
  var dlg = wrap.querySelector("dialog");
  var go = dlg.querySelector("a");

  // Small popup, once per visit
  var seen = false;
  try { seen = sessionStorage.getItem("bnSeen"); } catch (e) {}
  if (!seen) card.hidden = false;
  card.querySelector("button").onclick = function () {
    card.hidden = true;
    try { sessionStorage.setItem("bnSeen", "1"); } catch (e) {}
  };

  // Blurred popup before any call or WhatsApp link
  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest('a[href^="tel:"], a[href*="wa.me"], a[href*="whatsapp.com"]');
    if (!link || link === go || !dlg.showModal) return;
    e.preventDefault();
    go.href = link.href;
    go.target = link.target;
    dlg.showModal();
  }, true);

  go.addEventListener("click", function () { dlg.close(); });
  dlg.querySelector("button").onclick = function () { dlg.close(); };
})();
