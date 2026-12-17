(function () {
  'use strict';
  var g = function (id) { return document.getElementById(id); };

  // Sederhanakan menu klik kanan: hanya Gandakan & Hapus
  (function sederhanakanMenu() {
    if (typeof Blockly === 'undefined' || !Blockly.ContextMenuRegistry) return;
    var daftar = Blockly.ContextMenuRegistry.registry;
    ['blockComment', 'blockCollapseExpand', 'blockDisable', 'blockInline', 'blockHelp',
     'collapseWorkspace', 'expandWorkspace', 'cleanWorkspace'].forEach(function (id) {
      try { daftar.unregister(id); } catch (e) {}
    });
  })();

  var HALAMAN = [
    {
      judul: 'Kenalan sama Dio! 🤖',
      teks: 'Dio robot kurir data. Tugasnya milah foto, tugas sekolah, dan ngunci berkas rahasia biar aman.',
      adegan: '<div class="adg"><span class="melayang kiri">📄</span><span class="melayang kanan">📷</span><div class="gel">Siap!</div><div class="dio-besar">🤖</div></div>'
    },
    {
      judul: 'Susun Balok Perintah 🧩',
      teks: 'Tarik balok dari sebelah kiri, lalu tempel di bawah balok ▶ Mulai. Dio jalan dari atas ke bawah.',
      adegan: '<div class="adg adg-balok"><div class="blk mulai" style="--i:0">▶ Mulai</div><div class="blk ambil" style="--i:1">📥 ambil</div><div class="blk kirim" style="--i:2">✉️ kirim</div></div>'
    },
    {
      judul: 'Klik ▶ Jalankan!',
      teks: 'Sudah pas? Tekan ▶ Jalankan! Kalau masih keliru, cek balok yang menyala ✨ lalu ubah lagi.',
      adegan: '<div class="adg adg-jalan"><div class="tombol-mini">▶ Jalankan!</div><div class="sabuk"></div><span class="barang">📄</span><span class="rob">🤖</span><span class="tujuan">📬</span></div>'
    },
    {
      judul: 'Bingung? Tanya Dio! 🤖💡',
      teks: 'Klik tombol "Tanya Dio" di kartu misi kalau butuh petunjuk. Kalau kelamaan diam, Dio bakal kasih bunyi pengingat.',
      adegan: '<div class="adg adg-petunjuk"><span class="lampu-besar">🤖💡</span><div class="gel-petunjuk">Butuh bantuan? Klik Tanya Dio!</div></div>'
    },
    {
      judul: '7 Misi Seru Menunggu! 🚀',
      teks: 'Ada 7 misi bertahap: Urutan, Ulangi, Jika, Gembok, Ubah Kode, Detektif Kode, dan Misi Bebas. Selesaikan satu-satu ya!',
      adegan: '<div class="adg adg-misi">' +
        '<div class="lencana" style="--i:0">🚶<b>M1</b><small>Urutan</small></div>' +
        '<div class="lencana" style="--i:1">🔁<b>M2</b><small>Ulangi</small></div>' +
        '<div class="lencana" style="--i:2">🤔<b>M3</b><small>Jika</small></div>' +
        '<div class="lencana" style="--i:3">🔒<b>M4</b><small>Gembok</small></div>' +
        '<div class="lencana" style="--i:4">🛠️<b>M5-7</b><small>Kreasi</small></div></div>'
    }
  ];

  var idx = 0;
  function sudahMain() { return typeof playerId !== 'undefined' && !!playerId; }
  function bukaLayar(tutup, buka) { g(tutup).classList.add('sembunyi'); g(buka).classList.remove('sembunyi'); }

  function gambar() {
    var h = HALAMAN[idx], titik = '';
    for (var i = 0; i < HALAMAN.length; i++) titik += '<span' + (i === idx ? ' class="on"' : '') + '></span>';
    g('pg-titik').innerHTML = titik;
    g('pg-adegan').innerHTML = h.adegan;
    g('pg-judul').textContent = h.judul;
    g('pg-teks').textContent = h.teks;
    var akhir = idx === HALAMAN.length - 1;
    g('pg-kembali').classList.toggle('sembunyi', idx === 0);
    g('pg-lanjut').textContent = akhir ? (sudahMain() ? 'Oke, Paham! ✔️' : 'Pilih Akun 🚀') : 'Lanjut ▶';
    g('pg-lewati').classList.toggle('sembunyi', akhir);
  }

  function selesai() {
    if (sudahMain()) { g('layar-pengantar').classList.add('sembunyi'); return; }
    bukaLayar('layar-pengantar', 'layar-masuk');
    if (typeof muatDaftarAkun === 'function') muatDaftarAkun();
  }

  function maju() { if (idx < HALAMAN.length - 1) { idx++; gambar(); } else selesai(); }
  function mundur() { if (idx > 0) { idx--; gambar(); } }

  g('btn-lanjut-intro').onclick = function () {
    bukaLayar('layar-intro', 'layar-pengantar');
    idx = 0; gambar();
  };
  var bukaCaraMain = function () { g('layar-pengantar').classList.remove('sembunyi'); idx = 0; gambar(); };
  if (g('btnBantuan')) g('btnBantuan').onclick = bukaCaraMain;
  if (g('mBtnBantuan')) g('mBtnBantuan').onclick = function () { g('dropdownMenuMobile').classList.add('sembunyi'); bukaCaraMain(); };
  g('pg-lanjut').onclick = maju;
  g('pg-kembali').onclick = mundur;
  g('pg-lewati').onclick = selesai;
})();