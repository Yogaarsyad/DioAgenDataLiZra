/* ===== DIO Agen Data — Bahasa Indonesia Baku & Soal Ramah Anak SD ===== */
const CFG = window.DIO_CONFIG || {};
const SUPABASE_URL = CFG.SUPABASE_URL || '';
const SUPABASE_KEY = CFG.SUPABASE_KEY || '';
const sb = (SUPABASE_URL.startsWith('https://') && window.supabase)
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;

const DAFTAR_AKUN = Array.from({ length: 20 }, (_, i) => 'P' + String(i + 1).padStart(2, '0'));

const dok = (j, r) => ({ j, r: !!r });
const tugas = () => dok('tugas');
const foto = () => dok('foto');
const rahasia = () => dok('tugas', true);

const START = {
  blocks: {
    languageVersion: 0,
    blocks: [{ type: 'mulai', deletable: false, movable: false, x: 20, y: 20 }]
  }
};

/* ---------- 7 Misi Berjenjang ---------- */
const LV = [
  {
    id: 1,
    kode: 'L1',
    nama: 'Misi 1: Urutan',
    judul: 'Jejak Langkah Pertama',
    konsep: 'Urutan · CERDAS: Solve',
    durasi: '3 mnt',
    items: [tugas()],
    tools: ['ambil', 'kirim'],
    instruksi: 'Susun balok di Area Susun Balok untuk mengambil 1 dokumen Tugas, lalu mengirimnya.',
    hints: [
      'Tarik balok "ambil dokumen" dari kiri dan tempel tepat di bawah balok "Mulai".',
      'Sambung balok "kirim dokumen" di bawah "ambil dokumen", lalu tekan tombol Jalankan.',
      'Susunan lengkap: Mulai → ambil dokumen → kirim dokumen.'
    ]
  },
  {
    id: 2,
    kode: 'L2',
    nama: 'Misi 2: Perulangan',
    judul: 'Patroli Berulang',
    konsep: 'Perulangan · CERDAS: Solve & Revise',
    durasi: '4 mnt',
    items: [tugas(), tugas(), tugas()],
    max: 3,
    tools: ['ambil', 'kirim', 'ulangi'],
    instruksi: 'Kirim semua 3 dokumen Tugas menggunakan paling banyak 3 balok (balok Mulai tidak dihitung).',
    hints: [
      'Pasang balok "ulangi" di bawah "Mulai", lalu ubah angkanya dari 2 menjadi 3.',
      'Masukkan balok "ambil dokumen" dan "kirim dokumen" ke dalam bagian "ulangi 3 kali".',
      'Susunan lengkap: Mulai → ulangi 3 kali [ ambil dokumen → kirim dokumen ].'
    ]
  },
  {
    id: 3,
    kode: 'L3',
    nama: 'Misi 3: Kondisi',
    judul: 'Pilah Foto dan Tugas',
    konsep: 'Kondisi · CERDAS: Solve',
    durasi: '5 mnt',
    items: [foto(), tugas(), foto()],
    tools: ['ambil', 'simpan_album', 'simpan_tugas', 'ulangi', 'jika_jenis'],
    instruksi: 'Kelompokkan 3 dokumen: simpan Foto ke Album, dan simpan Tugas ke Folder Tugas.',
    hints: [
      'Pasang balok "ulangi 3 kali", lalu masukkan "ambil dokumen" di dalamnya.',
      'Di bawah "ambil dokumen", pasang balok "jika ini foto".',
      'Isi bagian "maka" dengan "simpan ke Album", dan bagian "kalau bukan" dengan "simpan ke folder Tugas".'
    ]
  },
  {
    id: 4,
    kode: 'L4',
    nama: 'Misi 4: Keamanan Data',
    judul: 'Kunci Dokumen Rahasia',
    konsep: 'Kondisi · CERMAT: Every share leaves a trace',
    durasi: '6 mnt',
    items: [tugas(), rahasia(), tugas()],
    tools: ['ambil', 'kirim', 'beri_sandi', 'ulangi', 'jika_rahasia'],
    instruksi: 'Kirim 3 dokumen, tetapi dokumen Rahasia wajib diberi sandi terlebih dahulu sebelum dikirim.',
    hints: [
      'Pasang balok "ulangi 3 kali", lalu masukkan "ambil dokumen" di dalamnya.',
      'Di bawah "ambil dokumen", pasang balok "jika dokumen RAHASIA", lalu isi bagian "maka" dengan "beri sandi (gembok)".',
      'Terakhir, pasang balok "kirim dokumen" tepat di bawah balok "jika dokumen RAHASIA" (tetap di dalam ulangi).'
    ]
  },
  {
    id: 5,
    kode: 'L5',
    nama: 'Misi 5: Ubah Program',
    judul: 'Perbarui Program Rekan',
    konsep: 'Adapt · CERDAS: Adapt & Revise',
    durasi: '6 mnt',
    items: [tugas(), rahasia(), tugas()],
    tools: ['ambil', 'kirim', 'beri_sandi', 'ulangi', 'jika_rahasia'],
    instruksi: 'Ubah program yang sudah ada di Area Susun Balok agar dapat mengunci dokumen Rahasia dan mengirim 3 dokumen.',
    hints: [
      'Ubah angka pada balok "ulangi" dari 2 menjadi 3.',
      'Lepas balok "kirim dokumen" sebentar, lalu sisipkan "jika dokumen RAHASIA" di bawah "ambil dokumen".',
      'Masukkan "beri sandi (gembok)" di bagian "maka", lalu pasang kembali "kirim dokumen" di bawah balok Jika.'
    ],
    awal: {
      blocks: {
        languageVersion: 0,
        blocks: [{
          type: 'mulai', deletable: false, movable: false, x: 20, y: 20,
          next: {
            block: {
              type: 'ulangi',
              fields: { N: 2 },
              inputs: {
                DO: {
                  block: {
                    type: 'ambil',
                    next: { block: { type: 'kirim' } }
                  }
                }
              }
            }
          }
        }]
      }
    }
  },
  {
    id: 6,
    kode: 'L6',
    nama: 'Misi 6: Perbaikan',
    judul: 'Lengkapi Susunan Balok',
    konsep: 'Debug · CERDAS: Revise',
    durasi: '5 mnt',
    items: [foto(), tugas(), foto()],
    tools: ['ambil', 'simpan_album', 'simpan_tugas', 'ulangi', 'jika_jenis'],
    instruksi: 'Program di Area Susun Balok belum lengkap karena bagian "kalau bukan" masih kosong. Lengkapi agar 3 dokumen tersimpan.',
    hints: [
      'Perhatikan balok "jika ini foto": bagian "kalau bukan" masih kosong.',
      'Tarik balok "simpan ke folder Tugas" dari kiri dan masukkan ke bagian "kalau bukan".'
    ],
    awal: {
      blocks: {
        languageVersion: 0,
        blocks: [{
          type: 'mulai', deletable: false, movable: false, x: 20, y: 20,
          next: {
            block: {
              type: 'ulangi',
              fields: { N: 3 },
              inputs: {
                DO: {
                  block: {
                    type: 'ambil',
                    next: {
                      block: {
                        type: 'jika_jenis',
                        fields: { J: 'foto' },
                        inputs: {
                          THEN: { block: { type: 'simpan_album' } }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }]
      }
    }
  },
  {
    id: 7,
    kode: 'L7',
    nama: 'Misi 7: Kreasi',
    judul: 'Misi Kreasi Mandiri',
    konsep: 'Kreasi Bebas · CERDAS: Create',
    durasi: '8 mnt',
    isCreate: true,
    items: [foto(), rahasia(), tugas()],
    tools: ['ambil', 'kirim', 'simpan_album', 'simpan_tugas', 'beri_sandi', 'ulangi', 'jika_jenis', 'jika_rahasia'],
    instruksi: 'Susun programmu sendiri di Area Susun Balok untuk menyelesaikan 3 dokumen (Foto, Rahasia, dan Tugas).',
    hints: [
      'Mulai dengan balok "ulangi 3 kali" dan masukkan "ambil dokumen" di dalamnya.',
      'Periksa apakah dokumen berupa foto ("jika ini foto" → simpan ke Album).',
      'Pada bagian "kalau bukan", pasang "jika dokumen RAHASIA" → beri sandi, lalu pasang "kirim dokumen" di bawahnya.'
    ]
  }
];

/* ---------- Balok Kustom ---------- */
const sq = { previousStatement: null, nextStatement: null };
Blockly.defineBlocksWithJsonArray([
  { type: 'mulai', message0: 'Mulai', nextStatement: null, colour: '#7BCB5A' },
  { type: 'ambil', message0: 'ambil dokumen', ...sq, colour: '#FF7EB6' },
  { type: 'kirim', message0: 'kirim dokumen', ...sq, colour: '#FFA94D' },
  { type: 'simpan_album', message0: 'simpan ke Album', ...sq, colour: '#4FC38A' },
  { type: 'simpan_tugas', message0: 'simpan ke folder Tugas', ...sq, colour: '#5AA9FF' },
  { type: 'beri_sandi', message0: 'beri sandi (gembok)', ...sq, colour: '#A98BFF' },
  {
    type: 'ulangi',
    message0: 'ulangi %1 kali',
    args0: [{ type: 'field_number', name: 'N', value: 2, min: 1, max: 20, precision: 1 }],
    message1: '%1',
    args1: [{ type: 'input_statement', name: 'DO' }],
    ...sq,
    colour: '#F2A516'
  },
  {
    type: 'jika_jenis',
    message0: 'jika ini %1',
    args0: [{ type: 'field_dropdown', name: 'J', options: [['foto', 'foto'], ['tugas', 'tugas']] }],
    message1: 'maka %1',
    args1: [{ type: 'input_statement', name: 'THEN' }],
    message2: 'kalau bukan %1',
    args2: [{ type: 'input_statement', name: 'ELSE' }],
    ...sq,
    colour: '#26B8CC'
  },
  {
    type: 'jika_rahasia',
    message0: 'jika dokumen RAHASIA',
    message1: 'maka %1',
    args1: [{ type: 'input_statement', name: 'THEN' }],
    message2: 'kalau bukan %1',
    args2: [{ type: 'input_statement', name: 'ELSE' }],
    ...sq,
    colour: '#26B8CC'
  }
]);

/* ---------- Interpreter ---------- */
function simulate(L, first) {
  const q = L.items.map(o => ({ ...o }));
  const st = { hand: null, album: 0, tugas: 0, kirim: 0 };
  const steps = [];
  let fail = null, n = 0;

  const snap = (b) => steps.push({
    q: q.map(o => ({ ...o })),
    hand: st.hand && { ...st.hand },
    album: st.album,
    tugas: st.tugas,
    kirim: st.kirim,
    id: b.id,
    t: b.type
  });
  const bad = (msg, code, b) => { fail = { msg, code, type: b.type, id: b.id }; };

  function run(b) {
    while (b && !fail) {
      if (++n > 300) {
        fail = { msg: 'Perulangan terlalu banyak. Kurangi angka pada balok ulangi.', code: 'infinite_loop', type: 'loop' };
        return;
      }
      const t = b.type;
      if (t === 'ulangi') {
        const count = Number(b.getFieldValue('N')) || 1;
        for (let i = 0; i < count && !fail; i++) run(b.getInputTargetBlock('DO'));
      } else if (t === 'jika_jenis' || t === 'jika_rahasia') {
        if (!st.hand) {
          if (!q.length) bad('Semua dokumen sudah selesai diproses. Balok yang menyala ini berlebih, silakan hapus.', 'queue_empty_check', b);
          else bad('Belum ada dokumen yang diambil. Pasang balok "ambil dokumen" di atas balok yang menyala ini.', 'no_item_to_check', b);
        } else {
          const yes = t === 'jika_jenis' ? st.hand.j === b.getFieldValue('J') : !!st.hand.r;
          run(b.getInputTargetBlock(yes ? 'THEN' : 'ELSE'));
        }
      } else {
        if (t === 'ambil') {
          if (st.hand) bad('Urutan keliru. Dokumen sebelumnya belum disimpan atau dikirim, jangan ambil dokumen lagi.', 'hands_full', b);
          else if (!q.length) bad('Semua dokumen sudah habis. Balok "ambil dokumen" yang menyala ini berlebih, silakan hapus.', 'queue_empty', b);
          else st.hand = q.shift();
        } else if (!st.hand) {
          if (!q.length) {
            bad('Semua dokumen sudah selesai diproses. Balok yang menyala ini berlebih, silakan hapus.', 'extra_block_after_done', b);
          } else {
            bad('Belum ada dokumen yang diambil. Pasang balok "ambil dokumen" tepat di atas balok yang menyala ini.', 'hands_empty', b);
          }
        } else if (t === 'simpan_album') {
          if (st.hand.j !== 'foto') bad('Tempat penyimpanan keliru. Dokumen ini adalah Tugas, masukkan ke Folder Tugas.', 'wrong_folder_album', b);
          else { st.album++; st.hand = null; }
        } else if (t === 'simpan_tugas') {
          if (st.hand.j !== 'tugas') bad('Tempat penyimpanan keliru. Dokumen ini adalah Foto, masukkan ke Album.', 'wrong_folder_tugas', b);
          else { st.tugas++; st.hand = null; }
        } else if (t === 'beri_sandi') {
          st.hand.s = true;
        } else if (t === 'kirim') {
          if (st.hand.r && !st.hand.s) bad('Dokumen ini bersifat Rahasia. Pasang balok "beri sandi (gembok)" sebelum balok kirim.', 'dokumen_belum_dikunci', b);
          else { st.kirim++; st.hand = null; }
        }
        snap(b);
      }
      b = b.getNextBlock();
    }
  }

  run(first);
  return { steps, fail, ok: !fail && !q.length && !st.hand, left: q.length + (st.hand ? 1 : 0) };
}

/* ---------- Mesin Audio Permainan (BGM + Efek Suara + Pengingat Tanya Dio) ---------- */
let suaraAktif = true;
let audioCtx = null;
let bgmTimer = null;
let bgmStep = 0;

const MELODI_BGM = [
  261.63, 329.63, 392.00, 329.63,
  293.66, 349.23, 440.00, 349.23,
  261.63, 329.63, 392.00, 523.25,
  392.00, 329.63, 293.66, 0
];

function pastikanAudioSiap() {
  if (!suaraAktif) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function mulaiMusikLatar() {
  if (bgmTimer || !suaraAktif) return;
  bgmTimer = setInterval(() => {
    if (!suaraAktif || !playerId) return;
    const ctx = pastikanAudioSiap();
    if (!ctx || ctx.state !== 'running') return;

    const freq = MELODI_BGM[bgmStep % MELODI_BGM.length];
    bgmStep++;
    if (!freq) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0008, now);
    gain.gain.linearRampToValueAtTime(0.025, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.45);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.46);
  }, 540);
}

function hentikanMusikLatar() {
  if (bgmTimer) {
    clearInterval(bgmTimer);
    bgmTimer = null;
  }
}

function jalankanNada(ctx, jenis) {
  const now = ctx.currentTime;
  const nada = (freqStart, freqEnd, durasi, delay = 0, tipe = 'triangle', vol = 0.16) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = tipe;
    osc.frequency.setValueAtTime(freqStart, now + delay);
    if (freqEnd && freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + delay + durasi);
    }
    gain.gain.setValueAtTime(0.001, now + delay);
    gain.gain.linearRampToValueAtTime(vol, now + delay + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + delay + durasi);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + delay);
    osc.stop(now + delay + durasi + 0.02);
  };

  switch (jenis) {
    case 'klik_balok':
      nada(520, 880, 0.075, 0, 'sine', 0.16);
      break;
    case 'hapus_balok':
      nada(440, 140, 0.18, 0, 'sawtooth', 0.12);
      break;
    case 'tombol':
      nada(600, 720, 0.055, 0, 'sine', 0.11);
      break;
    case 'tanya_dio':
      nada(659.25, 659.25, 0.14, 0.00, 'triangle', 0.24);
      nada(880.00, 880.00, 0.22, 0.12, 'triangle', 0.26);
      break;
    case 'pengingat_dio':
      // Suara panggilan lonceng robot 4 nada (jelas saat pengguna diam 15 detik)
      nada(587.33, 587.33, 0.14, 0.00, 'sine', 0.28);
      nada(783.99, 783.99, 0.14, 0.13, 'sine', 0.28);
      nada(987.77, 987.77, 0.16, 0.26, 'triangle', 0.30);
      nada(1174.66, 1174.66, 0.32, 0.40, 'triangle', 0.30);
      break;
    case 'langkah':
      nada(440, 587.33, 0.09, 0, 'triangle', 0.14);
      break;
    case 'menang':
      nada(523.25, 523.25, 0.12, 0.00, 'triangle', 0.22);
      nada(659.25, 659.25, 0.12, 0.11, 'triangle', 0.22);
      nada(783.99, 783.99, 0.12, 0.22, 'triangle', 0.22);
      nada(1046.50, 1046.50, 0.34, 0.33, 'triangle', 0.26);
      break;
    case 'salah':
      nada(329.63, 293.66, 0.18, 0.00, 'triangle', 0.20);
      nada(261.63, 220.00, 0.26, 0.16, 'triangle', 0.20);
      break;
  }
}

function mainkanSuara(jenis) {
  const ctx = pastikanAudioSiap();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().then(() => jalankanNada(ctx, jenis)).catch(() => {});
  } else {
    jalankanNada(ctx, jenis);
  }
}

/* ---------- State & Logger ---------- */
let playerId = null;
let sessionId = null;
const LOG = [];
const EV_BLOCKLY = ['create', 'move', 'delete'];
let sent = 0, flushing = false, cur = 0, loading = false, busy = false;
let timers = [], mStart = 0, solved = false, ws = null;
let maxUnlocked = 0;
const solvedSet = new Set();
let hintClickCount = 0;
let lastActivityAt = Date.now();
let lastReminderAt = 0;

const $ = id => document.getElementById(id);

function catatAktivitas() {
  lastActivityAt = Date.now();
  lastReminderAt = 0;
  const btn = $('btnTanyaDio');
  if (btn) btn.classList.remove('ingat');
}

/* Pemicu otomatis suara & sorotan tombol Tanya Dio bila diam >= 15 detik */
setInterval(() => {
  if (!playerId || busy || solved) return;
  const sekarang = Date.now();
  const durasiDiam = sekarang - lastActivityAt;

  if (durasiDiam >= 15000) {
    const btn = $('btnTanyaDio');
    if (btn) btn.classList.add('ingat');

    // Bunyikan pertama kali pada detik ke-15, lalu ulangi setiap 20 detik bila masih belum disentuh
    if (lastReminderAt === 0 || sekarang - lastReminderAt >= 20000) {
      lastReminderAt = sekarang;
      mainkanSuara('pengingat_dio');
    }
  }
}, 1000);

function getWorkspaceSnapshot() {
  if (!ws) return {};
  return Blockly.serialization.workspaces.save(ws);
}

function statusBar() {
  if (!playerId) return;
  $('info').textContent = `Agen ${playerId} | Tersimpan: ${sent}/${LOG.length}` + (sb ? '' : ' (mode lokal)');
}

function logEvent(eventType, eventDetail = null, executionResult = null) {
  if (!playerId) return;
  catatAktivitas();
  LOG.push({
    player_id: playerId,
    mission_id: LV[cur].id,
    event_type: eventType,
    event_detail: eventDetail,
    program_snapshot: getWorkspaceSnapshot(),
    execution_result: executionResult,
    created_at: new Date().toISOString()
  });
  statusBar();
  if (LOG.length - sent >= 10 || eventType === 'run' || eventType === 'mission_complete' || eventType === 'hint') {
    flushLogs();
  }
}

async function flushLogs() {
  if (!sb || flushing || sent >= LOG.length) return;
  flushing = true;
  const upto = LOG.length;
  try {
    const { error } = await sb.from('interaction_logs').insert(LOG.slice(sent, upto));
    if (!error) sent = upto;
  } catch (e) {}
  flushing = false;
  statusBar();
}

/* ---------- Akun Dinamis & Penguncian Sesi ---------- */
async function muatDaftarAkun() {
  const sel = $('select-akun');
  const info = $('status-akun');
  const akunTerpakai = new Set();

  if (sb) {
    try {
      const { data } = await sb
        .from('interaction_logs')
        .select('player_id')
        .eq('event_type', 'session_finished');
      if (Array.isArray(data)) data.forEach(r => akunTerpakai.add(r.player_id));
    } catch (e) {}
  }

  sel.innerHTML = '<option value="" disabled selected>-- Pilih Kode Agen --</option>';
  DAFTAR_AKUN.forEach(kode => {
    const opt = document.createElement('option');
    const used = akunTerpakai.has(kode);
    opt.value = kode;
    opt.disabled = used;
    opt.textContent = used ? `${kode} (Sudah Dipakai)` : `${kode} (Tersedia)`;
    sel.appendChild(opt);
  });
  info.textContent = sb ? 'Terhubung ke peladen.' : 'Mode lokal.';
}

function simpanSesiLokal() {
  if (!playerId) return;
  localStorage.setItem('dio_active_player', JSON.stringify({
    playerId,
    sessionId,
    cur,
    maxUnlocked,
    solved: Array.from(solvedSet)
  }));
}

function mulaiSesiAkun(kode, restoreData = null) {
  playerId = kode;
  sessionId = restoreData ? restoreData.sessionId : `${kode}_${Math.floor(1000 + Math.random() * 9000)}`;
  if (restoreData) {
    cur = restoreData.cur || 0;
    maxUnlocked = restoreData.maxUnlocked || 0;
    (restoreData.solved || []).forEach(x => solvedSet.add(x));
  }
  simpanSesiLokal();

  $('layar-intro').classList.add('sembunyi');
  $('layar-pengantar').classList.add('sembunyi');
  $('layar-masuk').classList.add('sembunyi');
  $('nama-agen').textContent = `Agen ${playerId}`;
  $('nama-agen').classList.remove('sembunyi');

  pastikanAudioSiap();
  mulaiMusikLatar();

  if (!restoreData) {
    logEvent('game_started', 'session_init', null);
  }
  loadLevel(cur);
}

/* ---------- Flyout Toolbox & Panggung Visual ---------- */
const toolboxLangsung = L => ({
  kind: 'flyoutToolbox',
  contents: L.tools.map(type => ({ kind: 'block', type }))
});

const BICARA = {
  ambil: 'Dokumen diambil.',
  kirim: 'Dokumen terkirim.',
  simpan_album: 'Tersimpan di Album.',
  simpan_tugas: 'Tersimpan di Folder Tugas.',
  beri_sandi: 'Dokumen sudah dikunci.'
};

const SVG_DIO = `
<svg viewBox="0 0 64 64" width="44" height="44" fill="none">
  <rect x="29" y="4" width="6" height="8" rx="3" fill="#64748B"/>
  <circle cx="32" cy="4" r="4" fill="#FF7EB6"/>
  <rect x="12" y="12" width="40" height="32" rx="10" fill="#FFFFFF" stroke="#475569" stroke-width="3"/>
  <rect x="18" y="20" width="28" height="14" rx="5" fill="#1E293B"/>
  <circle cx="25" cy="27" r="3" fill="#38BDF8"/>
  <circle cx="39" cy="27" r="3" fill="#38BDF8"/>
  <path d="M27 38H37" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
  <rect x="18" y="46" width="28" height="12" rx="5" fill="#26B8CC" stroke="#475569" stroke-width="3"/>
</svg>`;

function renderKartuBerkas(o, isDepan = false) {
  let cls = 'tugas', label = 'Tugas';
  if (o.r) {
    cls = o.s ? 'terkunci' : 'rahasia';
    label = o.s ? 'Kunci' : 'Rahasia';
  } else if (o.j === 'foto') {
    cls = 'foto';
    label = 'Foto';
  }
  return `<div class="berkas-kartu ${cls}${isDepan ? ' depan' : ''}" title="${label}">${label}</div>`;
}

function drawStage(st) {
  const L = LV[cur];
  const antreanHtml = st.q.length
    ? st.q.map((o, i) => renderKartuBerkas(o, i === 0)).join('')
    : '<span class="kosong">Selesai</span>';

  const statusDioHtml = st.hand
    ? renderKartuBerkas(st.hand, true)
    : '<span class="kosong" style="font-size:0.72rem;">Belum ambil</span>';

  const tujuanHtml = [];
  if (L.tools.includes('kirim')) tujuanHtml.push(`<div class="tujuan-item"><span>Terkirim</span><strong>${st.kirim}</strong></div>`);
  if (L.tools.includes('simpan_album')) tujuanHtml.push(`<div class="tujuan-item"><span>Album</span><strong>${st.album}</strong></div>`);
  if (L.tools.includes('simpan_tugas')) tujuanHtml.push(`<div class="tujuan-item"><span>Folder</span><strong>${st.tugas}</strong></div>`);

  $('stage').innerHTML = `
    <div class="panggung-arena">
      <div class="arena-atas">
        <div class="konveyor-wrap">
          <span class="konveyor-label">Daftar Dokumen</span>
          <div class="konveyor-slot">${antreanHtml}</div>
        </div>
        <div class="dio-stage-box">
          <div class="dio-tangan-slot">${statusDioHtml}</div>
          ${SVG_DIO}
        </div>
        <div class="tujuan-box">${tujuanHtml.join('')}</div>
      </div>
    </div>
  `;
}

function tampilPesan(html, kelas) {
  const p = $('pesan');
  p.className = 'pesan ' + (kelas || '');
  p.innerHTML = html;
}

function renderMisi(L) {
  $('misi').innerHTML = `
    <div class="misi-header">
      <div>
        <span class="misi-chip">${L.kode} · ${L.konsep}</span>
        <h2 class="misi-title">${L.judul}</h2>
      </div>
    </div>
    <div class="misi-target-card">${L.instruksi}</div>
    <button id="btnTanyaDio" class="btn-tanya-dio" type="button">
      <span>Tanya Dio (Petunjuk)</span>
    </button>
    <div id="kotak-petunjuk-dio" class="kotak-petunjuk-dio sembunyi"></div>
  `;

  $('btnTanyaDio').onclick = () => {
    const daftarHint = L.hints || [];
    if (!daftarHint.length) return;
    const idxHint = hintClickCount % daftarHint.length;
    hintClickCount++;
    const box = $('kotak-petunjuk-dio');
    box.classList.remove('sembunyi');
    box.innerHTML = `<b>Petunjuk ${idxHint + 1}/${daftarHint.length}:</b><br>${daftarHint[idxHint]}`;
    logEvent('hint', `hint_level_${idxHint + 1}`, null);
    mainkanSuara('tanya_dio');
  };
}

function renderTabs() {
  const tabs = $('tabs');
  tabs.innerHTML = '';
  LV.forEach((l, i) => {
    const locked = i > maxUnlocked;
    const done = solvedSet.has(i);
    const b = document.createElement('button');
    b.className = 'lv' + (i === cur ? ' on' : '') + (done ? ' done' : '') + (locked ? ' locked' : '');
    b.textContent = `${done ? '✓' : (locked ? '🔒' : '')} M${l.id}`;
    b.onclick = () => {
      mainkanSuara('tombol');
      if (locked) {
        tampilPesan('Selesaikan misi sebelumnya terlebih dahulu.', 'peringatan');
        return;
      }
      loadLevel(i);
    };
    tabs.appendChild(b);
  });
}

function renderKatalog() {
  const grid = $('grid-katalog');
  grid.innerHTML = '';
  LV.forEach((l, i) => {
    const locked = i > maxUnlocked;
    const done = solvedSet.has(i);
    const card = document.createElement('div');
    card.className = 'kartu-misi-item' + (locked ? ' terkunci' : '');
    card.innerHTML = `
      <div>
        <div class="kat-top-row">
          <span class="kat-badge ${done ? 'selesai' : (locked ? 'kunci' : 'aktif')}">
            ${done ? 'Selesai' : (locked ? 'Terkunci' : 'Aktif')}
          </span>
          <span>${l.durasi}</span>
        </div>
        <h3 class="kat-judul">${l.nama}</h3>
        <p class="kat-subjudul">${l.konsep}</p>
      </div>
      <div class="kat-footer">
        <span class="kat-pill">${l.kode}</span>
        <span>${done ? 'Tuntas' : 'Belum'}</span>
      </div>
    `;
    card.onclick = () => {
      if (locked) return;
      mainkanSuara('tombol');
      $('layar-katalog').classList.add('sembunyi');
      loadLevel(i);
    };
    grid.appendChild(card);
  });
}

function setupWorkspace() {
  const L = LV[cur];
  loading = true;
  ws.clear();
  const awalClone = JSON.parse(JSON.stringify(L.awal || START));
  Blockly.serialization.workspaces.load(awalClone, ws);
  ws.updateToolbox(toolboxLangsung(L));
  loading = false;
  ws.highlightBlock(null);

  hintClickCount = 0;
  catatAktivitas();
  renderTabs();
  renderMisi(L);
  drawStage({ q: L.items, hand: null, album: 0, tugas: 0, kirim: 0 });
  $('bicara').textContent = 'Susun baloknya, lalu tekan Jalankan.';
  $('pesan').className = 'pesan sembunyi';
}

function loadLevel(i) {
  timers.forEach(clearTimeout);
  timers = [];
  busy = false;
  $('btnRun').disabled = false;
  cur = i;
  solved = solvedSet.has(i);
  simpanSesiLokal();
  setupWorkspace();
  mStart = LOG.length;
}

const startBlock = () => ws.getTopBlocks(false).find(b => b.type === 'mulai');

function jalankan() {
  if (busy) return;
  mainkanSuara('tombol');
  catatAktivitas();
  const L = LV[cur];
  const jumlah = ws.getAllBlocks(false).filter(b => b.type !== 'mulai').length;

  if (L.max && jumlah > L.max) {
    mainkanSuara('salah');
    tampilPesan(`Jumlah balok berlebih (${jumlah} dari batas ${L.max} balok). Gunakan balok ulangi agar lebih ringkas.`, 'gagal');
    logEvent('run', `over_limit_${jumlah}`, 'wrong_logic: over_limit');
    return;
  }

  const first = startBlock() ? startBlock().getNextBlock() : null;
  const r = simulate(L, first);
  const statusHasil = r.ok
    ? 'success'
    : (r.fail ? `wrong_logic: ${r.fail.code}` : `incomplete: sisa_${r.left}`);

  logEvent('run', `steps_${r.steps.length}`, statusHasil);

  busy = true;
  $('btnRun').disabled = true;
  $('bicara').textContent = 'Dio sedang menjalankan perintah...';

  r.steps.forEach((st, idx) => timers.push(setTimeout(() => {
    mainkanSuara('langkah');
    drawStage(st);
    ws.highlightBlock(st.id);
    $('bicara').textContent = BICARA[st.t] || '...';
  }, idx * 420)));

  timers.push(setTimeout(() => {
    ws.highlightBlock(null);
    busy = false;
    $('btnRun').disabled = false;
    catatAktivitas();

    if (r.ok) {
      mainkanSuara('menang');
      $('bicara').textContent = 'Hebat, semua dokumen selesai.';
      solved = true;
      solvedSet.add(cur);
      if (cur + 1 < LV.length && maxUnlocked < cur + 1) maxUnlocked = cur + 1;
      simpanSesiLokal();
      renderTabs();
      logEvent('mission_complete', L.kode, 'success');

      if (cur < LV.length - 1) {
        tampilPesan(`Misi ${L.id} selesai! Misi ${cur + 2} sekarang terbuka.<br><button class="lanjut" id="btnLanjut">Lanjut Misi ${cur + 2}</button>`, 'sukses');
        $('btnLanjut').onclick = () => {
          mainkanSuara('tombol');
          loadLevel(cur + 1);
        };
      } else {
        tampilPesan(`Selamat, semua 7 misi telah tuntas!<br><button class="lanjut" id="btnLihatRaporAkhir">Lihat Hasil Main</button>`, 'sukses');
        $('btnLihatRaporAkhir').onclick = () => {
          mainkanSuara('tombol');
          bukaResume();
        };
      }
    } else if (r.fail) {
      mainkanSuara('salah');
      $('bicara').textContent = 'Ada langkah yang perlu diperbaiki.';
      tampilPesan(r.fail.msg, 'gagal');
      if (r.fail.id) ws.highlightBlock(r.fail.id);
    } else {
      mainkanSuara('salah');
      $('bicara').textContent = 'Langkah balok masih kurang.';
      tampilPesan(`Langkah balok masih kurang. Masih tersisa ${r.left} dokumen yang belum diproses.`, 'gagal');
    }
  }, (r.steps.length + 1) * 420));
}

function bukaResume() {
  const totalRun = LOG.filter(e => e.event_type === 'run').length;
  const totalHint = LOG.filter(e => e.event_type === 'hint').length;
  const durasiDetik = LOG.length > 1
    ? Math.round((new Date(LOG[LOG.length - 1].created_at) - new Date(LOG[0].created_at)) / 1000)
    : 0;

  $('res-kode').textContent = `Agen: ${playerId}`;
  $('res-stat-misi').textContent = `${solvedSet.size} / ${LV.length}`;
  $('res-stat-waktu').textContent = `${durasiDetik} dtk`;
  $('res-stat-run').textContent = `${totalRun}x`;
  $('res-stat-hint').textContent = `${totalHint}x`;

  $('res-daftar-misi').innerHTML = LV.map((l, i) => `
    <div class="res-baris-misi">
      <span>${l.nama}</span>
      <span>${solvedSet.has(i) ? 'Tuntas' : 'Belum'}</span>
    </div>
  `).join('');

  $('res-status-db').textContent = sb ? 'Data hasil tersimpan.' : 'Mode lokal.';
  $('layar-resume').classList.remove('sembunyi');
}

function unduhLogCadangan() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(LOG, null, 2)], { type: 'application/json' }));
  a.download = `log_${playerId || 'sesi'}.json`;
  a.click();
}

function init() {
  const kecil = window.matchMedia('(max-width:760px)').matches;
  const tema = Blockly.Theme.defineTheme('anak', {
    base: Blockly.Themes.Classic,
    fontStyle: { family: 'Nunito, sans-serif', weight: '800', size: 13 },
    componentStyles: {
      workspaceBackgroundColour: '#fffaf0',
      flyoutBackgroundColour: '#ffeef8',
      flyoutForegroundColour: '#5b3b6b',
      flyoutOpacity: 0.96,
      scrollbarColour: '#ffb6d9'
    }
  });

  ws = Blockly.inject('blocklyDiv', {
    toolbox: { kind: 'flyoutToolbox', contents: [] },
    media: 'https://cdn.jsdelivr.net/npm/blockly@10.4.3/media/',
    theme: tema,
    trashcan: true,
    scrollbars: true,
    horizontalLayout: kecil,
    toolboxPosition: 'start',
    zoom: { controls: true, startScale: kecil ? 0.9 : 1, minScale: 0.6, maxScale: 1.4 }
  });

  ws.addChangeListener(e => {
    if (loading) return;
    if (e.type === Blockly.Events.BLOCK_DRAG) {
      catatAktivitas();
      if (e.isStart) {
        mainkanSuara('klik_balok');
        const draggedBlock = ws.getBlockById(e.blockId);
        if (!draggedBlock || !draggedBlock.nextConnection || !draggedBlock.nextConnection.isConnected()) return;
        const childBlock = draggedBlock.nextConnection.targetBlock();
        draggedBlock.nextConnection.disconnect();
        if (childBlock) childBlock.moveBy(0, 38);
      }
    } else if (!e.isUiEvent && e.type === Blockly.Events.BLOCK_MOVE) {
      mainkanSuara('klik_balok');
    } else if (!e.isUiEvent && e.type === Blockly.Events.BLOCK_DELETE) {
      mainkanSuara('hapus_balok');
    }
  });

  if (ws.trashcan && ws.trashcan.flyout) {
    ws.trashcan.flyout.setVisible = function () {};
  }

  ws.addChangeListener(e => {
    if (loading || e.isUiEvent || !EV_BLOCKLY.includes(e.type)) return;
    const b = e.blockId && ws.getBlockById(e.blockId);
    const detail = (b && b.type) || (e.oldJson && e.oldJson.type) || 'unknown';
    logEvent(e.type, detail, null);
  });

  ['pointerdown', 'keydown', 'touchstart'].forEach(evt => {
    document.addEventListener(evt, () => {
      pastikanAudioSiap();
      if (playerId && suaraAktif && !bgmTimer) mulaiMusikLatar();
      catatAktivitas();
    }, { passive: true });
  });

  document.addEventListener('keydown', e => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      unduhLogCadangan();
    }
  });

  $('btnRun').onclick = jalankan;
  $('btnReset').onclick = () => {
    mainkanSuara('tombol');
    setupWorkspace();
    logEvent('reset', LV[cur].kode, null);
  };

  $('btn-mulai-main').onclick = () => {
    const pilihan = $('select-akun').value;
    if (!pilihan) { alert('Pilih kode agen terlebih dahulu.'); return; }
    mainkanSuara('tombol');
    mulaiSesiAkun(pilihan);
  };

  $('btnKatalog').onclick = () => {
    mainkanSuara('tombol');
    renderKatalog();
    $('layar-katalog').classList.remove('sembunyi');
  };
  $('btn-tutup-katalog').onclick = () => {
    mainkanSuara('tombol');
    $('layar-katalog').classList.add('sembunyi');
  };
  $('btnResume').onclick = () => {
    mainkanSuara('tombol');
    bukaResume();
  };
  $('btn-tutup-resume').onclick = () => {
    mainkanSuara('tombol');
    $('layar-resume').classList.add('sembunyi');
  };
  $('btnLogout').onclick = () => {
    mainkanSuara('tombol');
    bukaResume();
  };

  $('btn-konfirmasi-logout').onclick = async () => {
    hentikanMusikLatar();
    logEvent('session_finished', `tuntas_${solvedSet.size}_dari_${LV.length}`, 'finished');
    await flushLogs();
    localStorage.removeItem('dio_active_player');
    location.reload();
  };

  const toggleSuara = () => {
    suaraAktif = !suaraAktif;
    $('btnSuara').textContent = suaraAktif ? 'Suara: Nyala' : 'Suara: Mati';
    $('mBtnSuara').textContent = `Suara: ${suaraAktif ? 'Nyala' : 'Mati'}`;
    if (suaraAktif) {
      pastikanAudioSiap();
      mulaiMusikLatar();
      mainkanSuara('tombol');
    } else {
      hentikanMusikLatar();
    }
  };
  $('btnSuara').onclick = toggleSuara;
  $('mBtnSuara').onclick = () => { $('dropdownMenuMobile').classList.add('sembunyi'); toggleSuara(); };
  $('btnMenuMobile').onclick = () => $('dropdownMenuMobile').classList.toggle('sembunyi');
  $('mBtnKatalog').onclick = () => { $('dropdownMenuMobile').classList.add('sembunyi'); renderKatalog(); $('layar-katalog').classList.remove('sembunyi'); };
  $('mBtnResume').onclick = () => { $('dropdownMenuMobile').classList.add('sembunyi'); bukaResume(); };
  $('mBtnLogout').onclick = () => { $('dropdownMenuMobile').classList.add('sembunyi'); bukaResume(); };

  try {
    const tersimpan = JSON.parse(localStorage.getItem('dio_active_player') || 'null');
    if (tersimpan && tersimpan.playerId) {
      mulaiSesiAkun(tersimpan.playerId, tersimpan);
      return;
    }
  } catch (e) {}

  muatDaftarAkun();
}

(document.fonts ? document.fonts.ready : Promise.resolve()).then(init);