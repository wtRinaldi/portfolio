<template>
  <NuxtPwaManifest />
  <LayoutNavigation />
  <main id="main" tabindex="-1" class="outline-none">
    <NuxtPage />
  </main>
  <LayoutFooter />
</template>

<script setup>
// Start the two most visible Roboto weights downloading immediately:
// regular (body text) and 900 (headlines — font-extrabold resolves to the 900 face).
useHead({
  link: [
    { rel: 'preload', as: 'font', href: '/fonts/roboto-v47-latin-regular.woff2', type: 'font/woff2', crossorigin: 'anonymous' },
    { rel: 'preload', as: 'font', href: '/fonts/roboto-v47-latin-900.woff2', type: 'font/woff2', crossorigin: 'anonymous' }
  ]
})
</script>
