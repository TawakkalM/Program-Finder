<script setup>
import { ref, computed } from 'vue'
import Navbar from '../components/Navbar.vue'
import { jenjang, kelas, tujuan } from '../jawaban.js'

// ---------- DATA ----------
const daftarJenjang = [
  { nama: 'SD', deskripsi: 'Sekolah Dasar', kelas: ['Kelas 4', 'Kelas 5', 'Kelas 6'] },
  { nama: 'SMP', deskripsi: 'Sekolah Menengah Pertama', kelas: ['Kelas 7', 'Kelas 8', 'Kelas 9'] },
  { nama: 'SMA', deskripsi: 'Sekolah Menengah Atas / Kejuruan', kelas: ['Kelas 10', 'Kelas 11', 'Kelas 12'] },
  { nama: 'Gap Year', deskripsi: 'Lulusan SMA/SMK', kelas: ['Lulusan SMA/SMK atau Gap Year'] },
]

const tujuanSD = [
  'Memperkuat literasi dan numerasi',
  'Memahami materi dan tugas sekolah',
  'Mempersiapkan pembelajaran dan ujian sekolah',
]
const tujuanSMP = [
  'Menguasai konsep materi',
  'Mempersiapkan tugas dan ujian sekolah',
  'Mempersiapkan masuk SMA',
]
const tujuanSMA1011 = [
  'Meningkatkan nilai rapor dan mempersiapkan SNBP',
  'Memperkuat penguasaan konsep dan cara belajar',
  'Mempersiapkan TKA',
]
const tujuanSMA12 = ['Mempersiapkan seleksi PTN melalui SNBP, SNBT, atau seleksi mandiri']
const tujuanGapYear = ['Mempersiapkan seleksi masuk PTN setelah lulus SMA/SMK']

// ---------- STATE LOKAL ----------
const langkah = ref(1)       // langkah yang sedang tampil: 1 atau 2
const pesanError = ref('')   // pesan validasi

// ---------- COMPUTED ----------
// Pilihan kelas mengikuti jenjang yang dipilih
const kelasTersedia = computed(() => {
  const dipilih = daftarJenjang.find(item => item.nama === jenjang.value)
  return dipilih ? dipilih.kelas : []
})

// Pilihan tujuan mengikuti jenjang dan kelas
const daftarTujuan = computed(() => {
  if (jenjang.value === 'SD') return tujuanSD
  if (jenjang.value === 'SMP') return tujuanSMP
  if (jenjang.value === 'SMA' && kelas.value === 'Kelas 12') return tujuanSMA12
  if (jenjang.value === 'SMA') return tujuanSMA1011
  return tujuanGapYear
})

// Teks pil di langkah 2, misalnya "SMA · Kelas 10"
const ringkasan = computed(() => {
  if (jenjang.value === 'Gap Year') return 'Gap Year'
  return jenjang.value + ' · ' + kelas.value
})

// ---------- FUNGSI ----------
function pilihJenjang(nama) {
  if (jenjang.value !== nama) {
    jenjang.value = nama
    kelas.value = ''    // jenjang berganti, jadi kelas dan tujuan direset
    tujuan.value = ''
  }
  pesanError.value = ''
}

function pilihKelas(nama) {
  kelas.value = nama
  // Kalau tujuan lama tidak ada di daftar yang baru, reset
  if (!daftarTujuan.value.includes(tujuan.value)) {
    tujuan.value = ''
  }
  pesanError.value = ''
}

function pilihTujuan(nama) {
  tujuan.value = nama
  pesanError.value = ''
}

function lanjutkan() {
  if (jenjang.value === '' || kelas.value === '') {
    pesanError.value = 'Pilih jenjang dan kelas atau status pendidikanmu terlebih dahulu.'
    return
  }
  pesanError.value = ''
  langkah.value = 2
}

function kembali() {
  pesanError.value = ''
  langkah.value = 1
}

function lihatRekomendasi() {
  if (tujuan.value === '') {
    pesanError.value = 'Pilih tujuan belajarmu terlebih dahulu.'
    return
  }
  window.location.hash = '#/result'
}
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Navbar link-teks="Beranda" link-href="#/" />

    <main class="flex-1 w-full max-w-[800px] mx-auto px-5 py-6 md:py-12">
      <section class="bg-section border border-line rounded-3xl p-5 md:p-10">

        <!-- Progress -->
        <div class="flex items-center justify-between">
          <p class="text-xs font-bold tracking-wide text-brand-link">LANGKAH {{ langkah }} DARI 2</p>
          <p v-if="langkah === 1" class="text-[13px]">50% selesai</p>
          <span v-else class="bg-white rounded-full px-3 py-1 text-xs font-bold text-teal-deep">
            {{ ringkasan }}
          </span>
        </div>
        <div class="mt-2 h-2 rounded-full bg-white">
          <div class="h-2 rounded-full bg-sky-action" :class="langkah === 1 ? 'w-1/2' : 'w-full'"></div>
        </div>

        <!-- ================= LANGKAH 1 ================= -->
        <div v-if="langkah === 1">
          <h1 class="mt-8 md:max-w-[600px] text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] font-bold text-navy">
            Kamu saat ini berada di jenjang pendidikan apa?
          </h1>
          <p class="mt-2 text-base leading-[26px]">
            Pilih jenjang pendidikan dan kelasmu saat ini agar kami bisa menemukan program yang sesuai.
          </p>

          <p class="mt-8 md:mt-10 text-sm font-bold text-navy">Jenjang atau status pendidikan</p>
          <div class="mt-3 grid md:grid-cols-2 gap-3 md:gap-5">
            <button
              v-for="item in daftarJenjang"
              :key="item.nama"
              type="button"
              @click="pilihJenjang(item.nama)"
              class="text-left flex items-center justify-between gap-4 rounded-[20px] p-5 md:p-6 border"
              :class="jenjang === item.nama
                ? 'bg-surface-subtle border-sky-action ring-1 ring-sky-action'
                : 'bg-white border-line-sky'"
            >
              <span>
                <span class="block text-lg leading-6 font-bold text-teal-deep">{{ item.nama }}</span>
                <span class="block mt-1 text-[15px] leading-6">{{ item.deskripsi }}</span>
              </span>
              <span
                class="shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center"
                :class="jenjang === item.nama ? 'border-sky-action bg-sky-action' : 'border-muted'"
              >
                <span v-if="jenjang === item.nama" class="w-2 h-2 rounded-full bg-white"></span>
              </span>
            </button>
          </div>

          <!-- Pilihan kelas, hanya muncul setelah jenjang dipilih -->
          <div v-if="kelasTersedia.length > 0" class="mt-8 pt-6 border-t border-line-sky">
            <p class="text-sm font-bold text-navy">Pilih kelas atau status saat ini</p>
            <p class="mt-1 text-[13px] leading-[18px]">Pilihan kelas menyesuaikan jenjang yang kamu pilih.</p>
            <div class="mt-4 flex flex-wrap gap-3">
              <button
                v-for="item in kelasTersedia"
                :key="item"
                type="button"
                @click="pilihKelas(item)"
                class="h-12 px-5 rounded-xl border inline-flex items-center gap-2 text-[15px] font-bold text-teal-deep"
                :class="kelas === item
                  ? 'bg-surface-subtle border-sky-action ring-1 ring-sky-action'
                  : 'bg-white border-line-sky'"
              >
                <span v-if="kelas === item" class="w-2 h-2 rounded-full bg-sky-action"></span>
                {{ item }}
              </button>
            </div>
          </div>

          <p v-if="pesanError" class="mt-6 text-sm font-semibold text-red-600">{{ pesanError }}</p>

          <div class="mt-8 md:mt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <p class="hidden md:block text-[13px] leading-[18px]">Jawaban dapat diubah kapan saja.</p>
            <button
              type="button"
              @click="lanjutkan"
              class="h-12 px-8 w-full md:w-auto rounded-xl bg-sky-action text-white text-[15px] font-bold"
            >
              Lanjutkan
            </button>
          </div>
        </div>

        <!-- ================= LANGKAH 2 ================= -->
        <div v-else>
          <h1 class="mt-8 md:max-w-[600px] text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] font-bold text-navy">
            Apa tujuan utama kamu mengikuti bimbingan belajar?
          </h1>
          <p class="mt-2 text-base leading-[26px]">
            Pilih tujuan yang paling sesuai dengan kebutuhanmu saat ini.
          </p>

          <div class="mt-8 flex flex-col gap-3">
            <button
              v-for="item in daftarTujuan"
              :key="item"
              type="button"
              @click="pilihTujuan(item)"
              class="text-left flex items-center justify-between gap-4 rounded-[20px] px-5 py-4 md:py-5 border bg-surface-subtle"
              :class="tujuan === item
                ? 'border-sky-action ring-1 ring-sky-action'
                : 'border-line-sky'"
            >
              <span class="text-[15px] leading-6 md:text-lg font-semibold text-teal-deep">{{ item }}</span>
              <span
                class="shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center"
                :class="tujuan === item ? 'border-sky-action bg-sky-action' : 'border-muted'"
              >
                <span v-if="tujuan === item" class="w-2 h-2 rounded-full bg-white"></span>
              </span>
            </button>
          </div>

          <p v-if="pesanError" class="mt-6 text-sm font-semibold text-red-600">{{ pesanError }}</p>

          <div class="mt-8 pt-6 border-t border-line-sky flex flex-col-reverse md:flex-row md:justify-between gap-3">
            <button
              type="button"
              @click="kembali"
              class="h-12 px-6 w-full md:w-auto rounded-xl bg-white border border-line text-teal-deep text-[15px] font-bold"
            >
              Kembali
            </button>
            <button
              type="button"
              @click="lihatRekomendasi"
              class="h-12 px-6 w-full md:w-auto rounded-xl bg-sky-action text-white text-[15px] font-bold"
            >
              Lihat Rekomendasi
            </button>
          </div>
        </div>

      </section>
    </main>
  </div>
</template>