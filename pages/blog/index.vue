<template>
  <NuxtLayout name="contained-padded">
    <div class="max-w-3xl mx-auto">
      <header class="mb-10 lg:mb-14">
        <h1 class="page-header !pb-3 text-gray-900 tracking-tight">Writing</h1>
        <p class="m-0 text-lg text-gray-600 max-w-2xl">
          Notes on building data-heavy interfaces, and the work around them.
        </p>
      </header>

      <!-- Featured post -->
      <NuxtLink
        v-if="featured"
        :to="featured._path"
        class="group mb-14 block overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
      >
        <!-- LCP image: load first, and serve a WebP sized to the card (max 768px wide) instead of the 1344px PNG -->
        <NuxtImg
          v-if="featured.img"
          :src="featured.img"
          alt=""
          width="1344"
          height="760"
          sizes="xs:100vw sm:640px md:768px"
          format="webp"
          fetchpriority="high"
          class="block h-auto w-full border-b border-gray-100"
        />
        <div class="p-6 sm:p-8">
          <p class="m-0 mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-blue-600">Featured</p>
          <h2 class="m-0 text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-gray-900 group-hover:text-blue-700 transition-colors">
            {{ featured.title }}
          </h2>
          <p v-if="featured.showDescription" class="m-0 mt-3 text-gray-700 md:text-lg">{{ featured.description }}</p>
          <PostMeta :post="featured" class="mt-4" />
        </div>
      </NuxtLink>

      <!-- All other posts -->
      <h2 class="mb-2 text-sm font-semibold uppercase tracking-[0.12em] text-gray-600">All posts</h2>
      <ul class="m-0 list-none p-0 divide-y divide-gray-200 border-y border-gray-200">
        <li v-for="post in rest" :key="post._path">
          <NuxtLink :to="post._path" class="group block py-6">
            <PostMeta :post="post" />
            <h3 class="m-0 mt-2 text-xl font-bold leading-snug text-gray-900 group-hover:text-blue-700 transition-colors">
              {{ post.title }}
            </h3>
            <p v-if="post.showDescription" class="m-0 mt-1 text-gray-700">{{ post.description }}</p>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </NuxtLayout>
</template>

<script setup>
import { h } from 'vue'

definePageMeta({
  documentDriven: false
})

const description = 'Notes on building data-heavy interfaces, and the work around them.'

useSeoMeta({
  title: 'Writing',
  description,
  ogTitle: 'Writing | William Rinaldi',
  ogDescription: description
})

// Dates are ISO strings (YYYY-MM-DD), so a plain string sort is chronological.
// Posts with `unlisted: true` stay reachable by URL but don't appear here.
const { data: docs } = await useAsyncData('blog-index', () =>
  queryContent('blog').where({ unlisted: { $ne: true } }).sort({ date: -1 }).find()
)

const TAGS = { code: 'Code', teams: 'Teams & culture' }

const countWords = node => {
  if (!node) return 0
  if (node.type === 'text') return node.value.split(/\s+/).filter(Boolean).length
  return (node.children || []).reduce((sum, child) => sum + countWords(child), 0)
}

const normalize = s => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '')

const posts = computed(() => (docs.value || []).map(doc => ({
  ...doc,
  tag: TAGS[doc.type] || doc.type,
  minutes: Math.max(1, Math.round(countWords(doc.body) / 225)),
  // UTC so the server and browser render the same day
  displayDate: new Date(`${doc.date}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
  }),
  // Skip descriptions that just repeat the title
  showDescription: !!doc.description && normalize(doc.description) !== normalize(doc.title)
})))

const featured = computed(() => posts.value.find(p => p.featured))
const rest = computed(() => posts.value.filter(p => p !== featured.value))

// Small inline component for the date · reading time · tag row
const PostMeta = (props) => h('p', { class: 'm-0 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-600' }, [
  h('time', { datetime: props.post.date }, props.post.displayDate),
  h('span', { 'aria-hidden': 'true' }, '·'),
  h('span', `${props.post.minutes} min read`),
  h('span', { 'aria-hidden': 'true' }, '·'),
  h('span', { class: 'rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700' }, props.post.tag)
])
PostMeta.props = ['post']
</script>
