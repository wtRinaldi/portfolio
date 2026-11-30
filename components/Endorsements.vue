<template>
  <section class="px-4 sm:px-6" aria-labelledby="endorsements-heading">
    <div class="max-w-6xl mx-auto">
      <h2 id="endorsements-heading" class="text-3xl font-bold text-center text-gray-800 mb-10">
        What colleagues say
      </h2>

      <!-- Featured -->
      <div class="grid gap-6 lg:grid-cols-3 items-start">
        <figure
          v-for="e in featured"
          :key="e.name"
          class="m-0 flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          <span class="quote-mark" aria-hidden="true">&ldquo;</span>
          <blockquote class="m-0 text-lg font-medium leading-snug text-gray-900 lg:min-h-[6.25rem]">
            {{ e.pullQuote }}
          </blockquote>

          <figcaption class="mt-5 border-t border-gray-100 pt-4">
            <p class="m-0 font-semibold text-gray-900">{{ e.name }}</p>
            <p class="m-0 text-sm text-gray-600">{{ e.title }} &middot; {{ e.company }}</p>
          </figcaption>

          <details class="full-text mt-4">
            <summary class="cursor-pointer text-sm font-semibold text-blue-600 hover:text-blue-800">
              Read full recommendation
            </summary>
            <div class="mt-3 space-y-3 text-sm leading-relaxed text-gray-700">
              <p v-for="(para, i) in paragraphs(e.statement)" :key="i" class="m-0">{{ para }}</p>
            </div>
          </details>
        </figure>
      </div>

      <!-- Shorter quotes -->
      <div class="mt-6 grid gap-6 md:grid-cols-2 items-start">
        <figure
          v-for="e in supporting"
          :key="e.name"
          class="m-0 rounded-xl border border-gray-200 bg-white/70 p-5"
        >
          <blockquote class="m-0 text-gray-800">&ldquo;{{ e.pullQuote }}&rdquo;</blockquote>
          <figcaption class="mt-3 text-sm text-gray-600">
            <span class="font-semibold text-gray-900">{{ e.name }}</span>
            &middot; {{ e.title }} &middot; {{ e.company }}
          </figcaption>
          <details class="full-text mt-3">
            <summary class="cursor-pointer text-sm font-semibold text-blue-600 hover:text-blue-800">
              Read full recommendation
            </summary>
            <div class="mt-3 space-y-3 text-sm leading-relaxed text-gray-700">
              <p v-for="(para, i) in paragraphs(e.statement)" :key="i" class="m-0">{{ para }}</p>
            </div>
          </details>
        </figure>
      </div>

      <!-- One-liners -->
      <p class="mt-8 text-center text-sm text-gray-600">
        Also recommended by
        <template v-for="(e, i) in alsoRecommended" :key="e.name">
          <span class="font-semibold text-gray-900">{{ e.name }}</span>
          ({{ e.title }}, {{ e.company }}){{ i < alsoRecommended.length - 2 ? ', ' : i === alsoRecommended.length - 2 ? ' and ' : '.' }}
        </template>
      </p>
    </div>
  </section>
</template>

<script setup>
import { endorsements } from '~/data/endorsements'

const featured = endorsements.filter(e => e.tier === 'featured')
const supporting = endorsements.filter(e => e.tier === 'supporting')
const alsoRecommended = endorsements.filter(e => e.tier === 'also')

const paragraphs = text =>
  text.split(/<br\s*\/?>\s*<br\s*\/?>/).map(p => p.replace(/\s+/g, ' ').trim()).filter(Boolean)
</script>

<style scoped>
.quote-mark {
  display: block;
  height: 2.25rem;
  font-size: 4rem;
  line-height: 1;
  font-weight: 900;
  color: #2563eb;
}

.full-text summary {
  list-style: none;
}
.full-text summary::-webkit-details-marker {
  display: none;
}
.full-text summary::after {
  content: ' +';
}
.full-text[open] summary::after {
  content: ' −';
}
</style>
