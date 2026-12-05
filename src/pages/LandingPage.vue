<script setup>
import Navbar from '../components/Navbar.vue'

const langkah = [
  { no: 1, judul: 'Pilih Jenjang', deskripsi: 'Pilih jenjang dan kelas atau status pendidikanmu saat ini.' },
  { no: 2, judul: 'Ceritakan Tujuan Belajar', deskripsi: 'Pilih tujuan belajar yang paling sesuai dengan kebutuhanmu.' },
  { no: 3, judul: 'Temukan Program', deskripsi: 'Lihat program yang relevan beserta alasan rekomendasinya.' },
]

// Untuk panel preview: SMA ditandai terpilih (hanya tampilan, belum bisa diklik)
const previewJenjang = [
  { nama: 'SD', aktif: false },
  { nama: 'SMP', aktif: false },
  { nama: 'SMA', aktif: true },
  { nama: 'Gap Year', aktif: false },
]

const daftarJenjang = ['SD', 'SMP', 'SMA', 'Gap Year']

function keCaraKerja() {
  document.getElementById('cara-kerja').scrollIntoView()
}
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Navbar
      link-teks="Website Nurul Fikri"
      link-href="https://www.bimbelnurulfikri.id/"
      eksternal
    />

    <main class="flex-1 w-full max-w-[1240px] mx-auto px-5 py-5 md:py-8 flex flex-col gap-5 md:gap-8">

      <!-- HERO -->
      <section class="bg-section border border-line rounded-3xl p-5 md:p-10 grid gap-8 md:gap-10 md:grid-cols-[1fr_440px] md:items-center">
        <div>
          <span class="inline-flex items-center gap-2 bg-white rounded-full px-3 py-1 text-xs font-bold tracking-wide text-teal-deep">
            <span class="w-2 h-2 rounded-full bg-sky-action"></span>
            PROGRAM FINDER · BIMBEL NURUL FIKRI
          </span>

          <h1 class="mt-5 text-[32px] leading-10 md:text-[46px] md:leading-[62px] font-extrabold text-navy">
            Temukan Program Belajar yang Sesuai untukmu
          </h1>
          <p class="mt-4 md:mt-5 text-base leading-[26px] md:text-lg md:leading-7">
            Jawab beberapa pertanyaan singkat dan temukan program bimbingan belajar
            Nurul Fikri yang relevan dengan jenjang serta tujuan belajarmu.
          </p>

          <div class="mt-6 md:mt-7 flex flex-col md:flex-row gap-3 md:gap-4">
            <a
              href="#/finder"
              class="h-12 px-6 inline-flex items-center justify-center rounded-xl bg-white border border-line text-navy text-[15px] font-bold"
            >
              Temukan Program
            </a>
            <button
              type="button"
              @click="keCaraKerja"
              class="h-12 px-6 inline-flex items-center justify-center rounded-xl bg-sky-action text-white text-[15px] font-bold"
            >
              Lihat Cara Kerja
            </button>
          </div>
        </div>

        <!-- Panel preview -->
        <div class="bg-white rounded-3xl p-4 md:p-6">
          <p class="hidden md:block text-xs font-bold tracking-wide text-teal-deep mb-4">JENJANG PENDIDIKAN</p>

          <div class="grid grid-cols-4 md:grid-cols-2 gap-2 md:gap-3">
            <div
              v-for="item in previewJenjang"
              :key="item.nama"
              class="h-16 md:h-[58px] rounded-xl flex justify-center items-start pt-4 text-[13px] md:justify-start md:items-center md:pt-0 md:px-4 md:text-lg font-bold text-navy"
              :class="item.aktif ? 'bg-section border-2 border-sky-action' : 'bg-white border border-line'"
            >
              {{ item.nama }}
            </div>
          </div>

          <div class="mt-4 bg-surface-tint border border-line-sky rounded-xl p-4">
            <span class="inline-flex items-center gap-2 bg-white rounded-full px-3 py-1 text-xs font-bold text-teal-deep">
              <span class="w-2 h-2 rounded-full bg-sky-action"></span>
              Program yang sesuai untukmu
            </span>
            <p class="mt-2 text-lg leading-6 font-bold text-brand-link md:text-navy">Program 10–11 SMA/K</p>
            <p class="hidden md:block mt-1 text-[13px] leading-[18px]">
              Disertai alasan rekomendasi &amp; tautan resmi
            </p>
          </div>
        </div>
      </section>

      <!-- CARA KERJA -->
      <section id="cara-kerja" class="bg-section border border-line rounded-3xl p-5 md:p-10">
        <h2 class="text-2xl leading-8 md:text-[30px] md:leading-[38px] font-bold text-navy">Cara Kerja</h2>
        <p class="mt-2 max-w-[540px]">Tiga langkah sederhana untuk menemukan program belajar yang paling relevan.</p>

        <div class="mt-6 md:mt-8 grid md:grid-cols-3 gap-4 md:gap-6">
          <div
            v-for="item in langkah"
            :key="item.no"
            class="bg-white rounded-[20px] p-5 md:p-6 flex gap-4 md:block"
          >
            <div class="shrink-0 w-9 h-9 rounded-full bg-section text-navy text-[13px] font-bold flex items-center justify-center md:mb-4">
              {{ item.no }}
            </div>
            <div>
              <h3 class="text-lg leading-6 md:text-[22px] md:leading-7 font-bold text-navy">{{ item.judul }}</h3>
              <p class="mt-2 text-[15px] leading-6 text-muted">{{ item.deskripsi }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- PROGRAM UNTUK BERBAGAI JENJANG -->
      <section class="bg-section border border-line rounded-3xl p-5 md:p-10">
        <div class="md:flex md:items-end md:justify-between">
          <div>
            <h2 class="text-2xl leading-8 md:text-[30px] md:leading-[38px] font-bold text-teal-deep">
              Program untuk Berbagai Jenjang
            </h2>
            <p class="mt-2">Kategori jenjang yang dapat dipilih dalam pencarian program.</p>
          </div>
          <a
            href="#/finder"
            class="hidden md:inline-flex h-9 px-4 items-center rounded-xl bg-sky-action text-white text-sm font-bold"
          >
            Mulai Pencarian
          </a>
        </div>

        <div class="mt-6 md:mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <div
            v-for="nama in daftarJenjang"
            :key="nama"
            class="bg-white rounded-[20px] h-14 md:h-20 px-4 md:px-6 flex items-center text-lg md:text-[22px] font-bold text-navy"
          >
            {{ nama }}
          </div>
        </div>
      </section>

      <!-- FOOTER (khusus Landing, sesuai mockup) -->
      <footer class="mt-5 md:mt-8 bg-section border border-line rounded-3xl p-5 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div>
          <img src="/logo-nf.png" alt="Logo Nurul Fikri" class="h-8" />
          <p class="mt-3 text-[13px] leading-[18px] max-w-[560px]">
            Program Finder merupakan pengalaman pencarian program pendukung.
            Informasi lengkap dan pendaftaran tersedia melalui kanal resmi Nurul Fikri.
          </p>
        </div>
        <div class="flex gap-5 text-sm font-bold text-brand-link">
          <a href="https://www.bimbelnurulfikri.id/" target="_blank" rel="noopener noreferrer">Website Nurul Fikri</a>
          <a href="https://psb.bimbelnurulfikri.id/" target="_blank" rel="noopener noreferrer">PSB Online</a>
        </div>
      </footer>

    </main>
  </div>
</template>