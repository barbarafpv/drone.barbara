/* Preenche a página com os dados de config.js. Normalmente não precisa ser editado. */
(function () {
  var c = window.SITE;
  var todos = function (s, f) { document.querySelectorAll(s).forEach(f); };

  // 5531984484397 -> (31) 98448-4397
  var n = c.whatsapp.replace(/\D/g, "");
  var telefone = n.replace(/^55(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");

  var links = {
    whatsapp: n && "https://wa.me/" + n + (c.whatsappMensagem ? "?text=" + encodeURIComponent(c.whatsappMensagem) : ""),
    email: c.email && "mailto:" + c.email,
    instagram: c.instagram,
    tiktok: c.tiktok,
    youtube: c.youtube,
    formulario: c.formulario
  };

  // Imagens: remove a camada se o campo estiver vazio
  todos("[data-srcset]", function (el) {
    var v = c[el.dataset.srcset];
    if (v) el.srcset = v; else el.remove();
  });
  todos("[data-src]", function (el) {
    var v = c[el.dataset.src];
    if (v) el.src = v; else el.remove();
  });

  todos("[data-text]", function (el) {
    var k = el.dataset.text;
    el.textContent = k === "telefone" ? telefone : c[k];
  });

  // Nome em duas linhas: primeiro nome / restante
  todos("[data-nome] span", function (el, i) {
    var p = c.nome.split(" ");
    el.textContent = i === 0 ? p[0] : p.slice(1).join(" ");
  });

  // Link sem dado configurado não aparece (evita botão quebrado)
  todos("[data-link]", function (el) {
    var url = links[el.dataset.link];
    if (url) el.href = url; else el.hidden = true;
  });
})();
