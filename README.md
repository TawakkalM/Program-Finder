# Program Finder – Bimbel Nurul Fikri

## Deskripsi Proyek

Program Finder adalah web app sederhana yang membantu calon siswa dan orang tua menemukan program bimbingan belajar Nurul Fikri yang relevan. Pengguna menjawab dua langkah pertanyaan, yaitu jenjang beserta kelas atau status pendidikan, lalu tujuan belajar. Aplikasi kemudian menampilkan satu program yang sesuai, alasan rekomendasinya, serta tautan ke halaman program dan PSB Online resmi.

Aplikasi terdiri dari tiga halaman utama (Landing, Questionnaire, dan Hasil Rekomendasi) ditambah tampilan Empty State jika tidak ada program yang sesuai. Tampilan responsif untuk desktop maupun mobile. Data program bersifat statis dan tidak memakai backend maupun database. Jawaban pengguna tidak disimpan setelah halaman dimuat ulang.

Demo: https://program-finder-seven.vercel.app/

## Framework dan Teknologi

- **Vue 3** <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" width="20" height="20" align="center" alt="Vue 3" />
- **Vite** <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" width="20" height="20" align="center" alt="Vite" />
- **Tailwind CSS** <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" width="20" height="20" align="center" alt="Tailwind CSS" />
- **JavaScript** <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="20" height="20" align="center" alt="JavaScript" />
- Font **Rubik** dari Google Fonts

## Cara Menjalankan Aplikasi

Prasyarat: Node.js versi 20.19 atau lebih baru (atau 22.12+) dan npm.

1. Clone repositori:

   ```bash
   git clone https://github.com/TawakkalM/Program-Finder.git
   cd Program-Finder
   ```

2. Pasang dependensi:

   ```bash
   npm install
   ```

3. Jalankan server pengembangan:

   ```bash
   npm run dev
   ```

4. Buka alamat yang tampil di terminal, biasanya `http://localhost:5173`.

Untuk membuat versi produksi:

```bash
npm run build
npm run preview
```
