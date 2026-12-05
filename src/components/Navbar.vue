<script setup>
defineProps({
  linkTeks: String,
  linkHref: String,
  eksternal: Boolean,
})
</script>

<template>
  <header class="bg-white border-b border-line">
    <div class="max-w-[1200px] mx-auto px-5 md:px-20 h-16 md:h-[76px] flex items-center justify-between">
      <a href="#/" class="flex items-center gap-4">
        <img src="/logo-nf.png" alt="Logo Nurul Fikri" class="h-8 md:h-10" />
        <span class="hidden md:block w-px h-6 bg-line"></span>
        <span class="hidden md:block text-[15px] font-semibold text-teal-deep">Program Finder</span>
      </a>

      <a
        :href="linkHref"
        :target="eksternal ? '_blank' : '_self'"
        rel="noopener noreferrer"
        class="text-sm font-bold text-brand-link"
      >
        {{ linkTeks }}
      </a>
    </div>
  </header>
</template>