/* PASS'Région jeunes — logique de l'interface (JavaScript vanilla, pas de TypeScript).
   La mise en page ordinateur / téléphone est gérée par le CSS (media queries) ;
   ce fichier s'occupe uniquement du contenu et des interactions. */

(function () {
  "use strict";

  var data = window.PASS_DATA;
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var icone = function (nom) {
    return '<svg class="ic" aria-hidden="true"><use href="#i-' + nom + '"/></svg>';
  };
  var euros = function (n) {
    return n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
  };

  /* ---------- Avantages ---------- */
  $("#advantages").innerHTML = data.avantages.map(function (a) {
    return '<button class="card" data-adv="' + a.id + '" aria-label="Voir le détail ' + a.nom + '">' +
      '<div class="adv-icon" style="background:' + a.fond + ';color:' + a.couleur + '">' + icone(a.icone) + "</div>" +
      "<h3>" + a.nom + '</h3><div class="amount">' + euros(a.montant) + "</div>" +
      '<div class="left">restants sur ' + euros(a.total) + "</div>" +
      '<div class="bar"><i style="width:' + (a.montant / a.total * 100) + "%;background:" + a.couleur + '"></i></div>' +
      "</button>";
  }).join("");

  /* ---------- Partenaires : recherche, filtres, favoris ---------- */
  var categorie = "Tout";
  var favoris = new Set(JSON.parse(localStorage.getItem("passregion-favoris") || "[]"));
  var categories = ["Tout", "Favoris"].concat(
    data.partenaires.map(function (p) { return p.categorie; })
      .filter(function (c, i, arr) { return arr.indexOf(c) === i; })
  );

  function afficherCategories() {
    $("#chips").innerHTML = categories.map(function (c) {
      return '<button class="chip' + (c === categorie ? " on" : "") + '" data-cat="' + c + '">' +
        (c === "Favoris" ? icone("heart") : "") + c + "</button>";
    }).join("");
  }

  function afficherPartenaires() {
    var q = $("#q").value.trim().toLowerCase();
    var liste = data.partenaires.filter(function (p) {
      var bonneCategorie =
        categorie === "Tout" ||
        (categorie === "Favoris" ? favoris.has(p.nom) : p.categorie === categorie);
      var bonTexte = !q ||
        (p.nom + " " + p.ville + " " + p.categorie).toLowerCase().indexOf(q) !== -1;
      return bonneCategorie && bonTexte;
    });
    $("#partners").innerHTML = liste.length ? liste.map(function (p) {
      var fav = favoris.has(p.nom);
      return '<article class="partner">' +
        '<div class="thumb" style="background:' + p.fond + ";color:" + p.couleur + '">' + icone(p.icone) + "</div>" +
        "<div><h3>" + p.nom + "</h3><p>" + p.categorie + " · " + p.ville + "<br>à " + p.distance + "</p></div>" +
        '<button class="fav' + (fav ? " on" : "") + '" data-fav="' + p.nom + '" aria-label="Favori ' + p.nom + '">' +
        icone("heart") + "</button></article>";
    }).join("") : '<div class="empty">Aucun partenaire trouvé.<br>Essaie un autre mot ou une autre catégorie.</div>';
  }

  afficherCategories();
  afficherPartenaires();
  $("#q").addEventListener("input", afficherPartenaires);

  /* ---------- Bons plans ---------- */
  $("#deals").innerHTML = data.bonsPlans.map(function (d) {
    return '<article class="card deal">' +
      '<div class="deal-art" style="background:' + d.degrade + '">' + icone(d.icone) + "</div>" +
      '<div class="deal-body"><h3>' + d.titre + "</h3><p>" + d.texte + "</p>" +
      '<span class="tag">' + d.etiquette + "</span></div></article>";
  }).join("");

  /* ---------- Faux QR de démonstration (décoratif, déterministe) ---------- */
  (function dessinerQR() {
    var graine = 42;
    function alea() {
      graine = (graine * 1103515245 + 12345) % 2147483648;
      return graine / 2147483648;
    }
    function coin(x, y) { return (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13); }
    function dansCoin(x, y) {
      var fx = x > 13 ? x - 14 : x;
      var fy = y > 13 ? y - 14 : y;
      return fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx > 1 && fx < 5 && fy > 1 && fy < 5);
    }
    var html = "";
    for (var y = 0; y < 21; y++) {
      for (var x = 0; x < 21; x++) {
        var plein = coin(x, y) ? dansCoin(x, y) : alea() > 0.52;
        html += '<i class="' + (plein ? "on" : "") + '"></i>';
      }
    }
    $("#qr").innerHTML = html;
  })();

  /* ---------- Navigation entre les écrans ---------- */
  function afficherEcran(nom) {
    $$(".view").forEach(function (v) { v.classList.toggle("active", v.id === "view-" + nom); });
    $$("nav button").forEach(function (b) { b.classList.toggle("on", b.dataset.view === nom); });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  $$("nav button").forEach(function (b) {
    b.addEventListener("click", function () { afficherEcran(b.dataset.view); });
  });

  /* ---------- Détail d'un avantage ---------- */
  function ouvrirAvantage(id) {
    var a = data.avantages.filter(function (x) { return x.id === id; })[0];
    if (!a) return;
    $("#sheet-content").innerHTML =
      '<div class="adv-icon" style="background:' + a.fond + ";color:" + a.couleur + '">' + icone(a.icone) + "</div>" +
      '<h2 id="sheet-title">' + a.nom + "</h2>" +
      '<p class="sub" style="margin-bottom:10px"><b style="color:var(--text);font-size:22px">' +
      euros(a.montant) + "</b> restants sur " + euros(a.total) + " · expire le 30 juin 2027</p>" +
      '<div class="bar"><i style="width:' + (a.montant / a.total * 100) + "%;background:" + a.couleur + '"></i></div>' +
      '<div class="section-head"><h2>Historique</h2></div>' +
      '<div class="history">' + a.historique.map(function (h) {
        return "<div><div>" + h[0] + "<span>" + h[1] + "</span></div><b>" + h[2] + "</b></div>";
      }).join("") + "</div>";
    $("#sheet").classList.add("open");
  }
  $("#sheet-close").addEventListener("click", function () { $("#sheet").classList.remove("open"); });
  $("#sheet").addEventListener("click", function (e) {
    if (e.target.id === "sheet") e.currentTarget.classList.remove("open");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") $("#sheet").classList.remove("open");
  });

  /* ---------- Petit message éphémère ---------- */
  var minuteurToast;
  function toast(message) {
    var t = $("#toast");
    t.textContent = message;
    t.classList.add("show");
    clearTimeout(minuteurToast);
    minuteurToast = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* ---------- Clics délégués ---------- */
  document.addEventListener("click", function (e) {
    var chip = e.target.closest("[data-cat]");
    if (chip) { categorie = chip.dataset.cat; afficherCategories(); afficherPartenaires(); return; }

    var fav = e.target.closest("[data-fav]");
    if (fav) {
      var nom = fav.dataset.fav;
      if (favoris.has(nom)) { favoris.delete(nom); } else { favoris.add(nom); }
      localStorage.setItem("passregion-favoris", JSON.stringify(Array.from(favoris)));
      afficherPartenaires();
      toast(favoris.has(nom) ? "Ajouté à tes favoris" : "Retiré des favoris");
      return;
    }

    var go = e.target.closest("[data-go]");
    if (go) { afficherEcran(go.dataset.go); return; }

    var adv = e.target.closest("[data-adv]");
    if (adv) { ouvrirAvantage(adv.dataset.adv); return; }

    var t = e.target.closest("[data-toast]");
    if (t) toast(t.dataset.toast);
  });

  /* ---------- Mode sombre (mémorisé sur l'appareil) ---------- */
  if (localStorage.getItem("passregion-theme") === "sombre") {
    document.body.classList.add("dark");
  }
  $$(".theme-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      var sombre = document.body.classList.toggle("dark");
      localStorage.setItem("passregion-theme", sombre ? "sombre" : "clair");
      toast(sombre ? "Mode sombre activé" : "Mode clair activé");
    });
  });
})();
