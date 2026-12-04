<script setup>
import { ref, computed } from 'vue'
import LandingPage from './pages/LandingPage.vue'
import FinderPage from './pages/FinderPage.vue'
import ResultPage from './pages/ResultPage.vue'

// Membaca hash di URL. "#/finder" menjadi "/finder".
// Jika hash kosong, dianggap "/" (beranda).
function bacaHash() {
  return window.location.hash.slice(1) || '/'
}

// State reaktif: menyimpan alamat halaman saat ini
const currentPath = ref(bacaHash())

// Dipanggil setiap hash di URL berubah
function updatePath() {
  currentPath.value = bacaHash()
}
window.addEventListener('hashchange', updatePath)

// Menentukan halaman mana yang tampil
const currentPage = computed(() => {
  if (currentPath.value === '/finder') return 'finder'
  if (currentPath.value === '/result') return 'result'
  return 'landing'
})
</script>

<template>
  <LandingPage v-if="currentPage === 'landing'" />
  <FinderPage v-else-if="currentPage === 'finder'" />
  <ResultPage v-else />
</template>