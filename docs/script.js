// Bouton de téléchargement : pointe vers l'installateur de la dernière release GitHub. Sans réseau ou sans release, le lien mène à la page des releases.
(function () {
  "use strict";
  var DEPOT = "agenttrool-alt/novelis-releases";
  var boutons = document.querySelectorAll("[data-telecharger]");
  var versions = document.querySelectorAll("[data-version]");
  var details = document.querySelectorAll("[data-details]");

  function megaoctets(octets) {
    return octets ? Math.round(octets / 1048576) + " Mo" : "";
  }

  fetch("https://api.github.com/repos/" + DEPOT + "/releases/latest", {headers: {Accept: "application/vnd.github+json"}})
    .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then(function (release) {
      var fichier = (release.assets || []).find(function (a) { return /^Novelis-Setup-.+\.exe$/.test(a.name); });
      if (!fichier) throw new Error("aucun installateur");
      var version = String(release.tag_name || "").replace(/^v/, "");
      boutons.forEach(function (b) { b.href = fichier.browser_download_url; });
      versions.forEach(function (v) { v.textContent = version; });
      details.forEach(function (d) { d.textContent = "Version " + version + (fichier.size ? " · " + megaoctets(fichier.size) : ""); });
    })
    .catch(function () { /* les liens par défaut (page des releases) restent en place */ });
})();
