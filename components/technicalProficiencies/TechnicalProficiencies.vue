<template>
  <section class="px-4 sm:px-6" aria-labelledby="focus-heading">
    <div class="max-w-6xl mx-auto">
      <h2 id="focus-heading" class="text-3xl font-bold text-center text-gray-800 mb-3">What I bring</h2>
      <p class="text-center text-gray-600 max-w-2xl mx-auto mb-10">
        The areas I'm strongest in, and the tools I use to deliver them.
      </p>

      <div class="grid gap-6 md:grid-cols-2">
        <article
          v-for="area in areas"
          :key="area.title"
          class="flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          <h3 class="text-xl font-bold text-gray-900 mb-2">{{ area.title }}</h3>
          <p class="m-0 text-gray-700 leading-relaxed">
            {{ area.proof }}
            <NuxtLink
              v-if="area.link"
              :to="area.link.to"
              class="font-semibold text-blue-600 hover:text-blue-800 whitespace-nowrap"
            >
              {{ area.link.label }} &rarr;
            </NuxtLink>
          </p>

          <ul class="tags mt-5 flex flex-wrap gap-2 p-0" :aria-label="`${area.title} tools`">
            <li
              v-for="tag in area.tags"
              :key="tag.name"
              class="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-sm font-medium text-gray-800"
            >
              <img
                v-if="tag.icon"
                :src="tag.icon"
                alt=""
                width="16"
                height="16"
                loading="lazy"
                class="h-4 w-4 object-contain"
              >
              {{ tag.name }}
            </li>
          </ul>
        </article>
      </div>

      <p class="mt-8 text-center text-gray-600">
        Also shipped production work in
        <template v-for="(tag, i) in alsoShipped" :key="tag.name">
          <span class="inline-flex items-center gap-1 font-semibold text-gray-900 align-middle">
            <img :src="tag.icon" alt="" width="16" height="16" loading="lazy" class="h-4 w-4 object-contain">{{ tag.name }}</span>{{ i < alsoShipped.length - 2 ? ', ' : i === alsoShipped.length - 2 ? ', and ' : '.' }}
        </template>
      </p>
    </div>
  </section>
</template>

<script setup>
const areas = [
  {
    title: 'Data visualization & dense UI',
    proof: 'Radiation monitoring, surgical outcome analytics, and financial dashboards — including floating, grouped, stacked bar charts that Plotly doesn\'t support out of the box.',
    link: { to: '/blog/plotly-bar-chart', label: 'See how' },
    tags: [
      { name: 'Plotly.js', icon: '/plotly.svg' },
      { name: 'Chart.js' },
      { name: 'SVG' },
      { name: 'Complex data tables' },
      { name: 'TypeScript', icon: '/typescript.svg' }
    ]
  },
  {
    title: 'Vue ecosystem',
    proof: 'My primary stack for 6+ years, from Vue 2 and Vuex through Vue 3, Pinia, and Nuxt.',
    tags: [
      { name: 'Vue 3', icon: '/vue.svg' },
      { name: 'Nuxt', icon: '/nuxt.svg' },
      { name: 'Pinia', icon: '/pinia.svg' },
      { name: 'TanStack Query' },
      { name: 'Vuex', icon: '/vuex.svg' },
      { name: 'JavaScript', icon: '/javascript.svg' }
    ]
  },
  {
    title: 'Performance & quality',
    proof: 'Led the SEO & page speed squad at Sittercity, improving Core Web Vitals. This site scores 99 on Lighthouse.',
    tags: [
      { name: 'Core Web Vitals' },
      { name: 'SSR' },
      { name: 'Accessibility' },
      { name: 'Semantic HTML', icon: '/html5.svg' }
    ]
  },
  {
    title: 'Design systems',
    proof: 'Built and maintained shared Vue component libraries, documented in Storybook, so teams ship consistent UI faster.',
    tags: [
      { name: 'Storybook', icon: '/storybook.svg' },
      { name: 'Tailwind', icon: '/tailwind.svg' },
      { name: 'CSS', icon: '/css3.svg' },
      { name: 'Vuetify', icon: '/vuetify.svg' },
      { name: 'Quasar', icon: '/quasar.svg' }
    ]
  }
]

const alsoShipped = [
  { name: 'React', icon: '/react.svg' },
  { name: 'Redux', icon: '/redux.svg' },
  { name: 'Angular', icon: '/angular.svg' }
]
</script>

<style scoped>
/* main.css reverts list-style on ul; tags are a plain list of chips */
.tags {
  list-style: none;
}
</style>
