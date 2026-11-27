# Form Portal Area Service Operation - Area Jambi

Website statis untuk mengumpulkan tautan Google Form dalam satu portal. Dibuat menggunakan HTML, CSS, dan JavaScript, sehingga dapat di-host gratis melalui GitHub Pages.

## Isi folder

- `index.html` — struktur halaman website
- `style.css` — desain dan tampilan responsive
- `forms.js` — daftar kategori dan tautan Google Form
- `app.js` — fungsi untuk menampilkan kategori dan daftar formulir
- `assets/mandiri-logo.png` — logo Bank Mandiri yang digunakan pada header

## Cara menambahkan Google Form

1. Buka file `forms.js`.
2. Cari kategori yang sesuai.
3. Tambahkan objek formulir ke dalam array `forms`.
4. Isi `url` dengan tautan Google Form yang lengkap.

Contoh:

```js
{
  title: "Absensi V-Con Area Jambi",
  description: "Absensi peserta kegiatan V-Con",
  url: "https://docs.google.com/forms/d/e/CONTOH_ID/viewform"
}
```

Jika ingin menambahkan kategori baru, tambahkan objek baru pada array `FORM_PORTAL_DATA` dengan format:

```js
{
  id: "nama-kategori",
  title: "Nama Kategori",
  description: "Keterangan singkat kategori.",
  icon: "▤",
  forms: [
    {
      title: "Nama Google Form",
      description: "Keterangan formulir",
      url: "https://docs.google.com/forms/d/e/CONTOH_ID/viewform"
    }
  ]
}
```

Gunakan `id` yang unik untuk setiap kategori. Jika `url` masih kosong, formulir akan ditampilkan sebagai **Link belum tersedia**.

## Cara upload ke GitHub Pages

1. Login ke GitHub dan buat repository baru, misalnya `form-portal-area-jambi`.
2. Pilih repository **Public** (atau pastikan pengaturan Pages organisasi mengizinkan akses yang dibutuhkan).
3. Upload empat file website (`index.html`, `style.css`, `forms.js`, `app.js`) ke root repository. `README.md` juga boleh diunggah.
4. Buka **Settings → Pages**.
5. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
6. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
7. Tunggu proses deployment selesai. GitHub akan menampilkan alamat website pada halaman Pages.

Alamat umumnya:
`https://USERNAME.github.io/NAMA-REPOSITORY/`

## Catatan

- Website ini tidak menyimpan jawaban Google Form. Jawaban tetap dikelola oleh Google Forms.
- Siapa pun yang memiliki akses ke website dapat melihat tautan yang dipublikasikan di dalamnya. Pastikan pengaturan akses masing-masing Google Form sesuai.
- Logo pada header saat ini berupa identitas teks/monogram ASO. Jika tersedia logo resmi yang boleh digunakan, file logo dapat ditambahkan kemudian.
- Setiap perubahan pada `forms.js` perlu di-commit atau di-upload kembali ke repository agar tampil di website online.
