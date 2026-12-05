<script setup>
import { computed } from 'vue'
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
import { jenjang, kelas, tujuan, resetJawaban } from '../jawaban.js'
import { daftarProgram } from '../data/program.js'

// Mencari program yang cocok. Hasilnya undefined jika tidak ada.
const program = computed(() => {
  if (jenjang.value === '' || kelas.value === '' || tujuan.value === '') return undefined

  let id = ''
  if (jenjang.value === 'SD') id = 'sd-4-5-6'
  else if (jenjang.value === 'SMP') id = 'smp-7-8-9'
  else if (jenjang.value === 'SMA' && kelas.value === 'Kelas 12') id = 'ppls'
  else if (jenjang.value === 'SMA') id = 'sma-10-11'
  else if (jenjang.value === 'Gap Year') id = 'ronin'

  return daftarProgram.find(item => item.id === id)
})

// "Kelas 10" ditampilkan menjadi "10"
const kelasTampil = computed(() => kelas.value.replace('Kelas ', ''))
const labelKelas = computed(() => (jenjang.value === 'Gap Year' ? 'Status' : 'Kelas'))

function ulangiPencarian() {
  resetJawaban()
  window.location.hash = '#/finder'
}
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Navbar link-teks="Beranda" link-href="#/" />

    <!-- ============ HASIL REKOMENDASI ============ -->
    <main
      v-if="program"
      class="flex-1 w-full max-w-[800px] mx-auto px-5 pt-5 md:pt-8 flex flex-col gap-5 md:gap-6"
    >
      <!-- Judul -->
      <section class="bg-section border border-line rounded-3xl p-5 md:p-8">
        <p class="text-[13px] leading-[18px] text-navy">
          <a href="#/">Beranda</a> / Hasil Rekomendasi
        </p>
        <h1 class="mt-2 text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] font-bold text-navy">
          Program yang Relevan untukmu
        </h1>
        <p class="mt-3 text-base leading-[26px]">
          Berikut program yang sesuai berdasarkan jenjang, kelas, dan tujuan belajar yang kamu pilih.
        </p>
      </section>

      <!-- Ringkasan jawaban -->
      <section class="bg-section border border-line rounded-3xl p-5 md:px-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
        <div class="grid grid-cols-2 md:flex md:gap-6">
          <div>
            <p class="text-[13px] leading-[18px]">Jenjang</p>
            <p class="mt-1 text-sm leading-5 font-bold text-teal-deep">{{ jenjang }}</p>
          </div>
          <div class="md:pl-6 md:border-l md:border-line-sky">
            <p class="text-[13px] leading-[18px]">{{ labelKelas }}</p>
            <p class="mt-1 text-sm leading-5 font-bold text-teal-deep">{{ kelasTampil }}</p>
          </div>
        </div>
        <div class="pt-4 border-t border-line-sky md:pt-0 md:border-t-0 md:pl-6 md:border-l md:flex-1">
          <p class="text-[13px] leading-[18px]">Tujuan</p>
          <p class="mt-1 text-sm leading-5 font-bold text-teal-deep">{{ tujuan }}</p>
        </div>
        <a
          href="#/finder"
          class="h-8 md:h-12 px-4 md:px-5 self-start md:self-auto inline-flex items-center justify-center rounded-xl bg-sky-action text-white text-[13px] md:text-sm font-bold"
        >
          Ubah Jawaban
        </a>
      </section>

      <!-- Kartu program -->
      <section class="bg-section border border-line rounded-3xl p-5 md:p-10">
        <span class="inline-flex items-center gap-2 bg-white rounded-full px-3 py-1 text-xs font-bold tracking-wide text-teal-deep">
          <span class="w-2 h-2 rounded-full bg-sky-action"></span>
          REKOMENDASI PROGRAM
        </span>

        <h2 class="mt-5 text-2xl leading-8 md:text-[30px] md:leading-[38px] font-bold text-navy">
          Program <span class="text-sky-action">{{ program.nama }}</span>
        </h2>
        <p class="mt-3 text-base leading-[26px] text-navy">{{ program.ringkasan }}</p>

        <div class="mt-6 md:mt-8 bg-white rounded-[20px] p-5 md:p-6">
          <h3 class="text-lg leading-6 font-bold text-teal-deep">Mengapa program ini direkomendasikan?</h3>
          <p class="mt-1 text-[15px] leading-6">{{ program.alasan }}</p>
        </div>

        <div class="mt-6 md:mt-8 pt-6 border-t border-line grid md:grid-cols-3 gap-4 md:gap-6">
          <div>
            <p class="text-xs font-bold tracking-wide text-teal-deep">SASARAN</p>
            <p class="mt-1 text-[15px] leading-6 text-navy">{{ program.sasaran }}</p>
          </div>
          <div>
            <p class="text-xs font-bold tracking-wide text-teal-deep">FOKUS</p>
            <p class="mt-1 text-[15px] leading-6 text-navy">{{ program.fokus }}</p>
          </div>
          <div>
            <p class="text-xs font-bold tracking-wide text-teal-deep">RELEVANSI</p>
            <p class="mt-1 text-[15px] leading-6 text-navy">{{ program.relevansi }}</p>
          </div>
        </div>

        <div class="mt-6 pt-6 border-t border-line">
          <div class="flex flex-col md:flex-row gap-[10px] md:gap-4">
            <a
              :href="program.url"
              target="_blank"
              rel="noopener noreferrer"
              class="h-12 px-8 inline-flex items-center justify-center rounded-xl bg-white border border-line text-teal-deep text-[15px] font-bold"
            >
              Lihat Detail Program
            </a>
            <a
              href="https://psb.bimbelnurulfikri.id/"
              target="_blank"
              rel="noopener noreferrer"
              class="h-12 px-8 inline-flex items-center justify-center rounded-xl bg-sky-action text-white text-[15px] font-bold"
            >
              Daftar melalui PSB Online
            </a>
          </div>
          <button
            type="button"
            @click="ulangiPencarian"
            class="mt-[10px] md:mt-4 h-12 px-6 w-full md:w-auto rounded-xl bg-sky-action text-white text-[15px] font-bold"
          >
            Ulangi Pencarian
          </button>
          <p class="mt-3 text-[13px] leading-[18px] text-center md:text-left">
            Rekomendasi ini adalah panduan awal berdasarkan pilihanmu, bukan konsultasi akademik formal.
          </p>
        </div>
      </section>
    </main>

    <!-- ============ EMPTY STATE ============ -->
    <main v-else class="flex-1 flex items-center justify-center px-5 py-8">
      <section class="w-full max-w-[640px] bg-section border border-line rounded-3xl p-5 md:p-10">
        <h1 class="text-[30px] leading-[38px] font-bold text-navy">Program yang sesuai belum ditemukan</h1>
        <p class="mt-2 text-base leading-[26px]">
          Program yang sesuai belum dapat ditemukan berdasarkan pilihanmu. Periksa kembali jenjang dan kelas,
          atau hubungi Nurul Fikri untuk memperoleh informasi lebih lanjut.
        </p>
        <div class="mt-6 flex flex-col md:flex-row gap-3 md:gap-4">
          <a
            href="#/finder"
            class="h-12 px-8 inline-flex items-center justify-center rounded-xl bg-white border border-line text-teal-deep text-[15px] font-bold"
          >
            Ubah Pilihan
          </a>
          <a
            href="https://www.bimbelnurulfikri.id/"
            target="_blank"
            rel="noopener noreferrer"
            class="h-12 px-8 inline-flex items-center justify-center rounded-xl bg-sky-action text-white text-[15px] font-bold"
          >
            Kunjungi Website Nurul Fikri
          </a>
        </div>
      </section>
    </main>

    <Footer />
  </div>
</template>