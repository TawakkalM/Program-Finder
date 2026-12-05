<script setup>
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Navbar link-teks="Beranda" link-href="#/" />

    <main class="flex-1 flex flex-col items-center justify-center gap-4 p-6">
      <h1 class="text-4xl font-extrabold text-navy">Questionnaire</h1>
      <a href="#/result" class="bg-sky-action text-white font-semibold px-6 py-3 rounded-xl">
        Lihat Rekomendasi
      </a>
    </main>

    <Footer />
  </div>
</template>