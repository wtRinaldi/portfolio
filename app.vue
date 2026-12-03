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

// Consistent titles: "Experience | William Rinaldi". Pages without a title get the site default.
// Canonical URL: one address per page (no trailing slash, no query string) for search engines.
// Error pages (404 etc.) get no canonical.
const route = useRoute()
const site = useSiteConfig()
const error = useError()
const canonical = computed(() => site.url + (route.path === '/' ? '/' : route.path.replace(/\/+$/, '')))

useHead({
  titleTemplate: title => title ? `${title} | William Rinaldi` : 'William Rinaldi | Senior Front-End Developer',
  link: computed(() => error.value ? [] : [{ rel: 'canonical', href: canonical.value }]),
  meta: computed(() => error.value ? [] : [{ property: 'og:url', content: canonical.value }])
})

// Link previews (LinkedIn, Slack, iMessage…). Pages set their own og:title/og:description;
// blog posts can swap in their own image. Regenerate the image with `npm run og:image`.
useSeoMeta({
  ogSiteName: 'William Rinaldi',
  ogType: 'website',
  ogImage: `${site.url}/og-image.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'William Rinaldi, Senior Front-End Developer: I turn complex data into interfaces people can actually use.',
  twitterCard: 'summary_large_image'
})
</script>
