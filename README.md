# Website Sistem Pendaftaran Anggota Organisasi Mahasiswa

## Deskripsi
Website sederhana untuk memperkenalkan HIMA Informatika dan memfasilitasi simulasi pendaftaran anggota baru secara online.

## Tujuan
- Menyediakan informasi profil, tujuan, dan kegiatan organisasi.
- Menyediakan formulir pendaftaran anggota.
- Memvalidasi data wajib dan format email.
- Menampilkan notifikasi setelah data lolos validasi.

## Fitur
- Halaman beranda dan profil organisasi.
- Informasi kegiatan organisasi.
- Formulir nama, NIM, email, program studi, dan alasan bergabung.
- Validasi input menggunakan HTML5 dan JavaScript.
- Navigasi responsif untuk layar smartphone.
- Notifikasi berhasil/gagal.

## Teknologi
- HTML5: struktur semantik dan elemen formulir.
- CSS3: desain, layout, media query, dan responsivitas.
- JavaScript: navigasi mobile, validasi formulir, dan notifikasi.

## Struktur Folder
```text
pendaftaran_anggota_organisasi/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Cara Menjalankan
1. Ekstrak folder proyek.
2. Buka folder menggunakan Visual Studio Code.
3. Jalankan `index.html` dengan ekstensi Live Server, atau jalankan server lokal:
   ```bash
   python -m http.server 8000
   ```
4. Buka `http://localhost:8000` di browser.

## Pengujian
1. Pastikan menu Beranda, Tentang, Kegiatan, dan Pendaftaran dapat digunakan.
2. Uji formulir dalam keadaan kosong; pesan validasi harus muncul.
3. Masukkan email dengan format salah; formulir harus ditolak.
4. Masukkan NIM yang bukan 5–20 angka; formulir harus ditolak.
5. Lengkapi seluruh data dengan benar; notifikasi berhasil harus tampil.
6. Uji navigasi dan tata letak pada ukuran layar smartphone.

## Catatan
Proyek ini merupakan demonstrasi front-end. Data pendaftar hanya divalidasi di browser dan belum dikirim atau disimpan ke server/database. Untuk penggunaan organisasi sebenarnya, perlu ditambahkan backend atau layanan penyimpanan data.

## Deployment GitHub Pages
1. Buat repository baru di GitHub.
2. Unggah `index.html`, folder `css`, folder `js`, dan `README.md` ke repository.
3. Buka **Settings → Pages**.
4. Pada bagian Build and deployment, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses deployment selesai. GitHub akan menampilkan URL website pada halaman Pages.
