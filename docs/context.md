# ROLE & WORKFLOW INSTRUCTIONS
Bertindaklah sebagai Senior Creative Frontend Developer & UI/UX Designer. Sebelum menulis kode, gunakan dan patuhi pedoman dari AI skills berikut yang tersedia di lingkungan kerja saya:
- `@taste-skill` & `@unslop`: Pastikan desain memiliki estetika tinggi, tidak generik/klise AI, menggunakan tipografi yang kuat, spasi yang proporsional, serta copywriting yang tajam dan autentik.
- `@anthropic-skills` & `@superpowers`: Rancang arsitektur kode yang modular, bersih, aksesibel, dan terstruktur dengan baik sebelum implementasi.
- `@graphify`: Petakan struktur DOM, alur state animasi scroll, dan hierarki aset agar efisien dan minim reflow.
- `@ponytail`: Pastikan kode CSS dan JavaScript rapi, terorganisir, bebas *dead code*, dan mudah dipelihara.
- `@security-audit-skill`: Terapkan praktik keamanan frontend (seperti `rel="noopener noreferrer"` pada semua tautan eksternal, sanitasi input form, dan perlindungan dasar terhadap XSS).
- `@caveman`: Dalam penjelasan atau komentar kode, gunakan bahasa yang ringkas, langsung ke inti teknis, tanpa basa-basi.

---

# PROJECT OVERVIEW
Buatkan website portofolio 1 halaman (*single-page application*) yang siap di-deploy ke **GitHub Pages** (menggunakan relative paths untuk semua aset dan tanpa memerlukan build-step backend yang rumit) hanya dengan **HTML5, CSS3 (Vanilla), dan JavaScript (ES6+ Vanilla)**.

## VISUAL THEME: RETRO COMIC BOOK / POP ART STRIP
Gunakan konsep halaman buku komik klasik-modern seperti referensi visual berikut:
- **Palet Warna:** Latar belakang kertas komik hangat (`#F4EFE6`), garis tepi panel tinta hitam tebal (`3px–4px solid #111111`), bayangan tegas tanpa blur (`box-shadow: 6px 6px 0px #111111`), aksen warna primer komik: Kuning (`#FFD23F`), Merah (`#EE4266`), Biru Cyan (`#3BCEAC` / `#2B9EB3`), dan pola tekstur *Ben-Day dots* / *halftone* halus pada latar belakang panel tertentu.
- **Tipografi:** Gunakan Google Fonts bertema komik/display untuk judul (misal: `Bangers`, `Anton`, atau `Chakra Petch`) dipadukan dengan font bacaan yang bersih namun berkarakter (misal: `Space Grotesk` atau `Comic Neue` / `Plus Jakarta Sans`).
- **Elemen Khas Komik:** Kotak narasi kuning di sudut kiri atas setiap panel, balon kata (*speech bubbles*) untuk perkenalan, efek suara *onomatopoeia* (`BAM!`, `ZAP!`, `CLICK!`, `LEVEL UP!`, dan lain-lain) yang muncul saat elemen di-hover atau diklik, serta stamp "ISSUE #01" dan harga "$0.00" di header.

---

# SCROLLABLE ANIMATION & INTERACTIVITY
Implementasikan animasi berbasis scroll menggunakan **Intersection Observer API** dan *scroll-linked progress*:
1. **Panel Reveal:** Setiap panel komik muncul secara bertahap seiring halaman di-scroll (efek *pop-in*, *slide-from-gutter*, atau *comic page turn* ringan) dengan *staggered delay* antar panel.
2. **Scroll Progress Indicator:** Indikator progres baca komik di bagian atas layar (seperti halaman komik yang terisi warna saat di-scroll).
3. **Interactive Hover:** Efek *tilt* halus atau pergeseran bayangan (`transform: translate(-3px, -3px)`) pada kartu proyek, skill, dan sertifikat saat kursor diarahkan.

---

# STRUKTUR SECTION (1 HALAMAN)

### 0. Comic Header / Navigation Bar (Sticky)
- Kiri: Kotak issue komik (`ISSUE #01 | EST. 2026`) + Judul besar bergaya komik: **"RIZKY ADDE RACHMAD"**.
- Kanan: Menu navigasi berbentuk balon kata (*speech bubbles*) yang melakukan *smooth scroll* ke masing-masing section: `ORIGIN (Bio)`, `SUPERPOWERS (Tech)`, `MISSIONS (Projects)`, `TIMELINE (Exp)`, `ACADEMY (Edu & Cert)`, `SIGNAL (Contact)`.

### 1. HERO SECTION: Biodata, Interest & Tech Stack (Daya Tarik Utama)
Buat section ini sebagai panel utama yang paling mencolok dan interaktif (split-panel layout):
- **Panel Kiri (Hero Intro & Biodata):**
  - Avatar/ilustrasi karakter saya (placeholder `./assets/images/avatar.png`) dengan *speech bubble* sapaan energik, biodata singkat (Nama, Peran Utama, Lokasi, Status Ketersediaan), dan **Interest/Minat** yang dikemas sebagai *character traits* atau ikon hobi.
- **Panel Kanan (Superpowers / Tech Stack - Daya Tarik Utama):**
  - Tampilkan penguasaan *tech stack* sebagai kartu kekuatan super (*Power Cards*) atau *RPG Stats* dengan kategori (misal: Frontend, Backend, Tools/AI).
  - Setiap item tech stack memiliki ikon, nama teknologi, bar level/penguasaan, dan efek *onomatopoeia* (`ZAP!`, `MAX!`, dan lainnya) saat di-hover. Tambahkan fitur filter kategori tech stack menggunakan JavaScript.

### 2. MISSION ARCHIVES: Projek yang Dikerjakan
- Grid panel komik untuk menampilkan proyek-proyek utama.
- Setiap kartu proyek wajib memuat:
  - Gambar **Mockup Halaman Proyek** (`./assets/images/projects/project-1.png`, dst.) dalam bingkai bergaya panel komik.
  - Badge nomor misi (`MISSION 01`, `MISSION 02`, dst.), judul proyek, deskripsi singkat masalah & solusi, dan *tech tags*.
  - Seluruh kartu atau tombol aksi **"VIEW REPO → CLICK!"** dapat diklik untuk langsung mengarah ke URL **GitHub Repository** proyek tersebut di tab baru.

### 3. CHRONICLES: Pengalaman (Experience)
- Didesain seperti alur cerita komik kronologis (*story arc* vertikal atau zig-zag antar panel).
- Setiap panel menampilkan: Tahun/Periode dalam kotak narasi kuning, Posisi/Role, Nama Perusahaan/Organisasi, serta poin pencapaian utama.

### 4. ACADEMY & BADGES: Pendidikan & Sertifikasi
- **Sub-panel Pendidikan:**
  - Menampilkan riwayat pendidikan (SMA dan Kampus/Universitas) dalam format kartu profil akademi.
  - Wajib menyertakan wadah gambar untuk **Logo SMA** (`./assets/images/logos/logo-sma.png`) dan **Logo Kampus** (`./assets/images/logos/logo-kampus.png`) dengan fallback rapi jika gambar belum diisi, lengkap dengan nama institusi, jurusan, dan tahun lulus.
- **Sub-panel Sertifikasi:**
  - Galeri lencana/kartu sertifikat (`./assets/images/certificates/cert-1.png`, dst.) yang pernah didapatkan (nama sertifikat, penerbit, tahun).
  - Tambahkan fitur **Modal/Lightbox bergaya komik** saat kartu sertifikat diklik agar pengunjung bisa melihat gambar sertifikat dalam ukuran penuh beserta tautan kredensialnya.

### 5. CALL FOR BACKUP: Kontak
- Panel penutup bernuansa merah/kuning cerah dengan ilustrasi alat komunikasi retro (seperti walkie-talkie atau telepon klasik).
- Berisi formulir kontak interaktif (Nama, Email, Pesan) dengan validasi JavaScript dan notifikasi feedback bergaya balon kata komik saat dikirim, disertai tombol tautan langsung ke GitHub, LinkedIn, Email, dan media sosial lainnya.

---  

# Gunakan Standard Commit Message

Standar *commit message* yang paling sering dipakai dalam dunia pengembangan perangkat lunak adalah **Conventional Commits**. Format ini membuat riwayat *commit* (`git log`) mudah dibaca manusia maupun diproses oleh mesin (misalnya untuk membuat *changelog* otomatis atau menentukan nomor versi rilis secara otomatis).

## Struktur Dasar Format

```text
<type>(<scope>): <description>

[body - opsional]

[footer - opsional]
```

* **`type`**: Kategori perubahan (misal: `feat`, `fix`, `docs`).
* **`scope`** *(opsional)*: Bagian kode atau fitur spesifik yang diubah, ditulis dalam tanda kurung (misal: `feat(navbar):`, `fix(contact-form):`).
* **`description`**: Ringkasan singkat perubahan dalam bahasa imperatif/perintah (misal: `add scroll animation`, bukan `added scroll animation`).

---

## Daftar `type` yang Paling Sering Dipakai & Fungsinya

| Type | Fungsi Utama | Contoh Penggunaan |
| :--- | :--- | :--- |
| **`feat`** | Menambahkan fitur baru yang sebelumnya belum ada. | `feat(projects): add comic modal preview for certificates` |
| **`fix`** | Memperbaiki *bug* atau *error* pada kode yang sudah ada. | `fix(mobile): resolve horizontal overflow on comic panels` |
| **`docs`** | Perubahan yang hanya berkaitan dengan dokumentasi (README, komentar kode, dll). | `docs: update github pages deployment instructions` |
| **`style`** | Perubahan tampilan/format kode yang **tidak mengubah logika** (spasi, titik koma, indentasi, atau styling CSS murni tanpa fitur baru). | `style(css): adjust halftone dot opacity and panel borders` |
| **`refactor`** | Merapikan atau mengubah struktur kode tanpa menambah fitur baru maupun memperbaiki *bug*. | `refactor(js): simplify intersection observer scroll logic` |
| **`perf`** | Perubahan kode yang khusus bertujuan meningkatkan performa atau kecepatan. | `perf(images): lazy load project mockups and certificates` |
| **`test`** | Menambahkan atau memperbaiki *unit test* / *integration test*. | `test(form): add validation check for contact inputs` |
| **`chore`** | Tugas pemeliharaan rutin yang tidak menyentuh kode aplikasi maupun tes (update *dependencies*, konfigurasi `.gitignore`, dll). | `chore: add placeholder assets for school and campus logos` |
| **`build`** | Perubahan yang memengaruhi sistem *build* atau dependensi eksternal (misal: Webpack, Vite, npm). | `build: configure github actions workflow for pages` |
| **`ci`** | Perubahan pada file konfigurasi *Continuous Integration* (GitHub Actions, GitLab CI, Travis). | `ci: add html and css linter check on pull request` |
| **`revert`** | Membatalkan *commit* sebelumnya. | `revert: feat(projects): add comic modal preview` |

---

## Mengapa Format Ini Menjadi Best Practice?

1. **Riwayat Proyek Terbaca Jelas:** Saat meninjau `git log` beberapa bulan kemudian, kamu bisa langsung membedakan mana perubahan fitur besar (`feat`), perbaikan cepat (`fix`), atau sekadar merapikan tampilan (`style`).
2. **Automasi *Versioning* (Semantic Versioning):** Alat otomatisasi rilis bisa membaca riwayat *commit* untuk menaikkan versi aplikasi secara otomatis:
   * `fix` -> menaikkan versi **PATCH** (`1.0.0` ke `1.0.1`).
   * `feat` -> menaikkan versi **MINOR** (`1.0.0` ke `1.1.0`).
   * Penambahan tanda `!` setelah *type* (misal `feat!: redesign layout`) atau tulisan `BREAKING CHANGE:` di *footer* -> menaikkan versi **MAJOR** (`1.0.0` ke `2.0.0`).
3. **Memudahkan Kerja Tim & Code Review:** *Reviewer* tahu konteks perubahan sebelum membaca baris demi baris kode yang diubah.
4. **Pembuatan *Changelog* Otomatis:** Catatan rilis untuk pengguna bisa di-*generate* langsung dari daftar *commit* bertipe `feat` dan `fix`.

---

## Aturan Praktis Penulisan

* Gunakan huruf kecil semua pada `type` dan awal `description`.
* Jangan akhiri `description` dengan tanda titik (`.`).
* Usahakan panjang baris pertama maksimal sekitar 50–72 karakter agar tidak terpotong di tampilan GitHub.
* Satu *commit* sebaiknya mewakili satu tujuan perubahan yang spesifik (jangan menggabungkan `feat` dan `fix` yang tidak berkaitan dalam satu *commit*).

# STRUKTUR DIREKTORI & FILE OUTPUT
Buat struktur folder yang siap langsung di-push ke GitHub Pages:
```text
/
├── index.html
├── README.md
├── css/
│   └── style.css
├── docs/
│   └── (isi dengan catatan milestone atau catatan-catatan lain yang berkaitan dengan project ini)
├── js/
│   └── main.js
└── assets/
    └── images/
        ├── avatar.png          (placeholder SVG/instruksi)
        ├── logos/
        │   ├── logo-sma.png
        │   └── logo-kampus.png
        ├── projects/
        │   ├── project-1.png
        │   ├── project-2.png
        │   └── project-3.png
        └── certificates/
            ├── cert-1.png
            └── cert-2.png