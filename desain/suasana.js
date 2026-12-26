/* Suasana Jakarta: langit tipis di atas halaman, garis kota dan kereta di dasarnya.
   Di langitnya ada awan, matahari yang sedikit tertutup awan (mode terang), serta bintang dan bulan berselimut awan (mode gelap).
   Hanya hiasan, jadi disembunyikan dari pembaca layar. Gayanya di suasana.css, gambarnya kota.svg, kereta.svg, dan awan.svg
   (akhiran -gelap untuk mode gelap; bintang ada di awan-gelap.svg), serta matahari.svg dan bulan.svg. Untuk mematikannya di satu halaman, hapus baris suasana.js dan suasana.css di halaman itu. */
(function () {
  "use strict";
  function pasang() {
    if (document.querySelector(".suasana")) return;
    var d = document.createElement("div");
    d.className = "suasana";
    d.setAttribute("aria-hidden", "true");
    d.innerHTML = '<i class="suasana-langit"></i><i class="suasana-surya"></i><i class="suasana-kota"></i><i class="suasana-rel"></i><i class="suasana-kereta"></i>';
    document.body.appendChild(d);
  }
  if (document.body) pasang(); else document.addEventListener("DOMContentLoaded", pasang);
})();
