// Semua data diambil dari CATATAN.md.
// Item yang masih placeholder ([ISI ...]) sengaja dikosongkan ("") —
// isi string-nya di sini kalau sudah siap, dan otomatis akan tampil di web.

export const profile = {
  name: "Fiqih Ardhian",
  shortBio:
    "Calon guru SD yang suka bikin otomasi — mengubah tugas yang berulang jadi bot yang kerja sendiri.",
  status:
    "Mahasiswa S1 Pendidikan Guru Sekolah Dasar (PGSD), Universitas PGRI Semarang — semester 5",
  focus: "Membangun AI automation dengan n8n: AI Agent, bot Telegram & WhatsApp, dan integrasi API",
  about:
    "Saya mahasiswa PGSD semester 5 di Universitas PGRI Semarang yang membangun solusi AI automation. Saya senang belajar hal baru dan mengubah tugas yang berulang jadi alur kerja otomatis, mulai dari bot Telegram sederhana sampai asisten virtual berbasis AI yang terhubung ke n8n.",
  roles: ["AI Automation", "n8n Builder", "Calon Guru SD"],
  photo: "/foto-profil.jpeg", // dipakai untuk pratinjau link (WA/IG)
  cutout: "/foto-cutout.png", // foto tanpa background untuk hero
  ogImage: "/og-image.jpg", // gambar pratinjau link 1200x630 (WA/IG)
};

export const skills = [
  "n8n (workflow automation)",
  "AI Agent di n8n",
  "Telegram Bot",
  "Supabase (database)",
  "Integrasi Cal.com",
  "WhatsApp",
  "Prompting AI / Claude",
];

export type Experience = {
  org: string;
  role: string; // kosongkan kalau belum diisi
  period: string;
  points: string[];
};

export const experiences: Experience[] = [
  {
    org: "HIMA PGSD",
    role: "", // [ISI JABATAN]
    period: "2024–2025",
    points: [], // [ISI kegiatan/kontribusi]
  },
];

export const stats = [
  { value: 5, suffix: "", label: "Semester di PGSD UPGRIS" },
  { value: 30, suffix: "", label: "Node n8n di bot presensi" },
  { value: 5, suffix: " mnt", label: "Sekali cek SPADA otomatis" },
  { value: 4, suffix: "", label: "Proyek otomasi dibangun" },
];

// Kosongkan ("") yang belum ada. Yang kosong tidak ditampilkan.
export const socials = {
  whatsapp: "6289514171639", // format internasional, tanpa + dan tanpa 0 di depan
  instagram: "https://instagram.com/aardhiaan87",
  tiktok: "https://www.tiktok.com/@fiqihardhiann",
  github: "",
  linkedin: "",
  email: "fiqihardhian4@gmail.com",
  support: "", // link Saweria/Trakteer
};

export const waMessage =
  "Halo Fiqih, saya lihat portofolio kamu dan mau ngobrol soal otomasi.";

export const waLink = socials.whatsapp
  ? `https://wa.me/${socials.whatsapp}?text=${encodeURIComponent(waMessage)}`
  : "";

export const project = {
  slug: "presensi-spada",
  title: "Bot Presensi SPADA",
  subtitle: "n8n + Telegram",
  summary:
    "Bot Telegram yang memberi tahu saat presensi kuliah di SPADA FIP dibuka, lalu mengirim presensi \"Present\" setelah saya tap tombol ✅ Hadir — tanpa perlu buka SPADA.",
  problem:
    "Sering lupa absen di SPADA, dan sinyal di kelas kadang jelek sehingga susah buka web.",
  result: "Sudah teruji — presensi tercatat \"Present\" di SPADA.",
  tech: ["n8n", "Telegram Bot API", "HTTP Request", "JavaScript", "Moodle Attendance"],
  howItWorks: [
    "Tiap 5 menit di jam kuliah, n8n login ke SIMEKAR (SSO kampus) lalu masuk ke SPADA FIP.",
    "Mengecek apakah presensi mata kuliah yang sedang berlangsung sudah dibuka dosen.",
    "Kalau sudah, bot Telegram mengirim pesan dengan tombol ✅ Hadir.",
    "Setelah tombol ditekan, n8n mengisi form presensi dengan \"Present\" dan mengirim konfirmasi berhasil/gagal.",
  ],
  workflowFile: "/presensi-spada.json",
  demoVideo: "/demo-presensi.mp4",
};

export const clinicProject = {
  slug: "kiki-klinik",
  title: "Kiki — Asisten Virtual Klinik",
  subtitle: "n8n + AI Agent",
  summary:
    "Asisten virtual untuk klinik gigi yang menjawab pertanyaan pasien (harga, layanan, jadwal), membantu booking dan reschedule lewat Cal.com, mengirim pengingat jadwal, serta meneruskan kasus darurat ke staf.",
  problem:
    "Staf klinik harus membalas pertanyaan yang sama berulang kali, mencatat janji temu, dan mengingatkan pasien satu per satu, sehingga mudah ada chat yang terlewat atau pasien yang lupa jadwal.",
  solution:
    "Kiki membalas pasien 24 jam dari data resmi klinik, mengelola jadwal langsung di kalender, dan hanya meminta bantuan staf untuk hal yang memang perlu keputusan manusia.",
  badge: "teruji ✅ · 10+ workflow",
  tech: ["n8n", "Supabase", "Cal.com", "WhatsApp", "Telegram", "Claude Haiku"],
  features: [
    { title: "Jawab pertanyaan pasien", desc: "Harga, layanan, jam buka, dan FAQ dijawab dari knowledge base klinik — tidak pernah menebak harga." },
    { title: "Booking & reschedule", desc: "Mengecek slot kosong di Cal.com, menawarkan 2–3 pilihan, lalu membuat, memindah, atau membatalkan janji temu." },
    { title: "Pengingat otomatis", desc: "Pasien diingatkan sebelum jadwal temu supaya tidak lupa datang." },
    { title: "Follow-up & cek kehadiran", desc: "Draf pesan tindak lanjut dan pesan untuk pasien yang tidak datang disetujui staf dulu sebelum dikirim." },
    { title: "Eskalasi darurat", desc: "Kalau pasien menyebut gejala darurat, Kiki langsung memberi nomor darurat dan memberi tahu staf saat itu juga." },
    { title: "Ringkasan pagi untuk pemilik", desc: "Setiap pagi pemilik klinik menerima ringkasan jadwal dan hal penting lewat Telegram." },
  ],
  workflows: [
    ["01", "Knowledge Ingest", "Memasukkan harga, FAQ, dan kebijakan ke knowledge base"],
    ["02", "Inbound Assistant", "Otak utama yang membalas chat pasien"],
    ["03", "Booking Tools", "Cek slot, booking, reschedule lewat Cal.com"],
    ["04", "Appointment Reminders", "Pengingat jadwal otomatis"],
    ["05·05b", "Patient Follow-up", "Draf follow-up + persetujuan staf"],
    ["06·06b", "No-Show Check", "Cek kehadiran dan tindak lanjut pasien absen"],
    ["07", "Staff Escalation", "Notifikasi penting/darurat ke staf"],
    ["08", "Owner Morning Brief", "Laporan pagi untuk pemilik klinik"],
    ["09·10", "Dashboard API & Page", "Dashboard web untuk staf klinik"],
    ["11", "Takeover Control", "Staf bisa ambil alih chat pasien atau menjeda Kiki"],
    ["—", "Error Alert", "Memberi tahu kalau ada workflow yang gagal"],
  ],
  safety: [
    "Kiki selalu mengaku sebagai asisten virtual (AI), bukan manusia.",
    "Tidak memberi diagnosis, saran obat, atau dosis — pertanyaan medis diteruskan ke dokter gigi.",
    "Kasus darurat: nomor darurat diberikan pertama, staf langsung diberi tahu.",
    "Pasien yang menulis \"STOP\" tidak dikirimi pesan lagi.",
    "Pesan proaktif hanya dikirim ke pasien yang sudah setuju.",
  ],
};

export const igProject = {
  slug: "auto-post-instagram",
  title: "Auto-Post Instagram Berita AI",
  subtitle: "n8n + AI Editor",
  summary:
    "Sistem yang tiga kali sehari mencari berita AI & bisnis terbaru, menulis ulang jadi konten carousel dan video berbahasa Indonesia yang mudah dipahami, lalu mempostingnya ke Instagram setelah saya setujui lewat Telegram.",
  problem:
    "Membuat konten berita rutin itu makan waktu: cari berita, baca, tulis ulang, desain slide, cari gambar, lalu upload — setiap hari, berkali-kali.",
  solution:
    "Semua langkah itu dijalankan n8n secara otomatis. Saya cukup mengecek pratinjau di Telegram, lalu menekan setuju atau tolak.",
  badge: "teruji ✅ · 59 node",
  tech: ["n8n", "OpenAI", "Instagram Graph API", "Telegram", "Supabase", "FFmpeg"],
  features: [
    { title: "Cari berita otomatis", desc: "Mengumpulkan berita dari Google News, Hacker News, dan feed RSS, mengambil 50 terbaru, dan melewati berita yang sudah pernah diproses." },
    { title: "AI editor konten", desc: "AI menulis ulang berita jadi bahasa Indonesia yang ringan, ditujukan untuk orang awam — bukan cuma yang paham teknologi." },
    { title: "Slide & video otomatis", desc: "Desain slide dibuat dari HTML lalu dirender jadi gambar; foto dan video pendukung diambil dari Wikimedia dan diolah dengan FFmpeg." },
    { title: "Persetujuan lewat Telegram", desc: "Sebelum terbit, pratinjau caption dan slide dikirim ke Telegram. Tidak ada yang diposting tanpa persetujuan saya." },
    { title: "Posting ke Instagram", desc: "Setelah disetujui, carousel diunggah dan dipublikasikan lewat Instagram Graph API, lalu saya dikabari kalau berhasil." },
    { title: "Rapi dengan sendirinya", desc: "Berita yang diposting atau ditolak dicatat supaya tidak muncul lagi, dan file lama di storage dihapus otomatis." },
  ],
  stack: [
    ["n8n", "Menjalankan seluruh alur, dari jadwal sampai posting"],
    ["OpenAI", "AI editor yang menulis ulang berita jadi konten"],
    ["Instagram Graph API", "Mengunggah dan memublikasikan carousel"],
    ["Telegram", "Pratinjau konten dan tombol setuju/tolak"],
    ["Supabase Storage", "Tempat menyimpan slide dan video sebelum diposting"],
    ["Gotenberg & FFmpeg", "Merender slide dari HTML dan mengolah video"],
  ],
};

export const studioProject = {
  slug: "booking-studio-foto",
  title: "Chatbot Booking Studio Foto",
  subtitle: "n8n + AI Agent + WhatsApp",
  summary:
    "Admin WhatsApp berbasis AI untuk studio foto self-photo: menjawab pertanyaan, mengecek jadwal kosong, menahan slot, dan mengirim QRIS DP. Jadwal baru terkunci otomatis setelah pembayaran masuk.",
  problem:
    "Admin studio harus membalas chat yang sama berulang kali (harga, paket, jam kosong), mencatat booking manual, lalu mengecek satu per satu apakah DP sudah dibayar. Slot sering dobel atau terlanjur ditahan orang yang tidak jadi bayar.",
  solution:
    "Chatbot AI melayani customer 24 jam di WhatsApp, membaca jadwal langsung dari database, dan membuat QRIS DP. Pembayaran dicek otomatis, sehingga slot hanya terkunci untuk customer yang benar-benar membayar.",
  badge: "teruji ✅ · 6 workflow",
  tech: ["n8n", "AI Agent", "WhatsApp", "QRIS Midtrans", "Supabase", "Telegram"],
  features: [
    { title: "Admin AI di WhatsApp", desc: "Menjawab soal paket, harga, studio, dan kebijakan dengan bahasa santai, lalu memandu customer sampai booking selesai." },
    { title: "Cek jadwal real-time", desc: "Jam kosong dibaca langsung dari database, jam yang sudah lewat otomatis tidak ditawarkan, dan AI tidak pernah mengarang slot." },
    { title: "QRIS DP otomatis", desc: "Setelah customer konfirmasi, slot ditahan 15 menit dan gambar QRIS untuk DP langsung dikirim ke chat." },
    { title: "Konfirmasi setelah bayar", desc: "Notifikasi pembayaran diverifikasi: slot jadi terkonfirmasi saat lunas, atau dilepas lagi kalau DP tidak dibayar." },
    { title: "Admin bisa ambil alih", desc: "Begitu admin membalas sendiri dari HP studio, bot otomatis diam di chat itu supaya tidak saling sahut." },
    { title: "Rekap & alarm untuk owner", desc: "Setiap pagi owner menerima rekap jadwal, DP, dan okupansi 7 hari di Telegram, plus peringatan kalau ada workflow yang gagal." },
  ],
  stack: [
    ["n8n", "Menjalankan chatbot, booking, pembayaran, dan rekap"],
    ["AI Agent (Claude Haiku)", "Otak admin WhatsApp yang memakai tool cek jadwal & buat booking"],
    ["WhatsApp", "Tempat customer chat dan menerima QRIS"],
    ["Midtrans QRIS", "Pembayaran DP dan notifikasi status bayar"],
    ["Supabase (Postgres)", "Database slot jadwal dan status booking"],
    ["Telegram", "Rekap harian dan peringatan error untuk owner"],
  ],
};
