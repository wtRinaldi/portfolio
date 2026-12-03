<template>
  <NuxtLayout name="default">
    <Hero class="mb-16 lg:mb-24"/>
    <Endorsements class="mb-20 lg:mb-28" />
    <Suspense>
      <template #default>
        <LazyTechnicalProficiencies class="mb-20 lg:mb-28" />
      </template>
      <template #fallback>
        <div class="text-center text-sm text-gray-500">Loading skills...</div>
      </template>
    </Suspense>
    <ContactCta />
  </NuxtLayout>
</template>

<script setup>

definePageMeta({
  documentDriven: false
})

const description = 'Senior front-end developer with 10 years turning complex data into usable dashboards, analytics tools, and data-heavy interfaces in Vue, Nuxt, and TypeScript.'

useHead({
  // Full title as-is (skips the " | William Rinaldi" template)
  title: 'William Rinaldi | Senior Front-End Developer · Vue & Nuxt',
  titleTemplate: '%s',
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: 'William Rinaldi | Senior Front-End Developer' },
    { property: 'og:description', content: description }
  ],
  script: [{
    type: 'application/ld+json',
    // Tells search engines who the site is about, so searches for the name connect to it
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'William Rinaldi',
      jobTitle: 'Senior Front-End Developer',
      description,
      url: 'https://williamrinaldi.com/',
      image: 'https://williamrinaldi.com/william-rinaldi.jpg',
      sameAs: [
        'https://www.linkedin.com/in/wtrinaldi/',
        'https://github.com/wtRinaldi'
      ],
      knowsAbout: ['Vue.js', 'Nuxt', 'TypeScript', 'React', 'Data visualization', 'Web accessibility']
    })
  }]
})

</script>