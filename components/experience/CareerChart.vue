<template>
  <figure class="m-0 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-sm">
    <figcaption class="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
      <span class="font-semibold text-gray-900">Career at a glance</span>
      <span class="flex items-center gap-4 text-sm text-gray-600">
        <span class="flex items-center gap-1.5"><span class="key key--role" aria-hidden="true" />Full-time &amp; contract</span>
        <span class="flex items-center gap-1.5"><span class="key key--side" aria-hidden="true" />Freelance</span>
      </span>
    </figcaption>

    <div class="chart">
      <!-- Year gridlines + labels share the track column -->
      <div class="track-area" aria-hidden="true">
        <div
          v-for="y in years"
          :key="y.year"
          class="gridline"
          :class="{ 'gridline--minor': !y.labeled }"
          :style="{ left: `${y.pct}%` }"
        >
          <span v-if="y.labeled" class="year">{{ y.short }}</span>
        </div>
        <div class="now" :style="{ left: `${nowPct}%` }"><span>Now</span></div>
      </div>

      <ol class="rows" aria-label="Roles over time">
        <li v-for="r in rows" :key="r.id" class="row">
          <a :href="`#${r.id}`" class="row-link">
            <span class="label">
              <span class="block font-medium text-gray-900">{{ r.company }}</span>
              <span class="block text-xs text-gray-600 tabular-nums">{{ r.range }}</span>
            </span>
            <span class="track">
              <span
                class="bar"
                :class="[r.side ? 'bar--side' : 'bar--role', { 'bar--open': r.open }]"
                :style="{ left: `${r.left}%`, width: `${r.width}%` }"
              />
            </span>
          </a>
        </li>
      </ol>
    </div>
  </figure>
</template>

<script setup>
import { roles, sideRoles } from '~/data/experience'

const toIndex = ym => {
  const [y, m] = ym.split('-').map(Number)
  return y * 12 + (m - 1)
}
const today = new Date()
const nowIndex = today.getFullYear() * 12 + today.getMonth()

const entries = [
  ...roles.map(r => ({ ...r, side: false })),
  ...sideRoles.filter(r => r.start).map(r => ({ ...r, side: true }))
]

const firstYear = Math.min(...entries.map(e => Number(e.start.slice(0, 4))))
const lastYear = today.getFullYear() + 1
const min = firstYear * 12
const max = lastYear * 12
const pct = i => ((i - min) / (max - min)) * 100

const years = Array.from({ length: lastYear - firstYear + 1 }, (_, k) => {
  const year = firstYear + k
  return { year, short: `’${String(year).slice(2)}`, pct: pct(year * 12), labeled: k % 2 === 0 }
})

const nowPct = pct(nowIndex)

const fmtRange = e => {
  const s = e.start.slice(0, 4)
  const end = e.end ? e.end.slice(0, 4) : 'now'
  return s === end ? s : `${s} – ${end}`
}

const rows = entries.map(e => {
  const s = toIndex(e.start)
  const end = e.end ? toIndex(e.end) + 1 : nowIndex + 1
  return {
    id: e.id,
    company: e.company,
    side: e.side,
    open: !e.end,
    range: fmtRange(e),
    left: pct(s),
    width: Math.max(pct(end) - pct(s), 0.8)
  }
})
</script>

<style scoped>
.chart {
  --label: 8.5rem;
  position: relative;
  padding-top: 1.5rem; /* room for year labels */
}
@media (max-width: 480px) {
  .chart { --label: 7rem; }
}

.track-area {
  position: absolute;
  top: 0;
  bottom: 0;
  left: calc(var(--label) + 0.75rem);
  right: 0.25rem;
  pointer-events: none;
}
.gridline {
  position: absolute;
  top: 1.25rem;
  bottom: 0;
  border-left: 1px solid #e5e7eb;
}
.gridline--minor {
  border-left-style: dashed;
  border-left-color: #f0f1f3;
}
.year {
  position: absolute;
  top: -1.35rem;
  transform: translateX(-50%);
  font-size: 0.75rem;
  color: #6b7280;
  font-variant-numeric: tabular-nums;
}
.now {
  position: absolute;
  top: 1.25rem;
  bottom: 0;
  border-left: 2px dotted #111827;
}
.now span {
  position: absolute;
  bottom: -1.25rem;
  transform: translateX(-50%);
  font-size: 0.6875rem;
  font-weight: 600;
  color: #111827;
}

.rows {
  position: relative;
  margin: 0;
  padding: 0 0 1.25rem;
  list-style: none;
}
.row-link {
  display: grid;
  grid-template-columns: var(--label) 1fr;
  gap: 0.75rem;
  align-items: center;
  padding: 0.375rem 0.25rem 0.375rem 0;
  border-radius: 0.5rem;
  text-decoration: none;
}
.row-link:hover {
  background: rgba(243, 244, 246, 0.7);
}
.row-link:hover .bar--role {
  background: #1e40af;
}
.row-link:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
}
.label {
  min-width: 0;
  padding-left: 0.25rem;
  font-size: 0.875rem;
  line-height: 1.3;
}
.track {
  position: relative;
  height: 0.875rem;
}
.bar {
  position: absolute;
  top: 0;
  bottom: 0;
  min-width: 6px;
  border-radius: 9999px;
  transition: background-color 0.15s;
}
.bar--role {
  background: #2563eb;
}
/* Freelance: lighter fill + dashed outline, so it reads differently without relying on hue */
.bar--side {
  background: #dbeafe;
  border: 1.5px dashed #2563eb;
}
/* Ongoing role: fade the right edge into the "now" line */
.bar--open {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  background: linear-gradient(to right, #2563eb 70%, #93c5fd);
}

.key {
  display: inline-block;
  width: 1.25rem;
  height: 0.625rem;
  border-radius: 9999px;
}
.key--role { background: #2563eb; }
.key--side { background: #dbeafe; border: 1.5px dashed #2563eb; }
</style>
