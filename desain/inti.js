/* ============================================================
   Inti beranda. Dipakai beranda (index.html di akar) dan Perjadin.
   Membaca isi beranda (simpanan peramban, lalu KONTEN_BAWAAN, lalu isi terbaru dari Apps Script yang disimpan
   untuk kunjungan berikutnya), lalu mengisi wadah yang ditandai atribut data-*:
     data-isi="judul|subjudul|deskripsi|label|keteranganAtas|keteranganBawah|kaki"  teks umum
     data-tanggal        tanggal hari ini
     data-gerbang        tombol Gerbang Internal
     data-banner         elemen berlatar foto banner (siang atau malam mengikuti mode)
     data-info           daftar pengumuman; data-info-bagian disembunyikan bila kosong
     data-layanan        daftar layanan per kelompok (tombol); kelompok arsip dilipat di bawahnya
     data-rinci          panel rincian layanan terpilih: saat dipakai, yang disiapkan, tombol buka, layanan terkait
     data-kosong         pesan bila belum ada layanan yang tampil
     data-cari, data-hasil, data-status   pencarian beserta daftar hasilnya
   Layanan terakhir yang dipilih diingat di peramban dan dipasang di alamat (#sisa-dana) supaya bisa dibagikan.
   Gaya dari tab Tampilan admin (ukuran, ketebalan, warna teks, huruf, kepekatan kaca) dipasang bila <body data-gaya>.
   Statistik kunjungan dan klik hanya dikirim bila <body data-statistik> (beranda tayang), dan pop up bersama
   dipakai bila popup.js dimuat.
   Halaman turunan di subfolder (perjadin/, realisasi/) memasang <body data-akar="../" data-halaman="perjadin">:
   data-akar adalah jalur ke akar situs untuk foto banner dan tombol pop up, data-halaman nama halaman untuk pop up.
   ============================================================ */
(function () {
  "use strict";
  var K = window.Konten;
  function baca(kunci) { try { var t = localStorage.getItem(kunci); return t ? JSON.parse(t) : null; } catch (e) { return null; } }
  function tulis(kunci, nilai) { try { localStorage.setItem(kunci, JSON.stringify(nilai)); } catch (e) { /* abaikan */ } }
  // ?pratinjau=1 dipakai tab Tampilan dan Pratinjau di dasbor admin: isi yang belum diterbitkan dibaca dari simpanan pratinjau.
  var pratinjau = /[?&]pratinjau=1\b/.test(location.search);
  var konten = K.rapikan((pratinjau && baca("bagumdki-pratinjau")) || baca("bagumdki-konten") || window.KONTEN_BAWAAN);

  var AKAR = document.body.getAttribute("data-akar") || "";
  var HALAMAN = document.body.getAttribute("data-halaman") || "beranda";
  // Alamat dalam situs dihitung dari akar situs; alamat luar dan data: dipakai apa adanya.
  function dariAkar(a) { return a && !K.luar(a) && !/^(\/|data:)/.test(a) ? AKAR + a : a; }
  function $(s) { return document.querySelector(s); }
  function semua(s, akar) { return Array.prototype.slice.call((akar || document).querySelectorAll(s)); }
  function el(tag, kelas, teks) { var n = document.createElement(tag); if (kelas) n.className = kelas; if (teks != null) n.textContent = teks; return n; }
  function svg(isi) { return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + isi + "</svg>"; }

  var IKON = {
    kanan: svg('<path d="M9 6l6 6-6 6"/>'),
    semat: svg('<path d="M9 4h6l-1 6 4 3H6l4-3zM12 13v7"/>'),
    // Segitiga tanda seru, sama dengan ikon status "Perlu tindakan" di Monitoring E-Perjadin.
    peringatan: svg('<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'),
    luar: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>')
  };

  // Tujuan tautan disebut terang-terangan, supaya pegawai tahu apa yang akan terbuka.
  // Nama dari admin (t.tujuan) menimpa tebakan Konten.namaTujuan.
  function tujuan(t, alamat) { return K.polos(t.tujuan || "") || K.namaTujuan(alamat); }
  function tayang(x) { return x && x.tampil !== false && K.dalamJadwal(x); }

  /* ---------- Teks umum, tanggal, gerbang ---------- */
  function gambarUmum() {
    var u = konten.umum;
    semua("[data-isi]").forEach(function (n) {
      var v = u[n.dataset.isi];
      n.hidden = !v;
      if (v) { if (n.dataset.isi === "label") n.textContent = v; else K.isiTeks(n, v); }
    });
    semua("[data-tanggal]").forEach(function (n) {
      try { n.textContent = new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); } catch (e) { /* abaikan */ }
    });
    semua("[data-gerbang]").forEach(function (g) {
      var alamat = K.alamatAman(u.gerbang.alamat);
      g.hidden = !(u.gerbang.tampil && alamat && u.gerbang.teks);
      g.href = alamat || "#";
      g.innerHTML = "";
      g.appendChild(document.createTextNode(u.gerbang.teks));
      var i = el("span", "ikon-kecil"); i.innerHTML = IKON.luar; g.appendChild(i);
      g.appendChild(el("span", "sr-only", " (membuka tab baru)"));
    });
  }

  /* ---------- Pengumuman ---------- */
  function gambarInfo() {
    var tayangan = konten.info.filter(function (x) { return tayang(x) && (x.judul || x.isi); });
    // Yang disematkan naik ke atas; urutan lain tetap seperti di admin.
    var daftar = tayangan.filter(function (x) { return x.sematkan; }).concat(tayangan.filter(function (x) { return !x.sematkan; }));
    var batas = Math.min(6, Math.max(1, Math.round(Number(konten.umum.infoPanel)) || 3));
    semua("[data-info-bagian]").forEach(function (b) { b.hidden = !daftar.length; });
    semua("[data-info]").forEach(function (w) {
      w.textContent = "";
      var lipat = null;
      daftar.forEach(function (x, i) {
        var a = el("article", "info" + (x.sematkan ? " disemat" : ""));
        if (K.punyaGaya(x)) a.classList.add("gx-i" + konten.info.indexOf(x));
        var topik = K.polos(x.label || "").replace(/^\[|\]$/g, "");
        // Ikon segitiga tanda seru (hiasan).
        var ikon = el("span", "info-ikon"); ikon.innerHTML = IKON.peringatan; a.appendChild(ikon);
        // Isi pendek langsung tampil. Isi panjang terlipat dan dibuka dengan mengeklik judulnya.
        var rinci = x.isi && x.isi.length > 160 && x.judul ? el("details", "info-rinci") : null;
        var kepala = rinci ? el("summary", "info-ringkas") : a;
        if (topik || x.sematkan) {
          var t = el("span", "info-topik");
          if (x.sematkan) { var sm = el("span", "info-semat"); sm.innerHTML = IKON.semat; sm.appendChild(document.createTextNode("Disematkan")); t.appendChild(sm); }
          if (topik) t.appendChild(el("span", "", topik));
          kepala.appendChild(t);
        }
        if (x.judul) {
          var j = K.isiTeks(el("span", "info-judul"), x.judul);
          j.setAttribute("role", "heading"); j.setAttribute("aria-level", "3");
          kepala.appendChild(j);
        }
        if (rinci) {
          rinci.appendChild(kepala);
          rinci.appendChild(K.isiTeks(el("p", "info-isi"), x.isi));
          a.appendChild(rinci);
        } else if (x.isi) a.appendChild(K.isiTeks(el("p", "info-isi"), x.isi));
        // Lewat dari batas, pengumuman masuk lipatan supaya daftar tidak memanjang.
        if (i >= batas) {
          if (!lipat) {
            lipat = el("details", "info-lain");
            lipat.appendChild(el("summary", "", "Pengumuman lain (" + (daftar.length - batas) + ")"));
            lipat._isi = el("div", "info-lain-isi"); lipat.appendChild(lipat._isi);
            w.appendChild(lipat);
          }
          lipat._isi.appendChild(a);
        } else w.appendChild(a);
      });
    });
  }

  /* ---------- Daftar layanan dan panel rincian (beranda) ---------- */
  var panel = $("[data-rinci]"), dua = panel && panel.parentNode, kini = "", tertutup = false, hashDibaca = false;
  var sempit = window.matchMedia ? window.matchMedia("(max-width: 767px)") : { matches: false };
  function kode(t) { return K.slug(K.polos(t.judul)); }   // juga penanda klik untuk tab Statistik
  function baris(x) { return String(x || "").split(/\r?\n/).map(function (v) { return v.trim(); }).filter(Boolean); }
  function daftarKelompok() {
    var tautan = konten.tautan.filter(function (t) { return tayang(t) && K.alamatAman(t.alamat); });
    return konten.kelompok.filter(function (k) { return k.tampil !== false; }).map(function (k) {
      return { k: k, isi: tautan.filter(function (t) { return t.kelompok === k.id; }) };
    }).filter(function (g) { return g.isi.length; });
  }
  // Semua layanan yang tampil, urut seperti di daftar.
  function daftarLayanan() {
    return daftarKelompok().reduce(function (h, g) { return h.concat(g.isi.map(function (t) { return { t: t, k: g.k, id: kode(t) }; })); }, []);
  }
  function layanan(id) { return daftarLayanan().filter(function (x) { return x.id === id; })[0]; }
  // Alamat lompatan: #sisa-dana membuka layanannya, #perjadin (kode kelompok) membuka layanan pertama di kelompok itu.
  function dariHash() {
    var h = "";
    try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) { return ""; }
    if (!h) return "";
    var x = layanan(h) || daftarLayanan().filter(function (l) { return l.k.id === h; })[0];
    return x ? x.id : "";
  }
  function gambarLayanan() {
    var wadah = $("[data-layanan]");
    if (!wadah || !panel) return;
    var data = daftarKelompok(), semuaLayanan = daftarLayanan();
    dua.appendChild(panel);   // dikeluarkan dulu dari daftar, supaya tidak ikut terhapus
    if (!hashDibaca) { hashDibaca = true; kini = dariHash() || baca("bagumdki-layanan") || ""; }
    if (!layanan(kini)) {
      var awal = semuaLayanan.filter(function (x) { return x.t.utama; })[0] || semuaLayanan[0];
      kini = awal ? awal.id : "";
    }
    semua("[data-kosong]").forEach(function (n) { n.hidden = !!semuaLayanan.length; });
    dua.hidden = !semuaLayanan.length && $("[data-info-bagian]").hidden;
    wadah.textContent = "";
    var arsip = null;
    data.forEach(function (g) {
      var s = el("section"), h = el("h2", "daftar-grup", K.polos(g.k.judulBagian || g.k.nama)), ul = el("ul");
      s.appendChild(h);
      g.isi.forEach(function (t) {
        var li = el("li"), b = el("button", "daftar-butir"), ik = el("span");
        if (K.punyaGaya(t)) li.classList.add("gx-t" + konten.tautan.indexOf(t));
        b.type = "button"; b.dataset.pilih = kode(t); b.setAttribute("aria-controls", "rinci");
        ik.innerHTML = svg(K.ikonLayanan(t, g.k)); b.appendChild(ik.firstChild);
        b.appendChild(K.isiTeks(el("span", "daftar-nama"), t.judul));
        if (t.utama) b.appendChild(el("span", "daftar-utama", "Utama"));
        li.appendChild(b); ul.appendChild(li);
      });
      s.appendChild(ul);
      // Kelompok arsip dilipat di bawah daftar, tetapi tetap ikut pencarian.
      if (g.k.arsip) {
        if (!arsip) { arsip = el("details", "arsip-lipat"); arsip.appendChild(el("summary", "", "Arsip")); }
        arsip.appendChild(s);
      } else wadah.appendChild(s);
    });
    if (arsip) wadah.appendChild(arsip);
    gambarRinci();
  }
  function butirDaftar(judul, isi) {
    var d = el("div"), ul = el("ul", "rinci-teks");
    d.appendChild(el("h3", "", judul));
    isi.forEach(function (x) { ul.appendChild(K.isiTeks(el("li"), x)); });
    d.appendChild(ul);
    return d;
  }
  function gambarRinci() {
    var x = layanan(kini);
    panel.hidden = !x;
    if (!x) return;
    var t = x.t, alamat = K.alamatAman(t.alamat), luar = K.luar(alamat), w = $("[data-rinci-isi]");
    panel.className = "rinci" + (K.punyaGaya(t) ? " gx-t" + konten.tautan.indexOf(t) : "");
    K.isiTeks($("#rinciNama"), t.judul);
    K.isiTeks($("[data-rinci-uraian]"), t.uraian);
    w.textContent = "";
    if (t.uraian) w.appendChild(K.isiTeks(el("p", "rinci-uraian-hp rinci-teks"), t.uraian));
    var saat = baris(t.saat), siap = baris(t.siap);
    if (saat.length || siap.length) {
      var d = el("div", "rinci-dua");
      if (saat.length) d.appendChild(butirDaftar("Dipakai saat", saat));
      if (siap.length) d.appendChild(butirDaftar("Yang perlu disiapkan", siap));
      w.appendChild(d);
    }
    var aksi = el("div", "rinci-aksi"), a = el("a", "layanan", K.polos(t.tombol || "") || "Buka " + K.polos(t.judul));
    a.href = alamat; a.dataset.id = x.id;
    if (luar) {
      a.target = "_blank"; a.rel = "noopener";
      var i = el("span"); i.innerHTML = IKON.luar; a.appendChild(i.firstChild);
    }
    aksi.appendChild(a);
    // Tujuan di luar situs disebut terang-terangan; nama dari admin juga tampil untuk halaman di situs ini.
    if (luar || K.polos(t.tujuan || "")) aksi.appendChild(el("span", "rinci-tujuan", tujuan(t, alamat) + (luar ? ", terbuka di tab baru" : "")));
    w.appendChild(aksi);
    var terkait = baris(t.terkait).map(function (j) { return layanan(K.slug(K.polos(j))); }).filter(function (y) { return y && y.id !== x.id; });
    if (terkait.length) {
      var s = el("div", "rinci-terkait"), ul = el("ul");
      s.appendChild(el("h3", "", "Sering dipakai bersama"));
      terkait.forEach(function (y) {
        var li = el("li"), b = el("button"); b.type = "button"; b.dataset.pilih = y.id;
        b.appendChild(K.isiTeks(el("span"), y.t.judul)); b.insertAdjacentHTML("beforeend", IKON.kanan);
        li.appendChild(b); ul.appendChild(li);
      });
      s.appendChild(ul); w.appendChild(s);
    }
    tempatkanPanel();
  }
  // Layar lebar: panel di kolom kanan. Layar sempit: panel tepat di bawah layanan yang dipilih, dan bisa ditutup.
  function tempatkanPanel() {
    if (!panel) return;
    var buka = !(sempit.matches && tertutup), b = null;
    semua(".daftar-butir").forEach(function (n) {
      var ya = n.dataset.pilih === kini && buka;
      n.classList.toggle("aktif", ya); n.setAttribute("aria-expanded", String(ya));
      if (n.dataset.pilih === kini) b = n;
    });
    if (b && b.closest("details")) b.closest("details").open = true;
    panel.hidden = !b || !buka;
    if (sempit.matches && b) b.parentNode.appendChild(panel); else dua.appendChild(panel);
  }
  function pilih(id, dariPengguna) {
    if (!layanan(id)) return;
    kini = id; tertutup = false; gambarRinci();
    if (!dariPengguna) return;
    if (!pratinjau) { tulis("bagumdki-layanan", id); try { history.replaceState(null, "", "#" + id); } catch (e) { /* abaikan */ } }
    var b = $('.daftar-butir[data-pilih="' + id + '"]');
    b.focus({ preventScroll: true }); b.scrollIntoView({ block: "nearest" });
  }
  if (panel) {
    dua.addEventListener("click", function (e) {
      var b = e.target.closest("[data-pilih]");
      if (!b) return;
      if (sempit.matches && b.classList.contains("aktif")) { tertutup = true; tempatkanPanel(); return; }
      pilih(b.dataset.pilih, true);
    });
    if (sempit.addEventListener) sempit.addEventListener("change", tempatkanPanel);
    window.addEventListener("hashchange", function () { var id = dariHash(); if (id) pilih(id); });
  }

  /* ---------- Pencarian: hasil tampil di bawah kotak cari ---------- */
  var input = $("[data-cari]"), hasil = $("[data-hasil]");
  function tutupHasil() { hasil.hidden = true; $("[data-status]").textContent = ""; }
  function cari() {
    if (!input || !hasil) return;
    var kata = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!kata.length) { tutupHasil(); return; }
    var cocok = daftarLayanan().filter(function (x) {
      var teks = [x.k.nama, x.t.judul, x.t.uraian, x.t.kunci, x.t.saat, x.t.siap].map(function (v) { return K.polos(v || ""); }).join(" ").toLowerCase();
      return kata.every(function (k) { return teks.indexOf(k) >= 0; });
    });
    hasil.textContent = "";
    cocok.forEach(function (x) {
      var b = el("button"); b.type = "button"; b.dataset.pilih = x.id;
      b.appendChild(K.isiTeks(el("b"), x.t.judul));
      if (x.t.uraian) b.appendChild(K.isiTeks(el("small"), x.t.uraian));
      hasil.appendChild(b);
    });
    if (!cocok.length) hasil.appendChild(el("p", "", "Tidak ada layanan yang cocok. Coba kata lain, misalnya SPD, rekening, atau PDF."));
    hasil.hidden = false;
    $("[data-status]").textContent = cocok.length ? cocok.length + " layanan cocok" : "Tidak ada layanan yang cocok";
  }
  if (input && hasil) {
    input.addEventListener("input", cari);
    input.addEventListener("focus", cari);
    input.form.addEventListener("submit", function (e) { e.preventDefault(); var b = $("[data-hasil] button"); if (b && !hasil.hidden) b.click(); });
    hasil.addEventListener("click", function (e) {
      var b = e.target.closest("[data-pilih]");
      if (b) { input.value = ""; tutupHasil(); pilih(b.dataset.pilih, true); }
    });
    input.form.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { if (!hasil.hidden) { e.preventDefault(); input.focus(); tutupHasil(); } return; }
      if ((e.key !== "ArrowDown" && e.key !== "ArrowUp") || hasil.hidden) return;
      e.preventDefault();
      var urut = [input].concat(semua("button", hasil)), n = urut.indexOf(document.activeElement) + (e.key === "ArrowDown" ? 1 : -1);
      urut[Math.max(0, Math.min(urut.length - 1, n))].focus();
    });
    input.form.addEventListener("focusout", function (e) { if (!e.relatedTarget || !input.form.contains(e.relatedTarget)) setTimeout(function () { if (!input.form.contains(document.activeElement)) tutupHasil(); }, 150); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) && !document.querySelector("dialog[open]")) { e.preventDefault(); input.focus(); }
    });
  }

  /* ---------- Banner: siang di mode terang, malam di mode gelap, berganti mengikuti jam ---------- */
  function pasangBanner() {
    var b = konten.banner, gelap = document.documentElement.getAttribute("data-mode") === "gelap";
    var pilih = function (d) { return (d || []).filter(function (x) { return x.tampil !== false && K.alamatAman(x.berkas); }); };
    var d = pilih(gelap ? b.malam : b.siang);
    if (!d.length) d = pilih(gelap ? b.siang : b.malam);
    // Tinggi foto dari tab Banner admin; layar sempit tetap memakai tinggi kop di lembar gayanya.
    document.documentElement.style.setProperty("--foto-panel", K.tinggiFoto(b.tinggi2027));
    semua("[data-banner]").forEach(function (n) {
      if (!d.length) { n.style.backgroundImage = "none"; return; }
      var jeda = Math.max(1, Number(b.menit) || 360) * 60000, kini = new Date();
      var x = d[Math.floor((kini.getTime() - kini.getTimezoneOffset() * 60000) / jeda) % d.length];
      n.style.backgroundImage = 'url("' + K.bannerRingan(dariAkar(K.alamatAman(x.berkas))).replace(/"/g, "%22") + '")';
      n.style.backgroundPosition = (Number(x.posisi) || 50) + "% center";
      n.setAttribute("role", "img");
      n.setAttribute("aria-label", x.uraian || "");
    });
  }
  document.addEventListener("modeberubah", pasangBanner);

  /* ---------- Gaya dari tab Tampilan admin ----------
     Dibangun Konten.cssGaya dengan peta elemen Umumin 2027 (ELEMEN_2027). Warna tema tidak dipakai: navy dan emas dikunci.
     Huruf selain bawaan dimuat dari Google Fonts (CSP halaman yang memakai data-gaya mengizinkannya). */
  var gayaEl = null, hurufEl = null;
  function pasangGaya() {
    // Halaman turunan (tanpa data-gaya) hanya ikut kepekatan kaca, supaya panelnya sama dengan beranda.
    // Ukuran dan huruf tidak dipasang di sana karena selektor ELEMEN_2027 milik beranda.
    if (!document.body.hasAttribute("data-gaya")) {
      var pekat = konten.gaya && konten.gaya.kaca === "pekat";
      document.documentElement.style.setProperty("--kaca-a", pekat ? "rgba(27, 77, 117, .86)" : "");
      document.documentElement.style.setProperty("--kaca-b", pekat ? "rgba(10, 35, 56, .94)" : "");
      return;
    }
    if (!gayaEl) { gayaEl = document.createElement("style"); gayaEl.id = "gayaDinamis"; document.head.appendChild(gayaEl); }
    gayaEl.textContent = K.cssGaya(konten.gaya, konten, { desain: "2027" });
    var alamat = K.alamatHuruf(konten.gaya);
    if (alamat && !hurufEl) { hurufEl = document.createElement("link"); hurufEl.rel = "stylesheet"; document.head.appendChild(hurufEl); }
    if (hurufEl && hurufEl.getAttribute("href") !== alamat) { if (alamat) hurufEl.href = alamat; else hurufEl.removeAttribute("href"); }
  }

  function gambar() {
    pasangGaya(); gambarUmum(); gambarInfo(); gambarLayanan(); pasangBanner();
    if (window.Popup) Popup.perbarui(konten);
  }
  // Halaman ini mengelola isinya sendiri (cache: false) dan mengirimnya ke Popup tiap kali digambar.
  if (window.Popup) Popup.mulai({ halaman: HALAMAN, akar: AKAR, cache: false, pratinjau: pratinjau });
  gambar();
  // Pratinjau ikut berubah selama dasbor admin terbuka di tab atau bingkai lain.
  if (pratinjau) {
    window.addEventListener("storage", function (e) {
      if (e.key !== "bagumdki-pratinjau") return;
      var p = baca("bagumdki-pratinjau");
      if (p) { konten = K.rapikan(p); gambar(); }
    });
  }

  // Isi terbaru dari Apps Script, disimpan untuk kunjungan berikutnya. Tidak dipakai saat pratinjau.
  if (!pratinjau && window.ALAMAT_SKRIP && window.fetch) {
    fetch(window.ALAMAT_SKRIP + "?aksi=baca", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (h) {
        if (!h || !h.ok || !h.konten) return;
        var baru = K.rapikan(h.konten);
        tulis("bagumdki-konten", baru);
        if (JSON.stringify(baru) === JSON.stringify(konten)) return;
        konten = baru; gambar();
      })
      .catch(function () { /* tetap memakai isi yang sudah tampil */ });
  }

  /* ---------- Statistik kunjungan dan klik ----------
     Hanya hitungan harian yang dikirim ke Apps Script (tanpa alamat IP, identitas, atau kuki). Kunjungan dihitung sekali per
     tab peramban. Pratinjau dari dasbor admin tidak dihitung. Kegagalan mengirim diabaikan. */
  if (document.body.hasAttribute("data-statistik") && !pratinjau && window.ALAMAT_SKRIP && window.fetch) {
    var catat = function (jenis, id) {
      try {
        fetch(window.ALAMAT_SKRIP, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ aksi: "catat", jenis: jenis, id: id }) }).catch(function () { /* abaikan */ });
      } catch (e) { /* abaikan */ }
    };
    var sudah = false;
    try { sudah = !!sessionStorage.getItem("bagumdki-dihitung"); sessionStorage.setItem("bagumdki-dihitung", "1"); } catch (e) { /* abaikan */ }
    if (!sudah) catat("kunjungan", "beranda");
    ["click", "auxclick"].forEach(function (nama) {
      document.addEventListener(nama, function (e) {
        if (nama === "auxclick" && e.button !== 1) return;
        var a = e.target.closest && e.target.closest("a.layanan");
        if (a && a.dataset.id) catat("klik", a.dataset.id);
      });
    });
  }
})();
