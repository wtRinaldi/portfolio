<template>
  <NuxtLayout name="contained-padded">
    <div class="max-w-5xl mx-auto">
      <!-- Header -->
      <header class="mb-10 lg:mb-14">
        <p class="text-sm font-semibold uppercase tracking-[0.14em] text-blue-600 mb-3">Experience</p>
        <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] text-gray-900 mb-5 max-w-3xl">
          Ten years of building interfaces for data-heavy products.
        </h1>
        <p class="text-gray-700 md:text-lg leading-relaxed max-w-2xl mb-8">
          Front ends for healthcare, insurance, finance, and compliance platforms in Vue, React, and TypeScript,
          plus the component libraries, test suites, and architecture that keep them maintainable.
        </p>
        <div class="flex flex-wrap gap-3">
          <a
            href="/WilliamRinaldi_resume.pdf"
            download
            class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
          >
            <Icon name="mdi:download" class="text-xl" aria-hidden="true" />
            Download résumé
            <span class="text-sm font-normal text-blue-100">PDF</span>
          </a>
          <a
            href="https://www.linkedin.com/in/wtrinaldi/"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-3 font-semibold text-gray-900 hover:border-gray-400 transition-colors"
          >
            <Icon name="mdi:linkedin" class="text-xl" aria-hidden="true" />
            LinkedIn
          </a>
        </div>
      </header>

      <!-- At a glance -->
      <dl class="stats grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <div v-for="s in stats" :key="s.label" class="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
          <dt class="text-sm text-gray-600 leading-snug">{{ s.label }}</dt>
          <dd class="m-0 order-first text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 tabular-nums">{{ s.value }}</dd>
        </div>
      </dl>

      <ExperienceCareerChart class="mb-16 lg:mb-20" />

      <!-- Roles -->
      <h2 class="sr-only">Roles</h2>
      <ol class="timeline">
        <li
          v-for="r in rolesView"
          :id="r.id"
          :key="r.id"
          class="entry"
          :class="{ 'entry--current': !r.end }"
        >
          <span class="dot" aria-hidden="true" />

          <p class="meta">
            <span class="font-semibold text-gray-900 tabular-nums">{{ r.dates }}</span>
            <span aria-hidden="true">·</span>
            <span class="tabular-nums">{{ r.duration }}</span>
            <template v-if="r.location">
              <span aria-hidden="true">·</span>
              <span>{{ r.location }}</span>
            </template>
            <span class="domain">{{ r.domain }}</span>
          </p>

          <article class="card">
            <header class="mb-4">
              <h3 class="text-2xl font-bold tracking-tight text-gray-900 m-0">{{ r.company }}</h3>
              <p class="m-0 mt-1 text-gray-700">
                <span class="font-medium">{{ r.title }}</span>
                <template v-if="r.via"><span class="text-gray-500"> · {{ r.via }}</span></template>
              </p>
            </header>

            <p class="text-gray-700 leading-relaxed m-0">{{ r.summary }}</p>

            <!-- Award -->
            <div v-if="r.award" class="award">
              <Icon name="mdi:trophy-outline" class="text-2xl flex-none text-amber-700" aria-hidden="true" />
              <div>
                <p class="m-0 font-semibold text-gray-900">{{ r.award.title }}</p>
                <p class="m-0 text-sm text-gray-700">{{ r.award.detail }}</p>
              </div>
            </div>

            <!-- Projects (feature role) -->
            <div v-if="r.projects" class="mt-6 grid gap-4">
              <section v-for="p in r.projects" :key="p.name" class="project">
                <div class="flex flex-wrap items-start justify-between gap-x-6 gap-y-3 mb-3">
                  <div>
                    <p class="m-0 text-xs font-semibold uppercase tracking-[0.12em] text-gray-500">{{ p.kind }}</p>
                    <h4 class="m-0 mt-1 text-lg font-bold text-gray-900">
                      <a v-if="p.href" :href="p.href" target="_blank" rel="noopener" class="inline-link">
                        {{ p.name }}<Icon name="mdi:arrow-top-right" class="ml-0.5 text-base align-[-2px]" aria-hidden="true" />
                        <span class="sr-only">(opens in a new tab)</span>
                      </a>
                      <template v-else>{{ p.name }}</template>
                    </h4>
                    <p class="m-0 mt-1 text-sm text-gray-600">{{ p.blurb }}</p>
                  </div>
                  <p v-if="p.metric" class="metric m-0">
                    <span class="block text-2xl font-extrabold tracking-tight text-gray-900 tabular-nums">{{ p.metric.value }}</span>
                    <span class="block text-xs text-gray-600">{{ p.metric.label }}</span>
                  </p>
                </div>
                <ul class="highlights">
                  <li v-for="(h, i) in p.highlights" :key="i">
                    <template v-if="typeof h === 'string'">{{ h }}</template>
                    <template v-else>
                      {{ h.text }}
                      <NuxtLink :to="h.link.to" class="inline-link whitespace-nowrap">{{ h.link.label }} &rarr;</NuxtLink>
                    </template>
                  </li>
                </ul>
              </section>
            </div>

            <ul v-else class="highlights mt-5">
              <li v-for="(h, i) in r.highlights" :key="i">{{ h }}</li>
            </ul>

            <ul class="chips mt-6" :aria-label="`Tools used at ${r.company}`">
              <li v-for="t in r.stack" :key="t">{{ t }}</li>
            </ul>

            <figure v-if="r.quote" class="quote">
              <blockquote class="m-0 text-gray-800">&ldquo;{{ r.quote.text }}&rdquo;</blockquote>
              <figcaption class="mt-2 text-sm text-gray-600">
                <span class="font-semibold text-gray-900">{{ r.quote.name }}</span> · {{ r.quote.title }}
              </figcaption>
            </figure>
          </article>
        </li>
      </ol>

      <!-- Before & alongside -->
      <section class="mt-20 lg:mt-24" aria-labelledby="alongside-heading">
        <h2 id="alongside-heading" class="section-title">Alongside &amp; before</h2>
        <div class="grid gap-4 md:grid-cols-2">
          <article v-for="s in sideRoles" :key="s.id" :id="s.id" class="rounded-xl border border-gray-200 bg-white p-6">
            <p class="m-0 text-sm font-semibold text-gray-600 tabular-nums">{{ s.years }}</p>
            <h3 class="m-0 mt-1 text-xl font-bold text-gray-900">{{ s.company }}</h3>
            <p class="m-0 mt-0.5 text-gray-700 font-medium">{{ s.title }}</p>
            <p v-if="s.metric" class="m-0 mt-4">
              <span class="text-3xl font-extrabold tracking-tight text-gray-900 tabular-nums">{{ s.metric.value }}</span>
              <span class="ml-2 text-sm text-gray-600">{{ s.metric.label }}</span>
            </p>
            <p class="m-0 mt-3 text-gray-700 leading-relaxed">{{ s.summary }}</p>
          </article>
        </div>
      </section>

      <!-- Toolkit + education -->
      <section class="mt-20 lg:mt-24 grid gap-10 lg:grid-cols-[2fr_1fr]" aria-labelledby="toolkit-heading">
        <div>
          <h2 id="toolkit-heading" class="section-title">Toolkit</h2>
          <dl class="toolkit">
            <div v-for="g in toolkit" :key="g.label" class="toolkit-row">
              <dt>{{ g.label }}</dt>
              <dd>
                <ul class="chips">
                  <li v-for="t in g.items" :key="t">{{ t }}</li>
                </ul>
              </dd>
            </div>
          </dl>
        </div>

        <div>
          <h2 class="section-title">Education</h2>
          <div class="rounded-xl border border-gray-200 bg-white p-6">
            <Icon name="mdi:school-outline" class="text-3xl text-gray-500" aria-hidden="true" />
            <p class="m-0 mt-3 text-lg font-bold text-gray-900">B.S., Information Science</p>
            <p class="m-0 mt-1 text-gray-700">The Pennsylvania State University</p>
          </div>
        </div>
      </section>

      <ContactCta class="mt-20 lg:mt-28" />
    </div>
  </NuxtLayout>
</template>

<script setup>
import { roles, sideRoles, toolkit } from '~/data/experience'
import { endorsements } from '~/data/endorsements'

definePageMeta({
  documentDriven: false
})

const description = 'Ten years of front-end work across healthcare, insurance, finance, and compliance: Vue, React, TypeScript, and data visualization.'

useSeoMeta({
  title: 'Experience',
  description,
  ogTitle: 'Experience | William Rinaldi',
  ogDescription: description
})

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const fmt = ym => {
  const [y, m] = ym.split('-').map(Number)
  return `${MONTHS[m - 1]} ${y}`
}
const months = (start, end) => {
  const [sy, sm] = start.split('-').map(Number)
  const now = new Date()
  const [ey, em] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1]
  return (ey - sy) * 12 + (em - sm) + 1
}
const duration = n => {
  const y = Math.floor(n / 12)
  const m = n % 12
  return [y && `${y} yr${y > 1 ? 's' : ''}`, m && `${m} mo${m > 1 ? 's' : ''}`].filter(Boolean).join(' ')
}

const rolesView = roles.map(r => {
  const q = r.quoteFrom && endorsements.find(e => e.name === r.quoteFrom)
  return {
    ...r,
    dates: `${fmt(r.start)} – ${r.end ? fmt(r.end) : 'Present'}`,
    duration: duration(months(r.start, r.end)),
    quote: q && { text: q.pullQuote || q.statement, name: q.name, title: q.title }
  }
})

const stats = [
  { value: '10', label: 'years building production front ends' },
  { value: '5', label: 'industries, from healthcare to finance' },
  { value: '$500K', label: 'a year saved by an internal platform I led' },
  { value: 'GOLD', label: '2025 Digital Health Award for ZBEdge® Analytics' }
]
</script>

<style scoped>
.stats > div {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

/* ---------- Timeline ---------- */
.timeline {
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
}
.timeline::before {
  content: '';
  position: absolute;
  top: 0.5rem;
  bottom: 0;
  left: 0.4375rem;
  width: 2px;
  background: linear-gradient(to bottom, #d1d5db 85%, transparent);
}
.entry {
  position: relative;
  padding-left: 2.25rem;
  scroll-margin-top: 6rem;
}
.entry + .entry {
  margin-top: 3rem;
}
.dot {
  position: absolute;
  left: 0;
  top: 0.3rem;
  width: 1rem;
  height: 1rem;
  border-radius: 9999px;
  background: #fff;
  border: 2px solid #6b7280;
}
.entry--current .dot {
  background: #2563eb;
  border-color: #2563eb;
  box-shadow: 0 0 0 4px #dbeafe;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 0.5rem;
  margin: 0 0 0.75rem;
  font-size: 0.875rem;
  color: #4b5563;
}
.domain {
  margin-left: 0.25rem;
  padding: 0.0625rem 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #374151;
  background: #fff;
}

.card {
  border: 1px solid #e5e7eb;
  border-radius: 1rem;
  background: #fff;
  padding: 1.5rem;
  box-shadow: 0 1px 2px rgba(17, 24, 39, 0.05);
}
@media (min-width: 640px) {
  .card { padding: 2rem; }
}
.entry:target .card {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px #dbeafe;
}

.award {
  display: flex;
  gap: 0.875rem;
  align-items: flex-start;
  margin-top: 1.25rem;
  padding: 0.875rem 1rem;
  border: 1px solid #fde68a;
  border-radius: 0.75rem;
  background: #fffbeb;
}

.project {
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  background: #f9fafb;
  padding: 1.25rem;
}

/* Phones: less nested padding so text columns stay readable */
@media (max-width: 639px) {
  .timeline::before { left: 0.3125rem; }
  .entry { padding-left: 1.5rem; }
  .dot { width: 0.75rem; height: 0.75rem; top: 0.375rem; }
  .card { padding: 1.25rem; }
  .project { padding: 1rem; margin: 0 -0.5rem; }
}
.metric {
  text-align: right;
}
@media (max-width: 480px) {
  .metric { text-align: left; }
}

.highlights {
  display: grid;
  gap: 0.625rem;
  padding: 0;
  list-style: none;
  color: #374151;
  line-height: 1.6;
}
.highlights > li {
  position: relative;
  padding-left: 1.25rem;
}
.highlights > li::before {
  content: '';
  position: absolute;
  left: 0.125rem;
  top: 0.62em;
  width: 0.5rem;
  height: 2px;
  background: #2563eb;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0;
  padding: 0;
  list-style: none;
}
.chips > li {
  padding: 0.25rem 0.75rem;
  border: 1px solid #e5e7eb;
  border-radius: 9999px;
  background: #f9fafb;
  font-size: 0.875rem;
  font-weight: 500;
  color: #1f2937;
}

.quote {
  margin: 1.5rem 0 0;
  padding: 1rem 0 0 1.25rem;
  border-top: 1px solid #f3f4f6;
  position: relative;
}
.quote::before {
  content: '';
  position: absolute;
  left: 0;
  top: 1rem;
  bottom: 0.25rem;
  width: 3px;
  border-radius: 9999px;
  background: #2563eb;
}

.inline-link {
  color: #2563eb;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-thickness: 1px;
}
.inline-link:hover {
  color: #1e40af;
}

/* ---------- Lower sections ---------- */
.section-title {
  margin: 0 0 1.25rem;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: #111827;
}

.toolkit {
  margin: 0;
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  background: #fff;
  overflow: hidden;
}
.toolkit-row {
  display: grid;
  gap: 0.5rem;
  padding: 1rem 1.25rem;
}
.toolkit-row + .toolkit-row {
  border-top: 1px solid #f3f4f6;
}
@media (min-width: 640px) {
  .toolkit-row {
    grid-template-columns: 11rem 1fr;
    align-items: center;
    gap: 1rem;
  }
}
.toolkit dt {
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
}
.toolkit dd {
  margin: 0;
}
</style>
