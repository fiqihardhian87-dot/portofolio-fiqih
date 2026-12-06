# Catatan untuk Web Portofolio

## Tentang saya
- **Nama:** Fiqih Ardhian
- **Status:** Mahasiswa S1 Pendidikan Guru Sekolah Dasar (PGSD), Universitas PGRI Semarang — semester 5
- **Fokus sekarang:** sedang mendalami AI automation (n8n, bot Telegram, integrasi API)
- **Bio singkat (1 kalimat untuk hero):** Calon guru SD yang suka bikin otomasi — mengubah tugas yang berulang jadi bot yang kerja sendiri.
- **Tentang saya (paragraf):** Saya mahasiswa PGSD semester 5 di Universitas PGRI Semarang yang sedang menekuni AI automation. Saya senang mencari masalah kecil di sekitar kampus lalu menyelesaikannya dengan otomasi, mulai dari membaca cara kerja sebuah website sampai menyambungkannya ke n8n dan Telegram.

## Pengalaman organisasi
- **HIMA PGSD** — [ISI JABATAN, misal: Anggota Divisi ...] — 2024–2025
  - [ISI 1–2 kegiatan/kontribusi, misal: panitia acara ..., mengelola media sosial ...]

## Skill
- n8n (workflow automation)
- Telegram Bot
- HTTP request & reverse engineering API sederhana (login SSO, cookie, form)
- JavaScript dasar (Code node di n8n)
- Prompting AI / Claude
- [TAMBAH skill lain kalau ada, misal: Canva, desain, public speaking]

## Proyek

### 1. Bot Presensi SPADA (n8n + Telegram)
- **Ringkasan:** Bot Telegram yang memberi tahu saat presensi kuliah di SPADA FIP dibuka, lalu mengirim presensi "Present" setelah saya tap tombol ✅ Hadir — tanpa perlu buka SPADA.
- **Masalah:** Sering lupa absen di SPADA, dan sinyal di kelas kadang jelek sehingga susah buka web.
- **Cara kerja:**
  1. Tiap 5 menit di jam kuliah, n8n login ke SIMEKAR (SSO kampus) lalu masuk ke SPADA FIP.
  2. Mengecek apakah presensi mata kuliah yang sedang berlangsung sudah dibuka dosen.
  3. Kalau sudah, bot Telegram mengirim pesan dengan tombol ✅ Hadir.
  4. Setelah tombol ditekan, n8n mengisi form presensi dengan "Present" dan mengirim konfirmasi berhasil/gagal.
- **Tech:** n8n, Telegram Bot API, HTTP Request, JavaScript, Moodle Attendance
- **Hasil:** Sudah teruji — presensi tercatat "Present" di SPADA.
- **File:** `/presensi-spada.json` (siap import ke n8n)
- **Catatan penting untuk pengguna:**
  - Khusus SPADA FIP Universitas PGRI Semarang.
  - Presensi hanya dikirim setelah kamu tap ✅ Hadir — bukan absen otomatis total.
  - Pakai akun dan n8n milikmu sendiri. Jangan bagikan password ke siapa pun.
- **Langkah setup:**
  1. Siapkan n8n (self-host atau n8n cloud).
  2. Buat bot Telegram lewat @BotFather, simpan token sebagai credential Telegram di n8n.
  3. Import `presensi-spada.json` (menu ⋯ → Import from file).
  4. Pilih credential Telegram di 4 node Telegram.
  5. Isi node **Config**: username & password SIMEKAR, chat ID (cek lewat @userinfobot).
  6. Isi jadwal di node **Ada kuliah sekarang?** — `cmid` diambil dari URL halaman PRESENSI MAHASISWA (`.../mod/attendance/view.php?id=XXXXXX`), hari (1 = Senin ... 6 = Sabtu), dan jam mulai dari SIA.
  7. Buka chat dengan bot kamu dan tap Start.
  8. Tes dengan Execute, lalu Publish.
- **Demo:** `/demo-presensi.mp4` [hapus baris ini kalau belum ada video]

### 2. [Proyek berikutnya — coming soon]
- Tampilkan sebagai kartu "Segera hadir" supaya terlihat portofolionya terus berkembang.

## Kontak & sosial media
- Instagram: [ISI, misal @username]
- TikTok: [ISI]
- GitHub: [ISI, kalau ada]
- LinkedIn: [ISI, kalau ada]
- Email: [ISI]
- Dukung saya (opsional): [ISI link Saweria/Trakteer atau hapus baris ini]

## File di folder public
- `foto-profil.jpg` — foto profil
- `presensi-spada.json` — workflow n8n
- `demo-presensi.mp4` — video demo (opsional)
