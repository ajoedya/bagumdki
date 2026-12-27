/* Tema acara beranda, berganti sendiri mengikuti kalender-acara.js: lambang dan butiran di kop navy panel rincian
   (.rinci-kop), satu baris sapaan di bawah judul halaman, dan hiasan perayaan pada garis kota
   di dasar halaman (gambar kotanya dari desain/suasana.js tetap utuh). Di layar sempit kop tidak tampil, jadi lambangnya pindah ke samping sapaan.
   Palet tetap navy dan emas; warna lain hanya pada ornamennya. Tema "natal" digambar natal.js; di sini hanya sapaan dan hiasan kotanya.
   Untuk mencoba: ?tanggal=2027-08-17 (tampilan pada tanggal itu), ?acara=ramadan (id acara di kalender-acara.js),
   ?acara=0 untuk mematikan. Semua lapisan hanya hiasan (aria-hidden, tidak bisa diklik). Bila pengguna memilih
   kurangi gerakan, ornamen diam dan butiran digambar sekali saja. */
(function () {
  "use strict";
  var diam = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var EMAS = "#ffd27a", MERAH = "#d8352f", PUTIH = "#fdfbf6";
  var lepas = [], nomor = 0;

  /* ---------- Ornamen (SVG) ----------
     Tiap fungsi mengembalikan SVG berikut ukurannya. Gradien memakai id unik supaya tidak bertabrakan. */
  function svg(vb, isi, l, t) { return '<svg viewBox="' + vb + '" width="' + l + '" height="' + t + '" focusable="false">' + isi + "</svg>"; }
  function grad(warna, atr) {
    var id = "ta" + (++nomor);
    return { url: "url(#" + id + ")", def: "<defs><linearGradient id='" + id + "' " + (atr || "x1='0' y1='0' x2='0' y2='1'") + ">" +
      warna.map(function (w, i) { return "<stop offset='" + (i / (warna.length - 1)) + "' stop-color='" + w + "'/>"; }).join("") + "</linearGradient></defs>" };
  }
  function bintangKecil(x, y, r, w) {
    return "<path d='M" + x + " " + (y - r) + "Q" + x + " " + y + " " + (x + r) + " " + y + "Q" + x + " " + y + " " + x + " " + (y + r) +
      "Q" + x + " " + y + " " + (x - r) + " " + y + "Q" + x + " " + y + " " + x + " " + (y - r) + "Z' fill='" + (w || EMAS) + "'/>";
  }
  var ORNAMEN = {
    bulan: function () {
      var g = grad(["#fff0c4", EMAS, "#e0a040"], "x1='0' y1='0' x2='1' y2='1'");
      return svg("-40 -40 80 80", g.def + "<path d='M30.5 15A34 34 0 1 1 6.3-33.4A28 28 0 1 0 30.5 15Z' fill='" + g.url + "'/>" + bintangKecil(17, -9, 9, "#fff0c4"), 72, 72);
    },
    lentera: function () {
      var k = grad(["#fff3cf", "#ffcf6e", "#f0a040"]), e = grad(["#ffe3a3", "#c98a2e"]);
      return svg("0 0 40 78", k.def + e.def + "<circle cx='20' cy='4' r='3' fill='none' stroke='" + EMAS + "' stroke-width='1.6'/>" +
        "<path d='M8 21Q10 9 20 7Q30 9 32 21Z' fill='" + e.url + "'/><rect x='6' y='21' width='28' height='4' rx='1.5' fill='#ffe3a3'/>" +
        "<path d='M8 25L4 41L9 59H31L36 41L32 25Z' fill='" + k.url + "'/>" +
        "<path d='M8 25L4 41L9 59H31L36 41L32 25ZM15 25L12.5 41L15.5 59M25 25L27.5 41L24.5 59M4 41H36' fill='none' stroke='#a86a1c' stroke-width='1.3' stroke-linejoin='round'/>" +
        "<rect x='7' y='59' width='26' height='4' rx='1.5' fill='#ffe3a3'/><path d='M11 63H29L24 70H16Z' fill='" + e.url + "'/><path d='M20 70V77' stroke='" + EMAS + "' stroke-width='1.8' stroke-linecap='round'/>", 38, 74);
    },
    ketupat: function () {
      var a = grad(["#e9eda6", "#bccb62"], "x1='0' y1='0' x2='1' y2='1'"), b = grad(["#a9bd4e", "#7d9638"], "x1='0' y1='0' x2='1' y2='1'"), s = "";
      for (var i = 0; i < 5; i++) for (var j = 0; j < 5; j++) s += "<rect x='" + (-20 + i * 8) + "' y='" + (-20 + j * 8) + "' width='8' height='8' fill='" + ((i + j) % 2 ? b.url : a.url) + "'/>" +
        ((i + j) % 2 ? "<path d='M" + (-20 + i * 8) + " " + (-16 + j * 8) + "h8' stroke='#5f7627' stroke-width='.7'/>" : "<path d='M" + (-16 + i * 8) + " " + (-20 + j * 8) + "v8' stroke='#8fa342' stroke-width='.7'/>");
      return svg("0 0 64 92", a.def + b.def + "<path d='M32 0V8' stroke='#e9eda6' stroke-width='2'/>" +
        "<path d='M30 60Q22 72 26 90Q33 78 34 62ZM34 60Q44 70 42 86Q34 76 31 62Z' fill='" + a.url + "' stroke='#7d9638' stroke-width='.7'/>" +
        "<g transform='translate(32 35) rotate(45)'>" + s + "<rect x='-20' y='-20' width='40' height='40' rx='2' fill='none' stroke='#6b842d' stroke-width='1.2'/></g>", 54, 78);
    },
    lampion: function () {
      var m = grad(["#f2584a", "#d8352f", "#a81f22"]), e = grad(["#ffe3a3", "#d9983a"]);
      return svg("0 0 56 88", m.def + e.def + "<path d='M28 0V6' stroke='" + EMAS + "' stroke-width='1.6'/><rect x='17' y='6' width='22' height='6' rx='2' fill='" + e.url + "'/>" +
        "<ellipse cx='28' cy='32' rx='26' ry='21' fill='" + m.url + "'/><g fill='none' stroke='#ffb27a' stroke-opacity='.55' stroke-width='1.1'><ellipse cx='28' cy='32' rx='17' ry='21'/><ellipse cx='28' cy='32' rx='7' ry='21'/></g>" +
        "<circle cx='28' cy='32' r='8.5' fill='none' stroke='" + EMAS + "' stroke-width='1.5'/><path d='M28 26.5V37.5M23.5 29.5H32.5M23.5 34.5H32.5' stroke='" + EMAS + "' stroke-width='1.5' stroke-linecap='round'/>" +
        "<rect x='17' y='52' width='22' height='6' rx='2' fill='" + e.url + "'/><path d='M22 58V80M28 58V87M34 58V80M25 58V84M31 58V84' stroke='#e2473d' stroke-width='1.6' stroke-linecap='round'/>", 52, 82);
    },
    koin: function () {
      var g = grad(["#fff0c4", "#f3bb55", "#b87a24"], "x1='0' y1='0' x2='1' y2='1'"), t = "";
      for (var i = 0; i < 28; i++) { var a = i * Math.PI / 14; t += "<circle cx='" + (Math.cos(a) * 31).toFixed(1) + "' cy='" + (Math.sin(a) * 31).toFixed(1) + "' r='1.1'/>"; }
      return svg("-38 -38 76 76", g.def + "<circle r='36' fill='" + g.url + "'/><g fill='#8a5208'>" + t + "</g><circle r='26' fill='none' stroke='#8a5208' stroke-width='1.4'/>" +
        "<text y='5' text-anchor='middle' font-family='Public Sans, sans-serif' font-weight='800' font-size='17' fill='#7a4606'>ORI</text><text y='16' text-anchor='middle' font-family='Public Sans, sans-serif' font-weight='700' font-size='8' fill='#7a4606'>1946</text>" +
        "<path d='M-9-12Q0-20 9-12' fill='none' stroke='#7a4606' stroke-width='1.5' stroke-linecap='round'/>", 70, 70);
    },
    palu: function () {
      var g = grad(["#ffe3a3", "#e0a040", "#a86a1c"]), k = grad(["#c98a3e", "#7c4a16"]);
      return svg("0 0 100 84", g.def + k.def + "<g class='ta-ketuk'><g transform='rotate(-28 44 34)'><rect x='46' y='30' width='52' height='7' rx='3.5' fill='" + k.url + "'/>" +
        "<rect x='30' y='14' width='20' height='40' rx='3' fill='" + k.url + "'/><rect x='27' y='10' width='26' height='8' rx='3' fill='" + g.url + "'/><rect x='27' y='50' width='26' height='8' rx='3' fill='" + g.url + "'/></g></g>" +
        "<rect x='12' y='70' width='48' height='7' rx='3' fill='" + g.url + "'/><rect x='6' y='77' width='60' height='6' rx='2.5' fill='" + k.url + "'/>", 88, 74);
    },
    teratai: function () {
      var a = grad(["#fff", "#f7c9d6", "#dd7f9e"]), b = grad(["#fbe3ea", "#e698b1"]);
      function k(r, w, h) { return "<path transform='rotate(" + r + " 50 62)' d='M50 62C" + (50 - w) + " " + (62 - h * .45) + " " + (50 - w * .5) + " " + (62 - h * .85) + " 50 " + (62 - h) + "C" + (50 + w * .5) + " " + (62 - h * .85) + " " + (50 + w) + " " + (62 - h * .45) + " 50 62Z' fill='" + (Math.abs(r) % 40 ? b.url : a.url) + "' stroke='#c9688a' stroke-width='.8'/>"; }
      return svg("0 0 100 76", a.def + b.def + k(-80, 11, 44) + k(80, 11, 44) + k(-60, 13, 48) + k(60, 13, 48) + k(-40, 14, 50) + k(40, 14, 50) + k(-20, 14, 52) + k(20, 14, 52) + k(0, 14, 54) +
        "<path d='M8 64Q50 78 92 64Q78 74 50 75Q22 74 8 64Z' fill='#6fa36b' opacity='.85'/>", 96, 73);
    },
    buku: function () {
      var g = grad(["#fff6de", "#f0d9a4"]);
      return svg("0 0 100 82", g.def + bintangKecil(50, 14, 11, EMAS) + bintangKecil(28, 24, 6, "#fff0c4") + bintangKecil(72, 22, 6, "#fff0c4") +
        "<path d='M50 44C38 34 20 34 8 38V74C20 70 38 70 50 79C62 70 80 70 92 74V38C80 34 62 34 50 44Z' fill='" + g.url + "' stroke='#c98a2e' stroke-width='1.6' stroke-linejoin='round'/>" +
        "<path d='M50 44V79M16 46Q30 43 42 50M16 54Q30 51 42 58M16 62Q30 59 42 66M84 46Q70 43 58 50M84 54Q70 51 58 58M84 62Q70 59 58 66' fill='none' stroke='#c98a2e' stroke-width='1.3' stroke-linecap='round'/>", 92, 75);
    },
    merpati: function () {
      return svg("0 0 96 74", "<g fill='" + PUTIH + "' stroke='#cfdbe4' stroke-width='.9' stroke-linejoin='round'><path d='M12 46C24 46 30 40 38 36C36 22 44 10 60 4C56 14 60 20 58 32C64 28 72 28 77 33L86 36L78 40C74 52 60 60 44 58C34 62 22 62 12 56C18 54 20 52 22 50C18 50 14 48 12 46Z'/>" +
        "<path d='M40 37C46 26 58 20 74 6C76 20 70 34 57 43C50 47 42 44 40 37Z'/></g><circle cx='76' cy='35' r='1.2' fill='#0f3554'/><path d='M85 36.5q5 3 7 8M88 40l5-1M90 43l4 2' stroke='#7da56a' stroke-width='1.4' fill='none' stroke-linecap='round'/>", 86, 66);
    }
  };

  /* ---------- Butiran di kanvas seukuran isi panel ----------
     naik: titik cahaya yang melayang ke atas; gugur: kelopak atau kertas warna yang jatuh; kembang: kembang api. */
  function butiran(o) {
    return function (w) {
      var c = document.createElement("canvas"); c.className = "ta-butiran"; c.setAttribute("aria-hidden", "true"); sisip(w, c);
      var x = c.getContext("2d"), b = [], L = 0, T = 0, jalan = true, rangka = 0, akhir = 0, jeda = 0;
      function acak(a, z) { return a + Math.random() * (z - a); }
      function warna() { return o.warna[Math.floor(Math.random() * o.warna.length)]; }
      function baru(awal) {
        return o.jenis === "naik" ? { x: acak(0, L), y: awal ? acak(0, T) : T + 6, r: acak(.8, 2.2), v: -acak(6, 18), f: acak(0, 6.28), a: acak(.35, .9), w: warna() }
          : { x: acak(0, L), y: awal ? acak(0, T) : -10, r: acak(o.ukuran[0], o.ukuran[1]), v: acak(16, 34), f: acak(0, 6.28), p: acak(-1.6, 1.6), s: acak(0, 6.28), a: acak(.55, .95), w: warna() };
      }
      function ledak(px, py) { var n = 60, k = warna(), v = acak(46, 84); for (var i = 0; i < n; i++) { var a = i / n * 6.283; var z = v * Math.sqrt(acak(.08, 1)); b.push({ x: px, y: py, vx: Math.cos(a) * z, vy: Math.sin(a) * z, u: 0, m: acak(1.3, 2), w: Math.random() < .25 ? "#fff" : k }); } }
      function gambar() {
        x.clearRect(0, 0, L, T);
        b.forEach(function (q) {
          x.fillStyle = q.w;
          if (o.jenis === "naik") { x.globalAlpha = q.a * (.55 + .45 * Math.sin(q.f * 2)); x.shadowColor = q.w; x.shadowBlur = 6; x.beginPath(); x.arc(q.x + Math.sin(q.f) * 8, q.y, q.r, 0, 6.283); x.fill(); x.shadowBlur = 0; }
          else if (o.jenis === "gugur") { x.save(); x.globalAlpha = q.a; x.translate(q.x + Math.sin(q.f) * 14, q.y); x.rotate(q.s); x.scale(1, .35 + .65 * Math.abs(Math.cos(q.f * 1.3)));
            if (o.bentuk === "kertas") x.fillRect(-q.r, -q.r * .55, q.r * 2, q.r * 1.1); else { x.beginPath(); x.ellipse(0, 0, q.r, q.r * .55, 0, 0, 6.283); x.fill(); } x.restore(); }
          else { x.globalAlpha = Math.max(0, 1 - q.u / q.m); x.beginPath(); x.arc(q.x, q.y, 1.5, 0, 6.283); x.fill(); }
        });
        x.globalAlpha = 1;
      }
      function ukur() {
        var ra = Math.min(2, window.devicePixelRatio || 1); L = w.clientWidth;
        c.style.height = "0";   // tinggi lama jangan ikut terukur, supaya kanvas bisa mengecil lagi
        T = Math.max(w.clientHeight, w.scrollHeight);
        c.style.height = T + "px"; c.width = Math.round(L * ra); c.height = Math.round(T * ra); x.setTransform(ra, 0, 0, ra, 0, 0);
        if (o.jenis === "kembang") { if (diam) { b = []; ledak(L * .74, 70); ledak(L * .5, 40); b.forEach(function (q) { q.x += q.vx * .5; q.y += q.vy * .5; q.u = .4; }); } }
        else { var n = Math.min(o.batas || 70, Math.round(L * T / o.luas)); while (b.length < n) b.push(baru(true)); b.length = n; }
        if (diam) gambar();
      }
      function langkah(t) {
        rangka = 0; if (!jalan) return;
        var dt = Math.min(.05, akhir ? (t - akhir) / 1000 : 0); akhir = t;
        if (o.jenis === "kembang") {
          jeda -= dt; if (jeda <= 0) { ledak(acak(L * .5, L * .92), acak(30, Math.min(230, T * .4))); jeda = acak(.8, 2.2); }
          b = b.filter(function (q) { q.u += dt; q.vx *= 1 - 1.1 * dt; q.vy = q.vy * (1 - 1.1 * dt) + 26 * dt; q.x += q.vx * dt; q.y += q.vy * dt; return q.u < q.m; });
        } else for (var i = 0; i < b.length; i++) { var q = b[i]; q.y += q.v * dt; q.f += dt * .9; if (q.p) q.s += q.p * dt; if (q.y < -12 || q.y > T + 12) b[i] = baru(false); }
        gambar(); rangka = requestAnimationFrame(langkah);
      }
      function mulai() { if (!diam && !rangka && jalan) { akhir = 0; rangka = requestAnimationFrame(langkah); } }
      var ro = new ResizeObserver(ukur); ro.observe(w);
      var io = new IntersectionObserver(function (e) { jalan = e[0].isIntersecting && !document.hidden; mulai(); }); io.observe(w);
      function tab() { jalan = !document.hidden; mulai(); }
      document.addEventListener("visibilitychange", tab); ukur(); mulai();
      return function () { jalan = false; cancelAnimationFrame(rangka); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", tab); c.remove(); };
    };
  }

  /* ---------- Penyusun lapisan ---------- */
  function sisip(w, n) { var t = w.querySelector(".panel-tabir"); w.insertBefore(n, t ? t.nextSibling : w.firstChild); }
  function lapisan(kelas, isi) {
    return function (w) {
      var d = document.createElement("div"); d.className = "ta-lapis " + (kelas || ""); d.setAttribute("aria-hidden", "true"); d.innerHTML = isi();
      sisip(w, d); return function () { d.remove(); };
    };
  }
  // Ornamen berdiri di pojok kanan atas.
  function pojok(nama, gerak) { return lapisan("", function () { return "<div class='ta-pojok " + (gerak || "") + "'>" + ORNAMEN[nama]() + "</div>"; }); }
  // Deret ornamen bergantung dari tepi atas: [nama, jarak dari kanan, panjang tali, skala].
  function gantung(daftar) {
    return lapisan("ta-gantung", function () {
      return daftar.map(function (g, i) { return "<div class='ta-ayun' style='right:" + g[1] + "px;--tali:" + g[2] + "px;--skala:" + (g[3] || 1) + ";animation-delay:" + -i * 1.1 + "s'><i></i>" + ORNAMEN[g[0]]() + "</div>"; }).join("");
    });
  }
  var LANGIT = [[8, 18], [22, 8], [38, 30], [55, 14], [70, 44], [12, 60], [46, 5], [84, 62], [94, 30], [31, 74], [64, 80]];
  var langit = lapisan("ta-langit", function () { return LANGIT.map(function (k, j) { return "<b style='left:" + k[0] + "%;top:" + k[1] + "%;animation-delay:" + (-j * .41).toFixed(2) + "s'></b>"; }).join(""); });
  var kain = lapisan("ta-kain", function () { return ""; });
  var kunang = butiran({ jenis: "naik", luas: 7000, batas: 60, warna: ["#ffe3a3", EMAS, "#fff3d6"] });

  /* ---------- Lambang khas ----------
     Tiap hari punya lambang sendiri (LAMBANG) dan hiasan kota sendiri (HIAS).
     Lambang negara Garuda sengaja tidak dipakai karena penggunaannya diatur undang-undang. */
  function kutub(r, a) { return (Math.cos(a) * r).toFixed(1) + " " + (Math.sin(a) * r).toFixed(1); }
  function bintang5(r, d) { var p = ""; for (var i = 0; i < 10; i++) p += (i ? "L" : "M") + kutub(i % 2 ? r * (d || .42) : r, i * Math.PI / 5 - Math.PI / 2); return p + "Z"; }
  function sinarGaris(r1, r2, n, a0, a1) { var p = ""; for (var i = 0; i < n; i++) { var a = a0 + (a1 - a0) * i / (n - 1); p += "M" + kutub(r1, a) + "L" + kutub(i % 2 ? r2 * .86 : r2, a); } return p; }
  function orang(x, y, s, isi, ikat) { return "<g transform='translate(" + x + " " + y + ") scale(" + s + ")'><circle cy='-33' r='6.2' fill='" + isi + "'/>" + (ikat ? "<path d='M-6.4-35.5Q0-42 6.4-35.5L6-32.6Q0-35.6-6-32.6Z' fill='" + ikat + "'/>" : "") +
    "<path d='M-8-24Q0-28 8-24L6.4 0L8 25H2L0 5L-2 25H-8L-6.4 0Z' fill='" + isi + "'/><path d='M-7-22L-17-39M7-22L17-39' stroke='" + isi + "' stroke-width='4.6' stroke-linecap='round'/></g>"; }
  function sila(i) {   // lima lambang sila, disederhanakan, berpusat di 0,0 dalam lingkaran berjari-jari 13
    return ["<path d='" + bintang5(8.5) + "' fill='#fff0c4'/>",
      "<g fill='none' stroke='#fff0c4' stroke-width='2'><circle cx='-4.6' cy='-2.6' r='3.6'/><rect x='.8' y='-6' width='7' height='7' rx='1'/><rect x='-8' y='1.6' width='7' height='6.4' rx='1'/><circle cx='4.4' cy='4.4' r='3.4'/></g>",
      "<g fill='#fff0c4'><path d='M-9 1C-10-5-5-9 0-9S10-5 9 1C6 3-6 3-9 1Z'/><path d='M-1.6 1h3.2L2.6 9h-5.2Z'/></g>",
      "<path d='M-9-8Q-9-2-4-3Q0-5 4-3Q9-2 9-8Q12 0 5.4 1.4L3.4 8Q0 10-3.4 8L-5.4 1.4Q-12 0-9-8Z' fill='#fff0c4'/>",
      "<g stroke='#fff0c4' stroke-width='1.6' fill='#fff0c4' stroke-linecap='round'><path d='M-3 9Q-10 3-7-8M3 9Q10 3 7-8' fill='none'/><path d='M-7-8l-3 3M-8-3l-3.4 2M-7.4 2l-3 2.4M-7.4-4l3 2M-7 1l3 1.6' /><circle cx='7' cy='-6' r='2.4'/><circle cx='8.4' cy='0' r='2.4'/><circle cx='5.6' cy='4.6' r='2.2'/></g>"][i];
  }
  var LAMBANG = {
    // Kebangkitan Nasional: matahari terbit di balik pegunungan
    harkitnas: function () {
      var g = grad(["#fff0c4", EMAS, "#e58b3a"]);
      return g.def + "<g transform='translate(60 74)'><path d='" + sinarGaris(35, 56, 15, -Math.PI, 0) + "' stroke='" + EMAS + "' stroke-width='3.4' stroke-linecap='round'/><path d='M-28 0A28 28 0 0 1 28 0Z' fill='" + g.url + "'/></g>" +
        "<path d='M4 100L30 70L44 83L62 62L82 84L94 73L116 100Z' fill='#1b4d75' stroke='" + EMAS + "' stroke-width='1.6' stroke-linejoin='round'/><path d='M62 62L54 71.4L60 75L65 71L70 74.6L72 73Z' fill='" + PUTIH + "'/>" +
        "<path d='M8 104H112' stroke='" + MERAH + "' stroke-width='4' stroke-linecap='round'/><path d='M14 110H106' stroke='" + PUTIH + "' stroke-width='4' stroke-linecap='round'/>";
    },
    // Hari Lahir Pancasila: lima sila dalam satu lingkaran
    pancasila: function () {
      var g = grad(["#2a6796", "#0f3554"]), s = "";
      for (var i = 0; i < 5; i++) { var a = i * 2 * Math.PI / 5 - Math.PI / 2; s += "<g transform='translate(" + (60 + Math.cos(a) * 38).toFixed(1) + " " + (61 + Math.sin(a) * 38).toFixed(1) + ")'><circle r='17' fill='" + g.url + "' stroke='" + EMAS + "' stroke-width='2'/>" + sila(i) + "</g>"; }
      return g.def + "<circle cx='60' cy='61' r='38' fill='none' stroke='" + EMAS + "' stroke-width='1.6' stroke-dasharray='1 5' stroke-linecap='round'/>" +
        "<path d='M48 61A12 12 0 0 1 72 61Z' fill='" + MERAH + "'/><path d='M48 61A12 12 0 0 0 72 61Z' fill='" + PUTIH + "'/><circle cx='60' cy='61' r='12' fill='none' stroke='" + EMAS + "' stroke-width='1.6'/>" + s;
    },
    // Hari Kesaktian Pancasila: bintang bercahaya di atas perisai
    kesaktian: function () {
      var g = grad(["#fff0c4", EMAS, "#d9983a"]), p = grad(["#1b4d75", "#0a2338"]);
      return g.def + p.def + "<g transform='translate(60 52)'><path d='" + sinarGaris(42, 54, 24, 0, Math.PI * 23 / 12) + "' stroke='" + EMAS + "' stroke-opacity='.75' stroke-width='2' stroke-linecap='round'/></g>" +
        "<path d='M26 24Q44 26 60 16Q76 26 94 24V58Q94 86 60 104Q26 86 26 58Z' fill='" + p.url + "' stroke='" + EMAS + "' stroke-width='2.6' stroke-linejoin='round'/>" +
        "<path d='M33 68Q34 84 60 96Q86 84 87 68Z' fill='" + PUTIH + "'/><path d='M32.4 60Q32.6 64 33 68H87Q87.4 64 87.6 60Z' fill='" + MERAH + "'/><path transform='translate(60 45)' d='" + bintang5(21) + "' fill='" + g.url + "' stroke='#8a5208' stroke-width='1' stroke-linejoin='round'/>";
    },
    // Hari Sumpah Pemuda: tiga pemuda bergandeng tangan di depan bendera
    "sumpah-pemuda": function () {
      return "<path d='M60 4V60' stroke='#e9d3a0' stroke-width='2.4' stroke-linecap='round'/><g class='ta-kibar'><path d='M61 6C72 1 82 11 94 7C102 4 108 5 114 7V19C108 17 102 16 94 19C82 23 72 13 61 18Z' fill='" + MERAH + "'/><path d='M61 18C72 13 82 23 94 19C102 16 108 17 114 19V31C108 29 102 28 94 31C82 35 72 25 61 30Z' fill='" + PUTIH + "'/></g>" +
        orang(24, 82, .98, "#e0a040", MERAH) + orang(96, 82, .98, "#e0a040", MERAH) + orang(60, 80, 1.1, "#ffe3a3", PUTIH) + "<path d='M6 109H114' stroke='" + EMAS + "' stroke-width='2.4' stroke-linecap='round'/>";
    },
    // Hari Pahlawan: Tugu Pahlawan dalam lingkaran daun
    pahlawan: function () {
      var g = grad(["#fffdf6", "#e6d3a4"], "x1='0' y1='0' x2='1' y2='0'"), d = "";
      for (var i = 0; i < 9; i++) for (var k = -1; k < 2; k += 2) { var a = Math.PI / 2 + k * (.35 + i * .27), x = 60 + Math.cos(a) * 46, y = 58 + Math.sin(a) * 46;
        d += "<ellipse transform='translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (a * 180 / Math.PI + (k > 0 ? 62 : 118)).toFixed(0) + ")' rx='9.5' ry='4' fill='" + (i % 2 ? "#e0a040" : EMAS) + "'/>"; }
      return g.def + d + "<path d='M60 6L64 16L69 88H51L56 16Z' fill='" + g.url + "' stroke='#c98a2e' stroke-width='1.2' stroke-linejoin='round'/><path d='M58.6 20L56.4 86M61.4 20L63.6 86' stroke='#c9ae74' stroke-width='1'/>" +
        "<path d='M42 88H78V93H42ZM36 93H84V99H36Z' fill='" + g.url + "' stroke='#c98a2e' stroke-width='1.2'/><path d='M46 107Q60 101 74 107L70 115L60 111L50 115Z' fill='" + MERAH + "'/>";
    },
    // Kemerdekaan: Monas dengan api emas
    kemerdekaan: function () {
      var g = grad(["#fffdf6", "#dcc692"], "x1='0' y1='0' x2='1' y2='0'"), a = grad(["#fff0c4", EMAS, "#e58b3a"]);
      return g.def + a.def + "<path d='M22 86C26 74 34 80 44 76V84C34 88 26 82 22 94Z' fill='" + MERAH + "'/><path d='M22 94C26 82 34 88 44 84V92C34 96 26 90 22 102Z' fill='" + PUTIH + "'/><path d='M22 82V114M98 82V114' stroke='#e9d3a0' stroke-width='2'/><path d='M98 86C94 74 86 80 76 76V84C86 88 94 82 98 94Z' fill='" + MERAH + "'/><path d='M98 94C94 82 86 88 76 84V92C86 96 94 90 98 102Z' fill='" + PUTIH + "'/>" +
        "<path d='M60 2C70 10 71 17 67 22H53C49 17 52 12 60 2Z' fill='" + a.url + "'/><path d='M50 22H70L68 27H52Z' fill='" + EMAS + "'/><path d='M55 27H65L68 80H52Z' fill='" + g.url + "' stroke='#c98a2e' stroke-width='1.1'/>" +
        "<path d='M30 78Q60 92 90 78L82 92H38Z' fill='" + g.url + "' stroke='#c98a2e' stroke-width='1.3' stroke-linejoin='round'/><path d='M46 92H74V108H46ZM38 108H82V114H38Z' fill='" + g.url + "' stroke='#c98a2e' stroke-width='1.2'/>";
    }
  };
  function lambang(id, sisi) { return svg("0 0 120 118", LAMBANG[id](), sisi, Math.round(sisi * 118 / 120)); }

  var BUTIR = {
    kemerdekaan: function () { return butiran({ jenis: "kembang", warna: [EMAS, "#ff6a5e", "#fff", "#ffe3a3"] }); },
    pahlawan: function () { return butiran({ jenis: "gugur", bentuk: "kelopak", luas: 13000, batas: 30, ukuran: [3, 5], warna: [MERAH, PUTIH, "#f4b9b4"] }); }
  };
  /* ---------- Lambang hari besar lain (dulu berbagi ornamen yang sama) ---------- */
  function kelopak6(x, y, s, w) { var p = ""; for (var i = 0; i < 6; i++) p += "<ellipse transform='rotate(" + i * 60 + ")' cy='-9' rx='4.6' ry='8.4' fill='" + (w || PUTIH) + "' stroke='#d9cfae' stroke-width='.7'/>"; return "<g transform='translate(" + x + " " + y + ") scale(" + s + ")'>" + p + "<circle r='3' fill='" + EMAS + "'/></g>"; }
  function gigi(x, y, r, n, isi) { var p = ""; for (var i = 0; i < n * 4; i++) p += (i ? "L" : "M") + kutub(i % 4 < 2 ? r : r * .82, i * Math.PI / (n * 2)); return "<path transform='translate(" + x + " " + y + ")' fill-rule='evenodd' d='" + p + "ZM" + r * .5 + " 0A" + r * .5 + " " + r * .5 + " 0 1 0 " + -r * .5 + " 0A" + r * .5 + " " + r * .5 + " 0 1 0 " + r * .5 + " 0Z' " + isi + "/>"; }

  // Hari Buruh: helm proyek di depan roda gigi, kunci dan palu bersilang
  LAMBANG.buruh = function () {
    var g = grad(["#ffe9b0", EMAS, "#e0912f"]);
    return g.def + gigi(60, 58, 54, 14, "fill='#1b4d75' stroke='" + EMAS + "' stroke-width='1.8' stroke-linejoin='round'") +
      "<g stroke-linecap='round'><path d='M28 108L86 62' stroke='#c98a3e' stroke-width='7'/><path d='M92 108L36 62' stroke='#cfdbe4' stroke-width='7'/></g><path d='M78 58L88 48L100 62L90 72Z' fill='#cfdbe4' stroke='#7d93a5' stroke-width='1'/><path d='M24 66A13 13 0 0 1 28 48L34 56L41 53L42 45A13 13 0 0 1 44 64Z' fill='#cfdbe4' stroke='#7d93a5' stroke-width='1'/>" +
      "<path d='M26 58C26 34 40 22 60 22S94 34 94 58Z' fill='" + g.url + "' stroke='#a86a1c' stroke-width='1.4'/><path d='M52 23H68V44H52Z' fill='#fff0c4' stroke='#a86a1c' stroke-width='1.2'/><path d='M18 57H102Q104 66 96 66H24Q16 66 18 57Z' fill='#ffe3a3' stroke='#a86a1c' stroke-width='1.4'/>";
  };
  // Korpri: gedung pelayanan berpilar dengan tunas di atasnya
  LAMBANG.korpri = function () {
    var g = grad(["#fffdf6", "#ecd9ab"]), d = grad(["#b8d98a", "#5f9465"]), p = "";
    for (var i = 0; i < 5; i++) p += "<path d='M" + (27 + i * 14.5) + " 66h8v30h-8Z' fill='" + g.url + "' stroke='#c98a2e' stroke-width='1.1'/>";
    return g.def + d.def + "<path d='M60 34V12' stroke='#5f9465' stroke-width='3' stroke-linecap='round'/><path d='M60 22C44 22 38 12 38 4C52 2 60 10 60 22ZM60 26C76 26 84 16 84 8C70 6 60 14 60 26Z' fill='" + d.url + "' stroke='#3f6e48' stroke-width='1'/>" +
      "<path d='M60 32L104 58H16Z' fill='" + EMAS + "' stroke='#a86a1c' stroke-width='1.4' stroke-linejoin='round'/><circle cx='60' cy='48' r='5.5' fill='#1b4d75'/><path d='M18 58H102V66H18Z' fill='" + g.url + "' stroke='#c98a2e' stroke-width='1.2'/>" + p +
      "<path d='M18 96H102V102H18Z' fill='" + g.url + "' stroke='#c98a2e' stroke-width='1.2'/><path d='M12 102H108V106H12Z' fill='" + MERAH + "'/><path d='M12 106H108V110H12Z' fill='" + PUTIH + "'/>";
  };
  // Hari Kartini: perempuan berkebaya dan bersanggul dalam bingkai lonjong berhias melati
  LAMBANG.kartini = function () {
    var g = grad(["#1b4d75", "#0a2338"]), k = grad(["#e8737f", "#a8324a"]);
    return g.def + k.def + "<ellipse cx='60' cy='58' rx='42' ry='52' fill='" + g.url + "' stroke='" + EMAS + "' stroke-width='3'/><ellipse cx='60' cy='58' rx='37' ry='47' fill='none' stroke='" + EMAS + "' stroke-opacity='.6' stroke-width='1'/>" +
      "<circle cx='74' cy='34' r='11' fill='#2b1a14'/><path d='M44 44C42 22 78 20 76 46C76 58 70 62 60 62S44 56 44 44Z' fill='#2b1a14'/><path d='M48 44C54 42 62 36 66 32C72 36 73 42 72 48C71 58 66 64 60 64S48 56 48 44Z' fill='#f2c79d'/><path d='M55 60V70Q60 75 66 70V60Z' fill='#e8b98c'/>" +
      "<path d='M29 92C32 76 44 73 55 69L60 84L66 69C76 73 88 76 91 92Q78 109 60 110Q42 109 29 92Z' fill='" + k.url + "' stroke='#ffe3a3' stroke-width='1'/><path d='M55 69L60 92L66 69' fill='none' stroke='#ffe3a3' stroke-width='1.6'/><circle cx='60' cy='90' r='2.6' fill='" + EMAS + "'/>" + kelopak6(84, 30, .42) + kelopak6(20, 92, .82) + kelopak6(35, 106, .6) + kelopak6(100, 92, .82) + kelopak6(86, 107, .6);
  };
  // Hari Pelanggan Nasional: balon percakapan tersenyum dengan lima bintang
  LAMBANG.harpelnas = function () {
    var g = grad(["#fff6de", "#f3cf86"]), s = "";
    for (var i = 0; i < 5; i++) s += "<path transform='translate(" + (20 + i * 20) + " " + (104 - (i % 4 ? 3 : 0)) + ")' d='" + bintang5(9) + "' fill='" + EMAS + "' stroke='#a86a1c' stroke-width='.8'/>";
    return g.def + "<path d='M72 20H100Q112 20 112 32V56Q112 68 102 68V80L90 68H72Z' fill='#1b4d75' stroke='" + EMAS + "' stroke-width='1.8'/><path d='M84 38H102M84 48H98' stroke='#ffe3a3' stroke-width='2.4' stroke-linecap='round'/>" +
      "<path d='M22 6H74Q88 6 88 20V58Q88 72 74 72H44L28 88V72H22Q8 72 8 58V20Q8 6 22 6Z' fill='" + g.url + "' stroke='#c98a2e' stroke-width='1.6' stroke-linejoin='round'/><circle cx='36' cy='32' r='4' fill='#0f3554'/><circle cx='60' cy='32' r='4' fill='#0f3554'/><path d='M30 46Q48 64 66 46' fill='none' stroke='#0f3554' stroke-width='4' stroke-linecap='round'/>" + s;
  };
  // Wafat Yesus Kristus: salib di bukit saat senja, tanpa butiran bergerak
  LAMBANG.wafat = function () {
    var g = grad(["#ffe3a3", "#c98a3e"]), l = grad(["rgba(255,210,122,.05)", "rgba(229,139,58,.55)"]);
    return g.def + l.def + "<circle cx='60' cy='70' r='46' fill='" + l.url + "'/><path d='M55 10H65V36H86V46H65V94H55V46H34V36H55Z' fill='" + g.url + "' stroke='#8a5208' stroke-width='1.2' stroke-linejoin='round'/><path d='M36 41Q46 56 60 45Q74 56 84 41L86 62Q80 52 76 53Q68 62 60 56Q52 62 44 53Q40 52 34 62Z' fill='" + PUTIH + "' opacity='.92'/>" +
      "<path d='M4 108Q30 80 60 86Q92 80 116 108Z' fill='#0a2338' stroke='" + EMAS + "' stroke-width='1.6'/>";
  };
  // Paskah: bunga lili di depan matahari terbit
  LAMBANG.paskah = function () {
    var g = grad(["#fff0c4", EMAS, "#f0a050"]), p = grad(["#ffffff", "#f3ead2"]);
    function lili(x, y, r, s) { return "<g transform='translate(" + x + " " + y + ") rotate(" + r + ") scale(" + s + ")'><path d='M0 26C-4 14-10 6-20-4C-12-6-8-4-5 0C-6-10-4-18 0-24C4-18 6-10 5 0C8-4 12-6 20-4C10 6 4 14 0 26Z' fill='" + p.url + "' stroke='#cdbf94' stroke-width='1.2' stroke-linejoin='round'/><path d='M0 14V-6M0 10L-5-2M0 10L5-2' stroke='#e0a040' stroke-width='1.6' stroke-linecap='round'/></g>"; }
    return g.def + p.def + "<g transform='translate(60 62)'><path d='" + sinarGaris(38, 56, 24, 0, Math.PI * 23 / 12) + "' stroke='" + EMAS + "' stroke-width='2.6' stroke-linecap='round'/><circle r='32' fill='" + g.url + "'/></g>" +
      "<path d='M60 114Q60 90 60 72M60 112Q48 98 36 84M60 112Q72 98 84 84' fill='none' stroke='#4f8a58' stroke-width='3' stroke-linecap='round'/><path d='M60 112Q34 112 22 94Q44 92 60 112ZM60 112Q86 112 98 94Q76 92 60 112Z' fill='#6fa36b' stroke='#3f6e48' stroke-width='1'/>" + lili(60, 48, 0, 1.15) + lili(30, 66, -28, .95) + lili(90, 66, 28, .95);
  };
  // Kenaikan Yesus Kristus: merpati naik menembus awan bercahaya
  LAMBANG.kenaikan = function () {
    var g = grad(["#ffffff", "#d3e2ee"]), c = grad(["rgba(255,240,196,.75)", "rgba(255,210,122,0)"]);
    return g.def + c.def + "<path d='M60 0L20 96H44L58 0ZM60 0L52 96H70L62 0ZM62 0L78 96H102Z' fill='" + c.url + "'/><g transform='translate(21 12) scale(.86)'>" + ORNAMEN.merpati().replace(/<svg[^>]*>|<\/svg>/g, "") + "</g>" +
      "<path d='M16 112C2 112 2 92 18 92C20 78 42 76 48 88C58 78 76 82 76 92C84 84 102 88 100 98C116 98 114 112 102 112Z' fill='" + g.url + "' stroke='#a9c0d2' stroke-width='1.4'/>";
  };
  // Iduladha: Ka'bah di bawah bulan sabit
  LAMBANG.iduladha = function () {
    var k = grad(["#2b2f36", "#0c0f14"]), g = grad(["#ffe9b0", EMAS, "#c98a2e"]);
    return k.def + g.def + "<g transform='translate(88 24) rotate(-14) scale(.52)'><path d='M30.5 15A34 34 0 1 1 6.3-33.4A28 28 0 1 0 30.5 15Z' fill='" + g.url + "'/></g><path d='M22 44L64 54V108L22 96Z' fill='" + k.url + "' stroke='" + EMAS + "' stroke-width='1.2' stroke-linejoin='round'/><path d='M64 54L100 44V96L64 108Z' fill='#15181e' stroke='" + EMAS + "' stroke-width='1.2' stroke-linejoin='round'/><path d='M22 44L58 36L100 44L64 54Z' fill='#3a3f48' stroke='" + EMAS + "' stroke-width='1.2' stroke-linejoin='round'/>" +
      "<path d='M22 56L64 66V74L22 64ZM64 66L100 56V64L64 74Z' fill='" + g.url + "'/><path d='M76 78L88 75V101L76 104.4Z' fill='" + g.url + "' stroke='#8a5208' stroke-width='.8'/><path d='M8 104L64 116L114 102' fill='none' stroke='" + EMAS + "' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/>";
  };
  // Maulid Nabi: kubah hijau dan menara, diapit lentera
  LAMBANG.maulid = function () {
    var h = grad(["#8fc79a", "#3f8a5c", "#235c3f"]), g = grad(["#fffdf6", "#e6d3a4"]);
    return h.def + g.def + "<path d='M88 110V44H102V110ZM85 44H105V38H85ZM90 38V22H100V38ZM88 22Q95 4 102 22Z' fill='" + g.url + "' stroke='#c98a2e' stroke-width='1.2' stroke-linejoin='round'/><path d='M95 11V3' stroke='" + EMAS + "' stroke-width='1.6'/>" +
      "<path d='M18 66C10 44 34 38 46 18C58 38 82 44 74 66Z' fill='" + h.url + "' stroke='#1d4a33' stroke-width='1.2'/><path d='M46 18V10' stroke='" + EMAS + "' stroke-width='1.8'/><path d='M50 7A5 5 0 1 1 46.6 0A4 4 0 1 0 50 7Z' fill='" + EMAS + "'/><path d='M16 66H76V74H16ZM12 74H80V110H12Z' fill='" + g.url + "' stroke='#c98a2e' stroke-width='1.2'/>" +
      "<path d='M38 110V92Q38 82 46 78Q54 82 54 92V110ZM18 106V92Q18 86 24 83Q30 86 30 92V106ZM62 106V92Q62 86 68 83Q74 86 74 92V106Z' fill='#1b4d75' stroke='#c98a2e' stroke-width='1'/><path d='M6 113H112' stroke='" + EMAS + "' stroke-width='2.4' stroke-linecap='round'/>";
  };
  // Isra Mikraj: Kubah Sakhrah dengan jejak bintang yang naik ke bulan
  LAMBANG.isra = function () {
    var g = grad(["#fff0c4", EMAS, "#d18a30"]), b = grad(["#3f86b8", "#1b4d75"]);
    return g.def + b.def + "<g transform='translate(94 22) rotate(-12) scale(.5)'><path d='M30.5 15A34 34 0 1 1 6.3-33.4A28 28 0 1 0 30.5 15Z' fill='" + g.url + "'/></g>" + bintangKecil(24, 36, 5, "#fff0c4") + bintangKecil(38, 20, 6.5, "#fff0c4") + bintangKecil(58, 10, 8, "#fff0c4") +
      "<path d='M34 70C32 44 48 38 58 34C68 38 84 44 82 70Z' fill='" + g.url + "' stroke='#a86a1c' stroke-width='1.2'/><path d='M58 34V25' stroke='" + EMAS + "' stroke-width='2'/><path d='M34 70H82V80H34ZM14 84L34 80H82L102 84V110H14Z' fill='" + b.url + "' stroke='" + EMAS + "' stroke-width='1.4' stroke-linejoin='round'/><path d='M34 80V110M82 80V110' stroke='" + EMAS + "' stroke-width='1.2'/>" +
      "<path d='M50 110V98Q50 90 58 88Q66 90 66 98V110ZM20 106V97Q20 92 25 91Q30 93 30 97V106ZM86 106V97Q86 93 91 91Q96 92 96 97V106ZM38 104V97Q41 91 44 97V104ZM72 104V97Q75 91 78 97V104Z' fill='#ffe3a3' stroke='#a86a1c' stroke-width='.9'/><path d='M6 113H110' stroke='" + EMAS + "' stroke-width='2.4' stroke-linecap='round'/>";
  };
  // Tahun Baru Islam: hijrah, bulan sabit di atas gurun dan jejak langkah
  LAMBANG.muharam = function () {
    var g = grad(["#fff0c4", EMAS, "#e0a040"]), p = grad(["#e9b764", "#a8692a"]), q = grad(["#ffd98f", "#c98a3e"]);
    return g.def + p.def + q.def + "<g transform='translate(66 38) rotate(-16) scale(1.02)'><path d='M30.5 15A34 34 0 1 1 6.3-33.4A28 28 0 1 0 30.5 15Z' fill='" + g.url + "'/></g>" + bintangKecil(80, 28, 9, "#fff0c4") + bintangKecil(18, 22, 5, "#fff0c4") + bintangKecil(108, 56, 5, "#fff0c4") +
      "<path d='M2 100Q28 70 60 82T118 84V112H2Z' fill='" + p.url + "'/><path d='M2 112Q40 86 78 98T118 100V114H2Z' fill='" + q.url + "'/><path d='M20 107h5M31 102.6h5M43 100h5M55 99h5M67 98.4h5' stroke='#8a5208' stroke-width='2.6' stroke-linecap='round'/>" +
      "<g transform='translate(96 84)' stroke='#4f8a58' stroke-width='2.6' fill='none' stroke-linecap='round'><path d='M0 0Q3-12 0-24' stroke='#7c4a16'/><path d='M0-24Q-8-32-16-25M0-24Q-9-26-14-16M0-24Q8-32 16-25M0-24Q9-26 14-16'/></g>";
  };
  // HUT Kota Jakarta: sepasang ondel-ondel di antara kembang api
  function kembangKelapa(garis) {   // hiasan kepala: tangkai melengkung berujung warna
    var s = "", w = [MERAH, EMAS, "#5fae7a", "#8cc3f0", MERAH, EMAS, "#5fae7a"], i, a, x, y;
    for (i = 0; i < 7; i++) { a = -Math.PI / 2 + (i - 3) * .36; x = (Math.cos(a) * 27).toFixed(1); y = (Math.sin(a) * 25 - 12).toFixed(1);
      s += "<path d='M" + (Math.cos(a) * 9).toFixed(1) + " -20L" + x + " " + y + "'" + (garis ? "" : " stroke='" + w[i] + "' stroke-width='1.8'") + "/><circle cx='" + x + "' cy='" + y + "' r='2.6'" + (garis ? "" : " fill='" + w[i] + "'") + "/>"; }
    return s;
  }
  LAMBANG.jakarta = function () {
    function ondel(x, muka, baju, selempang, kumis) { return "<g transform='translate(" + x + " 58)' stroke-linecap='round'>" + kembangKelapa() +
      "<path d='M-14 6Q-24 12-25 34L-23 54H23L25 34Q24 12 14 6Z' fill='" + baju + "' stroke='" + EMAS + "' stroke-width='1.2'/><path d='M-15 8L16 48L22 42L-8 5Z' fill='" + selempang + "'/>" +
      "<path d='M-13-10Q-13-21 0-21T13-10V-2Q12 11 0 12Q-12 11-13-2Z' fill='" + muka + "' stroke='#5a2f10' stroke-width='1'/><path d='M-14-10Q0-19 14-10L13-17Q0-26-13-17Z' fill='" + EMAS + "' stroke='#a86a1c' stroke-width='.8'/>" +
      "<circle cx='-5.4' cy='-4' r='2.8' fill='#fff'/><circle cx='5.4' cy='-4' r='2.8' fill='#fff'/><circle cx='-5.4' cy='-4' r='1.4' fill='#1a1a1a'/><circle cx='5.4' cy='-4' r='1.4' fill='#1a1a1a'/>" +
      (kumis ? "<path d='M-7 3.4Q-3 1 0 3Q3 1 7 3.4' stroke='#1a1a1a' stroke-width='2' fill='none'/>" : "") + "<path d='M-3.6 6.6Q0 9 3.6 6.6' stroke='" + (kumis ? "#fff" : MERAH) + "' stroke-width='1.8' fill='none'/></g>"; }
    return "<g transform='translate(60 16)'><path d='" + sinarGaris(5, 14, 12, 0, Math.PI * 11 / 6) + "' stroke='" + EMAS + "' stroke-width='2' stroke-linecap='round'/></g>" +
      ondel(32, "#c9382f", "#1f6b52", EMAS, true) + ondel(88, "#fdf3e4", "#c23a5a", "#ffe3a3", false) + "<path d='M4 114H116' stroke='" + EMAS + "' stroke-width='2.4' stroke-linecap='round'/>";
  };
  BUTIR.jakarta = function () { return butiran({ jenis: "kembang", warna: [EMAS, "#8cc3f0", "#ffe3a3"] }); };
  BUTIR.kartini = function () { return butiran({ jenis: "gugur", bentuk: "kelopak", luas: 15000, batas: 26, ukuran: [3, 5], warna: [PUTIH, "#f4ecd2"] }); };
  BUTIR.wafat = function () { return function () { return function () {}; }; };

  // Tahun Baru: jam menunjuk tengah malam di antara kembang api
  LAMBANG["kembang-api"] = function () {
    var g = grad(["#fffdf6", "#ecd9ab"]), t = "";
    for (var i = 0; i < 12; i++) t += "M" + kutub(27, i * Math.PI / 6) + "L" + kutub(i % 3 ? 30 : 24, i * Math.PI / 6);
    function l(x, y, r, w) { return "<path transform='translate(" + x + " " + y + ")' d='" + sinarGaris(r * .35, r, 12, 0, Math.PI * 11 / 6) + "' stroke='" + w + "' stroke-width='2.4' stroke-linecap='round'/>"; }
    return g.def + l(20, 24, 18, "#8cc3f0") + l(100, 20, 17, "#ff8a6a") + l(104, 94, 14, EMAS) + l(17, 92, 14, "#ff8a6a") + "<g transform='translate(60 62)'><circle r='38' fill='" + EMAS + "' stroke='#a86a1c' stroke-width='1.4'/><circle r='32' fill='" + g.url + "' stroke='#c98a2e' stroke-width='1.2'/><path d='" + t + "' stroke='#0f3554' stroke-width='2.4' stroke-linecap='round'/><path d='M0 0L-7-15M0 0V-23' stroke='#0f3554' stroke-width='4' stroke-linecap='round'/><circle r='3.6' fill='" + MERAH + "'/></g>";
  };
  // Nyepi: candi bentar di bawah langit berbintang yang hening
  LAMBANG.hening = function () {
    var g = grad(["#ffe9b0", "#c98a3e"]), k = grad(["#1b4d75", "#0a2338"]);
    function s(c) { return "<path transform='" + c + "' d='M52 108V34L46 30V24L40 28V38L34 40V52L27 54V68L20 70V88L12 90V108Z' fill='" + g.url + "' stroke='#8a5208' stroke-width='1.4' stroke-linejoin='round'/><path transform='" + c + "' d='M52 46H42M52 60H34M52 76H27M52 92H18' stroke='#8a5208' stroke-width='1.6'/>"; }
    return g.def + k.def + "<circle cx='60' cy='58' r='52' fill='" + k.url + "' stroke='" + EMAS + "' stroke-width='2'/>" + bintangKecil(60, 24, 9, "#fff0c4") + bintangKecil(30, 28, 4.5, "#fff0c4") + bintangKecil(90, 28, 4.5, "#fff0c4") + bintangKecil(24, 48, 3.5, "#fff0c4") + bintangKecil(97, 48, 3.5, "#fff0c4") + s("") + s("matrix(-1 0 0 1 120 0)") + "<path d='M4 111H116' stroke='" + EMAS + "' stroke-width='2.6' stroke-linecap='round'/>";
  };
  // Hari Batik: canting di atas kain kawung
  LAMBANG.batik = function () {
    var g = grad(["#ffe9b0", EMAS, "#b87a24"]), s = "", x, y;
    for (x = 0; x < 3; x++) for (y = 0; y < 3; y++) s += "<g transform='translate(" + (32 + x * 28) + " " + (32 + y * 28) + ")'>" + [45, 135, 225, 315].map(function (a) { return "<ellipse transform='rotate(" + a + ")' cx='10' rx='8.4' ry='4.4' fill='#ffe3a3'/><ellipse transform='rotate(" + a + ")' cx='10' rx='3.6' ry='1.2' fill='#7c4a16'/>"; }).join("") + "<circle r='1.8' fill='#ffe3a3'/></g>";
    return g.def + "<g transform='rotate(-8 60 60)'><rect x='14' y='14' width='92' height='92' rx='7' fill='#7c3f16' stroke='" + EMAS + "' stroke-width='2.6'/>" + s + "</g>" +
      "<path d='M112 6L74 58' stroke='#5a2f10' stroke-width='9' stroke-linecap='round'/><path d='M112 6L74 58' stroke='#c98a3e' stroke-width='5' stroke-linecap='round'/><path d='M78 48Q88 56 80 68Q68 78 58 70Q52 62 60 54Q68 46 78 48Z' fill='" + g.url + "' stroke='#5a2f10' stroke-width='1.8'/><path d='M58 68Q48 72 48 84' fill='none' stroke='#5a2f10' stroke-width='5' stroke-linecap='round'/><path d='M58 68Q48 72 48 84' fill='none' stroke='" + EMAS + "' stroke-width='2.6' stroke-linecap='round'/><circle cx='48' cy='91' r='2.8' fill='#5a2f10'/>";
  };
  BUTIR["kembang-api"] = function () { return butiran({ jenis: "kembang", warna: [EMAS, "#ff9d6b", "#9fd2ff", "#ffe3a3"] }); };
  BUTIR.hening = BUTIR.wafat;

  /* ---------- Hiasan perayaan pada garis kota ----------
     Gambar kota (desain/kota.svg) tetap utuh. Tiap acara hanya menambah dua lapis hiasan di koordinat yang sama
     (lebar 1600, garis tanah di y = 220, diulang ke samping bersama kotanya): "belakang" tertutup gedung, "depan" menempel
     pada gedung, tiang, dan tepi jalan. Di HP hanya x = 506 sampai 1094 yang terlihat, jadi hiasan pokok ditaruh di sana.
     @e adalah emas dan @b warna tanah; keduanya diganti menurut mode terang atau gelap. */
  var KAWAT = [[132, 104, 254, 130, 14], [276, 130, 388, 134, 14], [505, 138, 546, 130, 6], [558, 130, 638, 96, 8], [732, 118, 814, 66, 10],
    [826, 66, 1084, 108, 10], [1097, 108, 1160, 84, 8], [1318, 132, 1360, 162, 4], [1422, 162, 1487, 106, 8]];
  var ATAP = [[60, 124], [420, 92], [484, 134], [660, 46], [712, 116], [1240, 110], [1292, 128], [1510, 100]];
  function taruh(x, y, s, isi) { return "<g transform='translate(" + x + " " + y + ") scale(" + s + ")' stroke-width='" + (2 / Math.abs(s)).toFixed(2) + "'>" + isi + "</g>"; }
  function deret(d, f) { return d.map(function (p, i) { return f(p, i); }).join(""); }
  // Tali melengkung di antara gedung dengan benda yang bergantung; benda digambar dari titik gantungnya (0,0).
  function untai(jarak, benda) {
    var n = 0;
    return deret(KAWAT, function (k) {
      var L = k[2] - k[0], m = Math.max(1, Math.round(L / jarak) - 1), s = "<path fill='none' stroke-width='1.2' d='M" + k[0] + " " + k[1] + "Q" + (k[0] + L / 2) + " " + ((k[1] + k[3]) / 2 + 2 * k[4]) + " " + k[2] + " " + k[3] + "'/>";
      for (var i = 1; i <= m; i++) { var t = i / (m + 1), y = (1 - t) * (1 - t) * k[1] + 2 * t * (1 - t) * ((k[1] + k[3]) / 2 + 2 * k[4]) + t * t * k[3]; s += "<g transform='translate(" + (k[0] + L * t).toFixed(1) + " " + y.toFixed(1) + ")'>" + benda(n++) + "</g>"; }
      return s;
    });
  }
  function segitiga(w) { return function (i) { return "<path d='M-6 0H6L0 13Z' stroke-width='1' fill='" + w[i % w.length] + "'/>"; }; }
  function lampu(w) { return function (i) { return "<circle cy='4' r='3.4' stroke-width='1' fill='" + w[i % w.length] + "'/>"; }; }
  function bendera(x, y) { return "<path fill='none' d='M" + x + " " + y + "v-34'/><path stroke-width='1' fill='" + MERAH + "' d='M" + x + " " + (y - 34) + "q6-3 12 0t12 0v8q-6 3-12 0t-12 0z'/><path stroke-width='1' fill='#fff' d='M" + x + " " + (y - 26) + "q6-3 12 0t12 0v8q-6 3-12 0t-12 0z'/>"; }
  function benderaAtap() { return deret(ATAP, function (a) { return bendera(a[0], a[1]); }); }
  function burung(x, y) { return "<path fill='none' d='M" + x + " " + y + "q6-7 11 0q5-7 11 0'/>"; }
  function sabit(x, y, s) { return taruh(x, y, s, "<path fill='" + EMAS + "' d='M8-22A23 23 0 1 0 20 12A18 18 0 0 1 8-22Z'/>"); }
  function bintang(d) { return deret(d, function (p) { return "<path transform='translate(" + p[0] + " " + p[1] + ") scale(" + (p[2] || 1) + ")' stroke='none' fill='@e' d='M0-8Q1.4-1.4 8 0Q1.4 1.4 0 8Q-1.4 1.4-8 0Q-1.4-1.4 0-8Z'/>"; }); }
  function awan(x, y, s) { return taruh(x, y, s, "<path d='M-34 12H34C46 12 46-4 33-4C32-16 16-18 11-10C6-24-18-22-18-7C-34-12-46 8-34 12Z'/>"); }
  function letup(x, y, r, w) { return "<path transform='translate(" + x + " " + y + ")' fill='none' stroke='" + (w || "@e") + "' d='" + sinarGaris(r * .35, r, 16, 0, Math.PI * 15 / 8) + "'/>"; }
  function figur(x, h, tipe, tangan) {   // tipe: 0 peci, 1 ikat kepala, 2 berkerudung, 3 bersanggul
    return taruh(x, 220, h / 62, "<path fill='none' d='" + (tangan || "") + "'/><circle cy='-54' r='6.5'/>" + ["<path fill='@e' d='M-7-57V-62H7V-57Z'/>", "<path fill='@e' d='M-7-57Q0-64 7-57L6-54Q0-60-6-54Z'/>", "<path d='M-6-52Q-11-44-8-39H8Q11-44 6-52'/>", "<circle cx='7' cy='-58' r='3.4' fill='@e'/>"][tipe] +
      (tipe > 1 ? "<path d='M-7-45Q0-49 7-45L13-4H-13Z'/>" : "<path d='M-8-46Q0-49 8-46L7-22L8 0H2L0-19L-2 0H-8L-7-22Z'/>"));
  }
  function nyiur(x, h) { return "<g fill='none' transform='translate(" + x + " 220)'><path d='M0 0Q7 " + -h / 2 + " 3 " + -h + "M3 " + -h + "q-9-13-22-4M3 " + -h + "q-15-4-20 10M3 " + -h + "q9-13 22-4M3 " + -h + "q15-4 20 10M3 " + -h + "q-2-12-9-17'/></g>"; }
  function unta(x) { return taruh(x, 220, 1, "<path d='M-22-22Q-20-30-13-30Q-8-44 0-31Q7-46 13-29Q21-28 23-40L24-48H33L34-43H29Q29-20 17-18V0M12-18V0M-13-18V0M-19-20V0M-13-18H14'/>"); }
  function domba(x) { return taruh(x, 220, 1.25, "<path d='M-9-8V0M-5-7V0M6-7V0M10-8V0M-13-8Q-18-13-12-17Q-11-24-4-21Q1-26 6-21Q13-23 13-16Q17-10 11-8Q0-5-13-8Z'/><path fill='@e' d='M12-19L20-17Q22-13 18-11L13-13Z'/>"); }
  function lentera(w) { return function () { return "<path d='M0 0V4M-4 9Q0 1 4 9L7 15L4 23H-4L-7 15Z' stroke-width='1.3' fill='" + w + "'/>"; }; }
  function bedug(x) { return taruh(x, 220, 1, "<path d='M-24 0L-17-16H17L24 0'/><path d='M-16-46H16Q23-43 23-30T16-14H-16Z' fill='#a8562a'/><ellipse cx='-16' cy='-30' rx='7' ry='16' fill='#fff0c4'/>"); }
  // Katedral Jakarta: dua menara runcing di samping Istiqlal, menempati ruang di antara Monas dan masjid.
  function katedral() { return taruh(906, 220, 1, "<path d='M-32 0V-54H32V0ZM-12-54L0-72L12-54ZM-32-50V-74L-23-116L-14-74V-50M32-50V-74L23-116L14-74V-50'/><path d='M-32 0V-74H-14V0M32 0V-74H14V0M-23-116V-128M-27-123H-19M23-116V-128M19-123H27M0-72V-82M-3-79H3M-6 0V-16Q0-26 6-16V0' /><circle cy='-42' r='7' fill='" + EMAS + "'/><path fill='none' d='M-23-62V-50M23-62V-50M-23-40V-28M23-40V-28'/>"); }
  function bunga(x, h, w) { return "<path fill='none' d='M" + x + " 220v" + -h + "M" + x + " 214q-8-2-9-9M" + x + " 211q8-2 9-9'/>" + kuntum(x, 220 - h, 1, w); }
  function kuntum(x, y, s, w) { var p = ""; for (var i = 0; i < 5; i++) p += "<circle cx='" + (Math.sin(i * 1.2566) * 5).toFixed(1) + "' cy='" + (-Math.cos(i * 1.2566) * 5).toFixed(1) + "' r='3.6'/>"; return "<g transform='translate(" + x + " " + y + ") scale(" + s + ")' stroke-width='1' fill='" + w + "'>" + p + "<circle r='2.6' fill='@e'/></g>"; }
  function teratai(x, s) { return taruh(x, 220, s, "<path fill='#f3b3c4' d='M0-1C-26 0-34-10-36-20C-26-20-20-16-16-11C-18-20-14-27-9-31C-5-27-3-23 0-19C3-23 5-27 9-31C14-27 18-20 16-11C20-16 26-20 36-20C34-10 26 0 0-1ZM0-1C-11-12-9-28 0-38C9-28 11-12 0-1Z'/>"); }
  function cemara(x, h) { return taruh(x, 220, h / 70, "<path d='M-4 0V-10H4V0'/><path fill='#3f8f68' d='M-23-8L-9-28H-17L-6-46H-12L0-66L12-46H6L17-28H9L23-8Z'/><path stroke='none' fill='" + EMAS + "' d='M0-76L2.6-69L10-69L4-64.6L6-57L0-61.5L-6-57L-4-64.6L-10-69L-2.6-69Z'/><g stroke='none'><circle cx='-6' cy='-16' r='2.6' fill='" + MERAH + "'/><circle cx='8' cy='-18' r='2.6' fill='#fff0c4'/><circle cx='1' cy='-32' r='2.6' fill='" + MERAH + "'/><circle cx='-2' cy='-48' r='2.2' fill='#fff0c4'/></g>"); }
  function penjor(x, k) { return taruh(x, 220, 1, "<path fill='none' d='M0 0C-2-50-2-96 " + 10 * k + "-116C" + 18 * k + "-128 " + 32 * k + "-124 " + 34 * k + "-106V-92'/><path fill='" + EMAS + "' d='M" + 34 * k + "-92l-5 8l5 8l5-8zM" + 34 * k + "-76l-4 7l4 7l4-7z'/><path fill='none' d='M-1-30l-7 7M-1-30l7 7M-1-50l-7 7M-1-50l7 7M0-70l-7 7M0-70l7 7M3-90l-7 7M3-90l7 7'/>"); }
  function koin(x, n) { var s = ""; for (var i = 0; i < n; i++) s += "<path fill='" + EMAS + "' d='M-14 " + -(i * 7 + 1) + "v-6a14 4 0 0 1 28 0v6a14 4 0 0 1-28 0z'/>"; return taruh(x, 218, 1, s + "<ellipse cy='" + -(n * 7) + "' rx='14' ry='4' fill='#fff0c4'/>"); }
  function ondel(x, muka, baju, kumis) {
    return taruh(x, 220, .84, "<g transform='translate(0 -58)'>" + kembangKelapa(true) + "</g><path fill='" + baju + "' d='M-10-50Q-23-45-24 0H24Q23-45 10-50Z'/><path fill='none' d='M-15-46L20-14'/><path fill='" + muka + "' d='M-13-68Q-13-79 0-79T13-68V-59Q12-46 0-45Q-12-46-13-59Z'/><path fill='" + EMAS + "' d='M-13-70Q0-77 13-70L12-76Q0-84-12-76Z'/><path fill='none' stroke='#33241a' d='M-5-63v1M5-63v1" + (kumis ? "M-7-55Q-3-58 0-55Q3-58 7-55" : "") + "M-3-51Q0-49 3-51'/>");
  }
  function mega(x, y, s) { return taruh(x, y, s, "<path fill='none' d='M0 0L-46 74M0 0L-24 80M0 0V82M0 0L24 80M0 0L46 74' stroke-dasharray='7 6'/>") + awan(x, y + 2, s * 1.1); }
  function lingkarSila(x, y, i) { return taruh(x, y, 1, "<circle r='20' fill='#17486f'/>" + sila(i).replace(/#fff0c4/g, EMAS)); }
  function gelembung(x, y, bintang3) { return taruh(x, y, 1, "<path d='M-26-34H26Q32-34 32-28V-10Q32-4 26-4H4L-6 8V-4H-26Q-32-4-32-10V-28Q-32-34-26-34Z'/>" + (bintang3 ? deret([-17, 0, 17], function (a) { return "<path transform='translate(" + a + " -18)' fill='" + EMAS + "' stroke-width='1' d='" + bintang5(7.5) + "'/>"; }) : "<path fill='none' d='M-9-25v3M9-25v3M-11-16Q0-6 11-16'/>")); }
  var LANGIT_KOTA = [[30, 30], [200, 60, 1.2], [330, 20], [470, 66], [586, 30, 1.2], [740, 24], [900, 6, 1.2], [960, 50, .8], [1060, 28], [1130, 60, 1.2], [1300, 36], [1420, 80, 1.2], [1540, 20]];
  var MERAH_PUTIH = segitiga([MERAH, "#fff"]);

  var HIAS = {
    "kembang-api": function () { return { belakang: letup(230, 40, 44) + letup(330, 70, 24, "#e2674a") + letup(550, 34, 40, "#e2674a") + letup(748, 24, 44) + letup(905, 50, 50, "#4f9ad6") + letup(1010, 40, 30) + letup(1130, 28, 40, "#e2674a") + letup(1370, 50, 46) + letup(1450, 90, 26, "#4f9ad6"),
      depan: untai(18, lampu([EMAS, "#e2674a", "#4f9ad6"])) }; },
    isra: function () { return { belakang: sabit(1040, 22, 1) + bintang([[600, 70, .8], [690, 46], [752, 70, .8], [870, 100, .9], [900, 78, 1.1], [932, 58, 1.3], [970, 42, 1.5]].concat(LANGIT_KOTA.slice(0, 4), LANGIT_KOTA.slice(10))), depan: untai(34, lentera(EMAS)) + nyiur(886, 62) + nyiur(926, 78) + nyiur(620, 58) + nyiur(1138, 66) + nyiur(370, 66) }; },
    lampion: function () { return { belakang: letup(590, 40, 30, "#e2674a") + letup(900, 30, 36) + letup(330, 50, 32) + letup(1400, 60, 36, "#e2674a"),
      depan: untai(30, function () { return "<path d='M0 0V5M0 21V29' /><path stroke-width='1.2' fill='" + MERAH + "' d='M-4 5H4Q11 8 11 13T4 21H-4Q-11 18-11 13T-4 5Z'/><path stroke-width='1' fill='none' d='M-3 5Q-6 13-3 21M3 5Q6 13 3 21'/>"; }) + figur(596, 44, 1, "M-8-42L-18-28M8-42L20-52") + figur(622, 40, 3, "M-7-42L-16-30M7-42L18-32") + taruh(906, 220, 1, "<path d='M-34 0V-52M34 0V-52M-16 0V-52M16 0V-52'/><path fill='" + MERAH + "' d='M-46-50Q-36-54-30-64H30Q36-54 46-50Q40-46 34-48H-34Q-40-46-46-50ZM-28-66Q-20-70-16-78H16Q20-70 28-66Z'/><path d='M-14-46H14V-36H-14Z'/>") }; },
    ramadan: function () { return { belakang: sabit(930, 28, 1.2) + bintang(LANGIT_KOTA), depan: untai(30, lentera(EMAS)) + bedug(906) + figur(606, 42, 0, "M-8-42L-15-26M8-42L15-26") + figur(626, 40, 2) }; },
    ketupat: function () { return { belakang: sabit(930, 26, 1) + bintang(LANGIT_KOTA), depan: untai(32, function () { return "<path d='M0 0V4M-2 26Q-6 31-3 36M2 26Q6 31 3 36' fill='none'/><path stroke-width='1.2' fill='#8dbb4e' d='M0 4L11 15L0 26L-11 15Z'/><path stroke-width='1' stroke='#f4f7d8' fill='none' d='M-5.5 9.500L5.5 20.500M5.5 9.500L-5.5 20.500'/>"; }) +
      figur(880, 46, 0, "M-8-42L-16-28M8-42L18-24") + figur(906, 44, 2) + figur(928, 30, 0, "M-8-42L-16-46M8-42L16-46") + figur(594, 44, 0, "M8-42L19-34") + figur(622, 44, 2, "M-7-42L-18-34") + bedug(1130) }; },
    hening: function () { return { belakang: bintang(LANGIT_KOTA.concat([[610, 80, .8], [860, 60, .8], [940, 90, .8], [1000, 14]])), depan: penjor(590, 1) + penjor(752, -1) + penjor(1128, -1) + penjor(364, 1) + penjor(160, 1) + penjor(1462, -1) +
      deret([1, -1], function (k) { return "<g transform='translate(906 220) scale(" + k + " 1)'><path d='M6 0V-92L12-96V-88L19-84V-72L26-68V-52L33-48V-28L40-24V0Z'/><path fill='none' d='M6-74H19M6-54H26M6-32H33M6-14H40'/></g>"; }) }; },
    wafat: function () { return { belakang: awan(580, 46, 1) + awan(744, 34, .8) + awan(1020, 60, 1) + awan(330, 60, 1) + awan(1410, 70, 1), depan: katedral() + burung(590, 84) + burung(960, 40) + burung(1110, 40) + burung(300, 96) }; },
    paskah: function () { return { belakang: "<g transform='translate(906 150)'><path fill='none' d='" + sinarGaris(76, 128, 19, -Math.PI, 0) + "'/></g>", depan: untai(30, function (i) { return "<path d='M0 0V4'/><path stroke-width='1.2' d='M0 4C6 4 8 12 8 15A8 8 0 0 1-8 15C-8 12-6 4 0 4Z' fill='" + ["#fff0c4", "#f3b3c4", "#a9d3ee"][i % 3] + "'/><path fill='none' stroke-width='1.2' d='M-7 13l3.5 3l3.5-3l3.5 3l3.5-3'/>"; }) + katedral() +
      deret([586, 600, 622, 746, 762, 1120, 1138, 356, 374, 1456, 1470], function (x, i) { return bunga(x, 24 + i % 3 * 7, "#fff"); }) }; },
    kenaikan: function () { return { belakang: mega(906, 6, 1) + mega(586, 40, .7) + awan(740, 40, .8) + awan(1050, 48, 1) + awan(320, 60, 1.1) + awan(1400, 70, 1.1), depan: katedral() + deret([[620, 128, 1], [984, 92, -1], [1130, 60, 1], [330, 104, 1]], function (p) { return "<g transform='translate(" + p[0] + " " + p[1] + ") scale(" + p[2] + " 1)'><path fill='#fff' stroke-width='1.5' d='M-20 4Q-8 6-4-2Q-14-12-12-22Q2-18 6-6Q12-10 17-5L22-3L16 0Q12 10-2 10Q-12 10-20 4Z'/></g>"; }) }; },
    kartini: function () { return { belakang: "", depan: untai(17, function (i) { return kuntum(0, 4, .85, i % 2 ? "#fff" : "#f3b3c4"); }) + figur(590, 48, 3, "M-7-42L-15-28M7-42L15-28") + figur(620, 44, 3, "M-7-42L-15-28M7-42L15-28") + figur(880, 44, 3, "M-7-42L-15-28M7-42L15-28") + figur(906, 52, 3, "M-7-42L-17-30M7-42L17-30") + figur(932, 44, 3, "M-7-42L-15-28M7-42L15-28") +
      deret([574, 638, 744, 762, 1116, 1140, 354, 374, 1454, 1472], function (x, i) { return bunga(x, 26 + i % 2 * 8, i % 2 ? "#fff" : "#f3b3c4"); }) }; },
    buruh: function () {
      function derek(x, y, k) { return taruh(x, y, 1, "<g transform='scale(" + k + " 1)'><path fill='none' d='M-5 0V-52L0-64L5-52V0M-5-14L5-26M-5-28L5-40M-5-42L5-52M-34-50H92M0-64L92-50M0-64L-34-50M74-50V-22'/><path fill='@e' d='M-34-50H-20V-38H-34ZM66-22H82V-12H66Z'/></g>"); }
      function pekerja(x, h) { return taruh(x, 220, h / 62, "<path fill='none' d='M-8-43L-16-28M8-43L18-54'/><circle cy='-53' r='6.5'/><path fill='" + EMAS + "' d='M-10-55H10L7-57Q6-65 0-65T-7-57Z'/><path d='M-8-46Q0-49 8-46L7-22L8 0H2L0-19L-2 0H-8L-7-22Z'/>"); }
      return { belakang: "", depan: derek(484, 134, 1) + derek(712, 116, -1) + derek(1240, 110, 1) + derek(60, 124, 1) + pekerja(590, 44) + pekerja(620, 48) + gigi(906, 184, 36, 12, "fill='@b'") + "<circle cx='906' cy='184' r='14'/>" + pekerja(866, 46) + pekerja(948, 46) + pekerja(1130, 46) + pekerja(364, 46) + pekerja(1462, 46) }; },
    buku: function () { function murid(x, i) { return figur(x, 38, i % 2 ? 2 : 0, "M-8-42L-15-28M8-42L18-54"); }
      function buku(x, y, s) { return taruh(x, y, s, "<path fill='#fff0c4' d='M0-30Q-18-40-38-32V-4Q-18-12 0-2Q18-12 38-4V-32Q18-40 0-30ZM0-30V-2'/><path fill='none' stroke-width='1.3' d='M-30-25Q-18-29-8-24M-30-17Q-18-21-8-16M30-25Q18-29 8-24M30-17Q18-21 8-16'/>"); }
      return { belakang: bintang([[880, 90, 1.2], [932, 84], [906, 66, 1.4]]), depan: untai(24, segitiga([EMAS, "#4f9ad6", "#fff"])) + buku(906, 214, 1) + deret([[484, 134], [1240, 110], [60, 124]], function (p) { return taruh(p[0], p[1], .9, "<path fill='#17486f' d='M-15-16V-2Q0 5 15-2V-16Z'/><path fill='#17486f' d='M0-34L34-20L0-6L-34-20Z'/><path fill='none' d='M26-22V-4'/>"); }) + bendera(600, 220) + murid(582, 0) + murid(624, 1) + murid(746, 0) + murid(764, 1) + murid(1118, 0) + murid(1140, 1) + murid(364, 0) }; },
    iduladha: function () { return { belakang: sabit(930, 28, 1.1) + bintang(LANGIT_KOTA), depan: untai(34, lentera(EMAS)) + domba(884) + domba(924) + domba(606) + domba(1128) + domba(364) + domba(1462) + figur(752, 44, 0, "M-8-42L-15-26M8-42L15-26") }; },
    harkitnas: function () { return { belakang: "<g transform='translate(820 170)'><circle r='66' fill='" + EMAS + "' fill-opacity='.35'/><path fill='none' d='" + sinarGaris(80, 176, 23, -Math.PI, 0) + "'/></g><path d='M170 220L330 110L420 170L560 96L720 220ZM890 220L1060 100L1150 160L1330 90L1500 220Z'/><path fill='none' d='M536 109L554 120L568 108L584 116M1036 117L1056 126L1072 112L1086 118'/>", depan: benderaAtap() + burung(740, 60) + burung(900, 70) + burung(930, 88) }; },
    teratai: function () {
      function terbang(x, y, s) { return taruh(x, y, s, "<path fill='#ffdf9a' d='M-9-14Q0-19 9-14L7 6H-7Z'/><path fill='none' d='M-4 6Q0 11 4 6'/>"); }
      return { belakang: deret([[586, 60, 1], [612, 24, .8], [744, 50, 1.1], [772, 86, .8], [880, 34, 1], [946, 70, .9], [980, 26, 1.1], [1050, 60, .9], [1124, 30, 1], [200, 60, 1], [330, 40, 1.1], [380, 90, .8], [1370, 60, 1.1], [1440, 100, .8]], function (p) { return terbang(p[0], p[1], p[2]); }),
        depan: taruh(906, 220, 1, "<path d='M-40 0V-10H40V0M-34-10V-19H34V-10M-27-19Q-29-52 0-56Q29-52 27-19ZM-8-56V-65H8V-56ZM-6-65L0-98L6-65Z'/>") + teratai(606, 1) + teratai(752, .7) + teratai(1128, .9) + teratai(364, .9) + teratai(160, .9) + teratai(1462, .9) }; },
    pancasila: function () { return { belakang: "", depan: untai(22, MERAH_PUTIH) + lingkarSila(590, 62, 0) + lingkarSila(738, 40, 1) + lingkarSila(890, 26, 2) + lingkarSila(970, 44, 3) + lingkarSila(1046, 66, 4) + bendera(60, 124) + bendera(420, 92) + bendera(660, 46) + bendera(1240, 110) + bendera(1510, 100) }; },
    muharam: function () { function obor(x, h, t) { return figur(x, h, t, "M-8-42L-15-26M8-42L16-34M16-22V-58") + taruh(x + h * .26, 220 - h * .94, h / 62, "<path fill='" + EMAS + "' d='M0-16C8-8 7 0 0 0S-8-8 0-16Z'/>"); }
      return { belakang: sabit(930, 26, 1.2) + bintang(LANGIT_KOTA), depan: untai(34, lentera(EMAS)) + unta(884) + unta(936) + obor(588, 44, 0) + obor(616, 42, 2) + obor(748, 44, 0) + obor(1120, 44, 0) + obor(1144, 42, 2) + nyiur(364, 70) + nyiur(1462, 70) }; },
    jakarta: function () { return { belakang: letup(586, 34, 40, "#e2674a") + letup(748, 26, 40) + letup(906, 30, 48) + letup(1010, 54, 30, "#4f9ad6") + letup(1126, 28, 36, "#e2674a") + letup(300, 50, 44) + letup(1390, 70, 46, "#4f9ad6"),
      depan: untai(20, segitiga([MERAH, EMAS, "#3f8f68", "#4f9ad6"])) + ondel(884, "#c8452f", "#2c7a5b", true) + ondel(932, "#fff4dd", "#c23b5a", false) + ondel(364, "#c8452f", "#2c7a5b", true) + ondel(1462, "#fff4dd", "#c23b5a", false) +
        deret([606, 1128, 210], function (x) { return taruh(x, 220, .9, "<path fill='" + EMAS + "' d='M-32-8V-28Q-30-44-16-44H12Q20-44 24-30L32-22V-8Z'/><path d='M-24-28V-38H-6V-28ZM2-26V-38H12Q16-36 18-26Z'/><circle cx='-20' cy='-7' r='6'/><circle cx='20' cy='-7' r='6'/>"); }) }; },
    kemerdekaan: function () { return { belakang: letup(586, 34, 36, "#e2674a") + letup(748, 22, 40) + letup(960, 30, 40, "#e2674a") + letup(320, 50, 40) + letup(1390, 70, 44, "#e2674a"), depan: untai(18, MERAH_PUTIH) + benderaAtap() +
      // Panjat pinang di samping Monas
      "<path d='M903 220L904 104H908L909 220Z'/><circle cx='906' cy='104' r='16' fill='none'/><path fill='none' d='M890 104H922'/><path fill='" + EMAS + "' stroke-width='1.2' d='M886 108h8v9h-8zM902 122h8v8h-8zM918 108h8v9h-8z'/>" + bendera(906, 104) + figur(892, 40, 1, "M8-42L18-52M8-38L16-44") + figur(922, 40, 1, "M-8-42L-18-52M-8-38L-16-44") + "<g transform='translate(0 -38)'>" + figur(899, 36, 1, "M8-42L14-52") + "</g>" + bendera(594, 220) + bendera(1122, 220) + bendera(356, 220) + bendera(1456, 220) }; },
    maulid: function () { function telur(x) { return "<path fill='none' d='M" + x + " 220V166M" + x + " 178l-13-13M" + x + " 178l13-13M" + x + " 196l-13-13M" + x + " 196l13-13'/>" + deret([[0, 160], [-14, 163], [14, 163], [-14, 181], [14, 181]], function (p, i) { return "<ellipse stroke-width='1.2' cx='" + (x + p[0]) + "' cy='" + p[1] + "' rx='4.5' ry='6' fill='" + [EMAS, "#f3b3c4", "#8dc9a8"][i % 3] + "'/>"; }); }
      return { belakang: sabit(930, 28, 1.1) + bintang(LANGIT_KOTA), depan: untai(28, lentera("#8dc9a8")) + telur(890) + telur(926) + telur(606) + telur(752) + telur(1128) + telur(364) + telur(1462) }; },
    harpelnas: function () { return { belakang: "", depan: untai(26, function () { return "<path transform='translate(0 8)' stroke-width='1' fill='" + EMAS + "' d='" + bintang5(7.5) + "'/>"; }) + gelembung(596, 158, false) + gelembung(906, 156, true) + gelembung(1128, 158, false) + gelembung(364, 150, true) + figur(586, 44, 2) + figur(616, 46, 0, "M-8-42L-15-28M8-42L18-52") + figur(886, 46, 0, "M-8-42L-15-28M8-42L18-52") + figur(922, 46, 2) + figur(1122, 46, 0, "M-8-42L-15-28M8-42L15-28") + figur(364, 46, 2) }; },
    kesaktian: function () { return { belakang: "<g transform='translate(906 100)'><path fill='none' d='" + sinarGaris(48, 78, 24, 0, Math.PI * 23 / 12) + "'/></g>", depan: untai(20, MERAH_PUTIH) + benderaAtap() + "<path transform='translate(906 100)' fill='" + EMAS + "' d='" + bintang5(38) + "'/>" + bendera(596, 220) + bendera(1122, 220) }; },
    batik: function () {
      // Kain batik terbentang di muka gedung dan digantung di antara gedung.
      function kain(x, y, l, t, m) { var s = "<path fill='#8a4a1c' d='M" + x + " " + y + "h" + l + "v" + t + "h" + -l + "z'/><g stroke='" + EMAS + "' stroke-width='1.3' fill='none'>", i, j, a, b; for (i = 0; i < Math.floor(l / 13); i++) for (j = 0; j < Math.floor(t / 13); j++) { a = x + 6.5 + i * 13 + (l % 13) / 2; b = y + 6.5 + j * 13 + (t % 13) / 2; s += "<path d='" + (m ? "M" + a + " " + (b - 5.5) + "l5.5 5.500l-5.5 5.500l-5.5-5.500zM" + a + " " + (b - .5) + "v1" : "M" + (a - 5) + " " + (b - 5) + "q6 0 5 5q0 5 5 5M" + (a + 5) + " " + (b - 5) + "q0 6-5 5q-5 0-5 5") + "'/>"; } return s + "</g>"; }
      return { belakang: "", depan: untai(24, function (i) { return "<path stroke-width='1.2' fill='" + ["#8a4a1c", "#17486f"][i % 2] + "' d='M-8 0H8V16L0 22L-8 16Z'/><path fill='none' stroke='" + EMAS + "' stroke-width='1.2' d='M0 4l4 5l-4 5l-4-5z'/>"; }) + kain(466, 142, 36, 66, 0) + kain(696, 124, 32, 80, 1) + kain(1222, 118, 36, 80, 0) + kain(39, 132, 42, 70, 1) +
        "<path fill='none' d='M868 220V146M944 220V146M862 150H950'/>" + kain(874, 150, 64, 52, 0) + "<path fill='none' d='M578 220V160M634 220V160M572 164H640'/>" + kain(583, 164, 46, 40, 1) }; },
    "sumpah-pemuda": function () { return { belakang: "", depan: benderaAtap() + untai(20, MERAH_PUTIH) + deret([[578, 3], [756 - 14, 1], [872, 3], [1104, 3], [350, 2], [1448, 2]], function (d) { var s = "", i; for (i = 0; i < d[1]; i++) s += figur(d[0] + i * 28, 46, i % 2 ? 2 : i % 4 ? 0 : 1, "M8-42Q18-24 30-42" + (i ? "" : "M-8-42L-15-28")); return s + figur(d[0] + d[1] * 28, 46, d[1] % 2 ? 2 : 1, "M8-42L15-28"); }) }; },
    oeang: function () { function lembar(x, y, r) { return "<g transform='translate(" + x + " " + y + ") rotate(" + r + ")'><path fill='#cfe3c4' d='M-22-11H22V11H-22Z'/><circle r='6' fill='#fff0c4'/><path fill='none' d='M-16-5V5M16-5V5'/></g>"; }
      return { belakang: lembar(590, 50, -12) + lembar(744, 34, 10) + lembar(906, 60, -8) + lembar(1040, 50, 12) + lembar(310, 60, 10) + lembar(1400, 80, -10), depan: untai(24, function () { return "<circle cy='8' r='8' stroke-width='1.3' fill='" + EMAS + "'/><circle cy='8' r='4.5' stroke-width='1' fill='#fff0c4'/>"; }) + koin(590, 3) + koin(622, 5) + koin(876, 4) + koin(906, 8) + koin(936, 6) + koin(752, 4) + koin(1114, 3) + koin(1144, 5) + koin(350, 5) + koin(380, 3) + koin(1462, 5) + bendera(660, 46) + bendera(484, 134) + bendera(1240, 110) + bendera(60, 124) }; },
    pahlawan: function () { function runcing(x) { return "<path fill='none' d='M" + x + " 220V142'/><path fill='" + EMAS + "' d='M" + (x - 3) + " 150L" + x + " 134L" + (x + 3) + " 150Z'/><path stroke-width='1' fill='" + MERAH + "' d='M" + x + " 156h20v7h-20z'/><path stroke-width='1' fill='#fff' d='M" + x + " 163h20v7h-20z'/>"; }
      var d = ""; for (var i = 0; i < 14; i++) { var a = Math.PI * 2 * i / 14; d += "<ellipse transform='translate(" + (906 + Math.cos(a) * 27).toFixed(1) + " " + (184 + Math.sin(a) * 27).toFixed(1) + ") rotate(" + (a * 57.3 + 60).toFixed(0) + ")' rx='9' ry='4.5' fill='#6fae7f' stroke-width='1.2'/>"; }
      return { belakang: burung(590, 60) + burung(740, 40) + burung(900, 60) + burung(940, 84) + burung(1040, 70), depan: benderaAtap() + d + "<path fill='" + MERAH + "' d='M888 206Q906 214 924 206L922 218L906 213L890 218Z'/><path transform='translate(906 183)' fill='" + EMAS + "' d='" + bintang5(13) + "'/>" + runcing(594) + runcing(752) + runcing(1116) + runcing(356) + runcing(1456) + figur(622, 46, 0, "M-8-42L-15-26M8-42L16-48L7-56") + figur(1144, 46, 0, "M-8-42L-15-26M8-42L16-48L7-56") + deret([580, 638, 866, 946, 770, 380, 1476], function (x) { return bunga(x, 20, MERAH); }) }; },
    korpri: function () { return { belakang: "", depan: benderaAtap() + untai(20, segitiga([EMAS, "#4f9ad6"])) + deret([582, 604, 626, 874, 896, 918, 940, 742, 764, 1112, 1134, 354, 376, 1452, 1474], function (x, i) { return figur(x, 46, i % 2 ? 2 : 0, i % 2 ? "" : "M-8-42L-14-24M8-42L14-24"); }) }; },
    lelang: function () { function peserta(x, t) { return figur(x, 46, t, "M-8-42L-15-26M8-42L15-60") + "<circle cx='" + (x + 12) + "' cy='168' r='9' fill='" + EMAS + "'/>"; }
      return { belakang: "", depan: untai(28, function () { return "<path stroke-width='1.2' fill='#fff0c4' d='M0 2L7 9V24H-7V9Z'/><circle cy='9' r='1.5' stroke-width='1'/><path fill='none' stroke-width='1.2' d='M-3 15H3M-3 19H3'/>"; }) + taruh(906, 220, 1, "<path d='M-34 0V-12H34V0ZM-26-12V-22H26V-12Z'/><g transform='translate(0 -50) rotate(-24)'><path fill='#a8562a' d='M14-5H56V5H14Z'/><path fill='" + EMAS + "' d='M-14-24H14V24H-14ZM-18-24H18V-15H-18ZM-18 15H18V24H-18Z'/></g>") + peserta(586, 0) + peserta(618, 2) + peserta(744, 0) + peserta(1116, 2) + peserta(1142, 0) + peserta(364, 0) + peserta(1462, 2) }; },
    natal: function () { function salju(x, y, r) { return "<path transform='translate(" + x + " " + y + ")' fill='none' d='" + deret([0, 1, 2], function (i) { var a = i * Math.PI / 3 + .5; return "M" + kutub(r, a) + "L" + kutub(-r, a); }) + "'/>"; }
      return { belakang: deret(LANGIT_KOTA.concat([[620, 76], [860, 40], [960, 84]]), function (p) { return salju(p[0], p[1] + 6, 7 * (p[2] || 1)); }), depan: untai(18, lampu([EMAS, MERAH, "#5fb08a", "#4f9ad6"])) + katedral() + cemara(606, 74) + cemara(752, 64) + cemara(1128, 74) + cemara(364, 72) + cemara(160, 72) + cemara(1462, 72) }; }
  };
  function gambarHias(isi, gelap) {
    var s = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 -38 1600 259' width='1600' height='259'><g stroke='@e' fill='@b' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" + isi + "</g></svg>";
    return 'url("data:image/svg+xml,' + encodeURIComponent(s.replace(/@e/g, gelap ? "#d9a04a" : "#c98320").replace(/@b/g, gelap ? "#0e1620" : "#ffffff")) + '")';
  }
  function kaki(id) {
    return function () {
      var k = document.querySelector(".suasana"); if (!k) return function () {};
      var kota = k.querySelector(".suasana-kota"), h = HIAS[id](), n = ["belakang", "depan"].map(function (sisi) {
        var d = document.createElement("i"); d.className = "ta-hias";
        d.style.setProperty("--hias", gambarHias(h[sisi], false)); d.style.setProperty("--hias-gelap", gambarHias(h[sisi], true));
        k.insertBefore(d, sisi === "belakang" ? kota : kota.nextSibling); return d;
      });
      return function () { n.forEach(function (d) { d.remove(); }); };
    };
  }

  // Susunan bersama: lambang bercahaya di panel dan hiasan pada garis kota.
  function khas(id) {
    var b = BUTIR[id] ? BUTIR[id]() : kunang;
    return [langit, b, lapisan("", function () { return "<div class='ta-pojok ta-pendar'>" + lambang(id, 80) + "</div>"; }), kaki(id)];
  }

  /* Tema: daftar lapisan. Semua tema memakai langit berkelip yang sama supaya terasa satu keluarga. */
  var TEMA = {
    ramadan: [langit, pojok("bulan", "ta-pendar"), gantung([["lentera", 98, 18, .74], ["lentera", 134, 4, .54]]), kunang, kaki("ramadan")],
    ketupat: [langit, gantung([["ketupat", 98, 6, .74], ["ketupat", 20, 34, 1]]), kunang, kaki("ketupat")],
    lampion: [langit, gantung([["lampion", 112, 4, .62], ["lampion", 22, 18, 1]]), kunang, kaki("lampion")],
    lelang: [langit, pojok("palu", "ta-pendar"), kunang, kaki("lelang")],
    oeang: [langit, pojok("koin", "ta-pendar"), butiran({ jenis: "naik", luas: 6000, batas: 70, warna: [EMAS, "#f3bb55", "#fff0c4"] }), kaki("oeang")],
    teratai: [langit, pojok("teratai", "ta-pendar"), kunang, kaki("teratai")],
    buku: [langit, pojok("buku", "ta-pendar"), kunang, kaki("buku")],
    natal: [kaki("natal")],
    dasar: [langit]
  };

  Object.keys(LAMBANG).forEach(function (id) { TEMA[id] = khas(id); });
  TEMA.batik.unshift(kain);

  /* ---------- Sapaan: satu baris di bawah judul halaman ----------
     Cap adalah salinan lambang untuk layar sempit, karena kop panel tidak tampil di sana. */
  var CAP = { ramadan: "bulan", ketupat: "ketupat", lampion: "lampion", lelang: "palu", oeang: "koin", teratai: "teratai", buku: "buku" };
  function cap(tema) { return LAMBANG[tema] ? lambang(tema, 52) : CAP[tema] ? ORNAMEN[CAP[tema]]() : ""; }
  function sapaan(teks, tema) {
    var j = document.querySelector("main h1");
    if (!teks.length || !j) return function () {};
    var d = document.createElement("div"), isi = document.createElement("div"), c = tema && cap(tema);
    d.className = "ta-sapaan" + (tema ? "" : " halus");
    if (c) { var g = document.createElement("span"); g.className = "ta-cap"; g.setAttribute("aria-hidden", "true"); g.innerHTML = c; d.appendChild(g); }
    teks.forEach(function (t) { var s = document.createElement("p"); s.textContent = t; isi.appendChild(s); });
    d.appendChild(isi); j.parentNode.insertBefore(d, j.nextSibling);
    return function () { d.remove(); };
  }

  function waktu() {
    var m = /[?&]tanggal=(\d{4})-(\d{2})-(\d{2})/.exec(location.search);
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date();
  }
  function kini() {
    var K = window.KalenderAcara, m = /[?&]acara=([a-z0-9-]+)/.exec(location.search);
    if (!K || (m && m[1] === "0")) return null;
    if (m) {
      // Acara tertentu: pakai kejadian terdekatnya dari hari ini.
      var d = waktu(), y = d.getFullYear(), k = K.setahun(y).concat(K.setahun(y + 1)).filter(function (x) { return x.acara.id === m[1] && x.sampai >= d - 864e5; })[0];
      if (k) return { tema: k.acara.tema, utama: k.acara.id, sapaan: [k.acara.sapaan(k.tahun, k.puncak || k.dari, k.puncak || k.dari)].filter(Boolean) };
    }
    return K.kini(waktu());
  }
  function pasang() {
    while (lepas.length) lepas.pop()();
    var w = document.querySelector(".rinci-kop"), mati = /[?&]acara=0\b/.test(location.search);
    if (!w || mati) return;
    var a = kini();
    document.documentElement.setAttribute("data-acara", a ? a.utama || "" : "dasar");
    if (a) {
      (TEMA[a.tema] || []).forEach(function (f) { lepas.push(f(w)); });
      lepas.push(sapaan(a.sapaan, a.tema || "umum"));
    } else {
      // Sela antaracara: langit kop berkelip saja, dengan penanda acara berikutnya bila tinggal dua pekan.
      TEMA.dasar.forEach(function (f) { lepas.push(f(w)); });
      var b = window.KalenderAcara && KalenderAcara.berikut(waktu(), 14);
      if (b) lepas.push(sapaan(["Menuju " + b.nama + ", " + b.saat.toLocaleDateString("id-ID", { day: "numeric", month: "long", timeZone: "UTC" })]));
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", pasang); else pasang();
  window.TemaAcara = { pasang: pasang, kini: kini, tema: Object.keys(TEMA) };
})();
