<template>
  <figure class="hero-chart relative m-0 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-lg text-left">
    <figcaption class="mb-4 flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
      <div>
        <p class="m-0 text-sm font-medium text-gray-600">Monthly active users</p>
        <p class="m-0 mt-1 text-[2.5rem] font-bold leading-none tabular-nums text-gray-900">
          {{ formatK(headline.total) }}
        </p>
        <p class="m-0 mt-2 text-sm text-gray-600">
          <span class="font-semibold text-gray-900">&#9650; {{ headline.change }}%</span>
          since Jan &middot; sample data
        </p>
      </div>

      <div class="flex flex-wrap gap-2" role="group" aria-label="Show or hide platforms">
        <button
          v-for="s in series"
          :key="s.key"
          type="button"
          class="legend-btn"
          :aria-pressed="visible[s.key]"
          :title="isLastVisible(s.key) ? 'At least one platform stays visible' : `Toggle ${s.name}`"
          @click="toggle(s.key)"
        >
          <span class="swatch" :style="{ background: s.color }" aria-hidden="true" />
          {{ s.name }}
        </button>
      </div>
    </figcaption>

    <div
      ref="plotWrap"
      class="plot relative outline-none"
      tabindex="0"
      role="group"
      aria-label="Monthly active users chart. Use left and right arrow keys to read each month."
      @keydown="onKey"
      @blur="active = null"
      @pointerleave="active = null"
    >
      <svg
        :width="width"
        :height="HEIGHT"
        :viewBox="`0 0 ${width} ${HEIGHT}`"
        :style="{ height: `${HEIGHT}px` }"
        class="block w-full overflow-visible"
        aria-hidden="true"
      >
        <!-- Grid + y-axis -->
        <g>
          <g v-for="t in ticks" :key="t.value">
            <line
              :x1="M.left" :x2="M.left + plotW"
              :y1="t.y" :y2="t.y"
              :class="t.value === 0 ? 'baseline' : 'grid'"
            />
            <text :x="M.left - 8" :y="t.y" class="axis" text-anchor="end" dominant-baseline="middle">
              {{ t.value }}K
            </text>
          </g>
        </g>

        <!-- Hover band -->
        <rect
          v-if="active !== null"
          :x="columns[active].cx - band / 2 + 2"
          :y="M.top"
          :width="band - 4"
          :height="plotH"
          rx="6"
          class="hover-band"
        />

        <!-- Bars -->
        <g
          v-for="(col, i) in columns"
          :key="col.month"
          class="column"
          :style="{ transformOrigin: `0px ${BASELINE}px`, animationDelay: `${i * 35}ms` }"
        >
          <path v-for="seg in col.segs" :key="seg.key" :d="seg.d" :fill="seg.color" />
        </g>

        <!-- Direct labels on the latest month -->
        <g class="direct-labels">
          <text
            v-for="l in directLabels"
            :key="l.key"
            :x="l.x"
            :y="l.y"
            :opacity="l.opacity"
            class="direct-label"
            dominant-baseline="middle"
          >
            {{ l.name }}
          </text>
        </g>

        <!-- X-axis -->
        <text
          v-for="(col, i) in columns"
          v-show="band >= 30 || i % 2 === 0"
          :key="`x-${col.month}`"
          :x="col.cx"
          :y="BASELINE + 18"
          class="axis"
          text-anchor="middle"
        >
          {{ col.month }}
        </text>

        <!-- Hit targets: full-height bands, larger than the marks -->
        <rect
          v-for="(col, i) in columns"
          :key="`hit-${col.month}`"
          :x="col.cx - band / 2"
          :y="M.top"
          :width="band"
          :height="plotH + M.bottom"
          fill="transparent"
          @pointerenter="active = i"
          @click="active = i"
        />
      </svg>

      <!-- Tooltip -->
      <div
        v-if="active !== null"
        class="tooltip"
        :style="tooltipStyle"
        role="status"
      >
        <p class="m-0 mb-1 font-semibold text-gray-900">{{ columns[active].month }}</p>
        <ul class="m-0 list-none p-0">
          <li v-for="row in tooltipRows" :key="row.key" class="flex items-center justify-between gap-4">
            <span class="flex items-center gap-2 text-gray-600">
              <span class="swatch" :style="{ background: row.color }" aria-hidden="true" />{{ row.name }}
            </span>
            <span class="tabular-nums text-gray-900">{{ formatK(row.value) }}</span>
          </li>
        </ul>
        <p class="m-0 mt-1 flex justify-between gap-4 border-t border-gray-100 pt-1 text-gray-600">
          Total <span class="tabular-nums font-semibold text-gray-900">{{ formatK(columns[active].total) }}</span>
        </p>
      </div>
    </div>

    <!-- Table view for screen readers -->
    <table class="sr-only">
      <caption>Monthly active users by platform, in thousands (sample data)</caption>
      <thead>
        <tr>
          <th scope="col">Month</th>
          <th v-for="s in series" :key="s.key" scope="col">{{ s.name }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(m, i) in MONTHS" :key="m">
          <th scope="row">{{ m }}</th>
          <td v-for="s in series" :key="s.key">{{ s.values[i] }}</td>
        </tr>
      </tbody>
    </table>
  </figure>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'

// Illustrative sample data (thousands) — labelled "sample data" in the UI.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const series = [
  { key: 'web', name: 'Web', color: 'var(--series-1)', values: [42, 44, 47, 46, 50, 53, 55, 58, 57, 61, 64, 68] },
  { key: 'ios', name: 'iOS', color: 'var(--series-2)', values: [18, 19, 21, 22, 24, 25, 27, 29, 31, 32, 34, 36] },
  { key: 'android', name: 'Android', color: 'var(--series-3)', values: [12, 13, 13, 15, 16, 18, 19, 21, 22, 24, 25, 27] }
]

const HEIGHT = 240
const M = { top: 10, right: 64, bottom: 26, left: 38 }
const BASELINE = HEIGHT - M.bottom
const GAP = 2
const RADIUS = 4

const width = ref(520) // SSR default; measured on mount
const plotWrap = ref(null)
const active = ref(null)

const visible = reactive(Object.fromEntries(series.map(s => [s.key, true])))
const weights = reactive(Object.fromEntries(series.map(s => [s.key, 1])))

// ---- scale ----
function niceStep (max) {
  const rough = max / 4
  const mag = 10 ** Math.floor(Math.log10(rough))
  const n = rough / mag
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * mag
}
function targetScale () {
  const max = Math.max(...MONTHS.map((_, i) =>
    series.reduce((sum, s) => sum + (visible[s.key] ? s.values[i] : 0), 0)))
  const step = niceStep(max)
  return { step, max: Math.ceil(max / step) * step }
}
const initial = targetScale()
const scaleMax = ref(initial.max)
const tickStep = ref(initial.step)

// ---- geometry ----
const plotW = computed(() => width.value - M.left - M.right)
const plotH = HEIGHT - M.top - M.bottom
const band = computed(() => plotW.value / MONTHS.length)
const barW = computed(() => Math.min(24, band.value * 0.62))
const yOf = v => BASELINE - (v / scaleMax.value) * plotH

function barPath (cx, top, bottom, w, r) {
  const x0 = cx - w / 2
  const x1 = cx + w / 2
  r = Math.max(0, Math.min(r, bottom - top, w / 2))
  return `M${x0},${bottom}V${top + r}Q${x0},${top} ${x0 + r},${top}H${x1 - r}Q${x1},${top} ${x1},${top + r}V${bottom}Z`
}

const columns = computed(() => MONTHS.map((month, i) => {
  const cx = M.left + band.value * (i + 0.5)
  let acc = 0
  const raw = []
  for (const s of series) {
    const v = s.values[i] * weights[s.key]
    if (v < 0.01) continue
    raw.push({ key: s.key, color: s.color, top: yOf(acc + v), bottom: yOf(acc) })
    acc += v
  }
  const segs = raw.map((seg, j) => {
    const bottom = j === 0 ? seg.bottom : seg.bottom - GAP
    const top = Math.min(seg.top, bottom)
    const isTop = j === raw.length - 1
    return { ...seg, top, bottom, d: barPath(cx, top, bottom, barW.value, isTop ? RADIUS : 0) }
  })
  return { month, cx, segs, total: acc }
}))

const ticks = computed(() => {
  const out = []
  for (let v = 0; v <= scaleMax.value + 0.001; v += tickStep.value) {
    out.push({ value: Math.round(v * 10) / 10, y: yOf(v) })
  }
  return out
})

const directLabels = computed(() => {
  const last = columns.value[columns.value.length - 1]
  return last.segs
    .filter(seg => seg.bottom - seg.top >= 12)
    .map(seg => {
      const s = series.find(x => x.key === seg.key)
      return {
        key: seg.key,
        name: s.name,
        x: last.cx + barW.value / 2 + 8,
        y: (seg.top + seg.bottom) / 2,
        opacity: weights[seg.key]
      }
    })
})

// ---- headline ----
const headline = computed(() => {
  const totalAt = i => series.reduce((sum, s) => sum + s.values[i] * weights[s.key], 0)
  const first = totalAt(0)
  const last = totalAt(MONTHS.length - 1)
  return { total: last, change: first > 0 ? Math.round(((last - first) / first) * 100) : 0 }
})

const formatK = v => `${Math.round(v)}K`

// ---- tooltip ----
const tooltipRows = computed(() => {
  if (active.value === null) return []
  return series
    .filter(s => visible[s.key])
    .map(s => ({ key: s.key, name: s.name, color: s.color, value: s.values[active.value] }))
    .reverse() // match the stack, top to bottom
})

const tooltipStyle = computed(() => {
  const cx = columns.value[active.value].cx
  const flip = cx > width.value * 0.55
  return {
    left: `${cx}px`,
    top: `${M.top}px`,
    transform: flip ? `translateX(calc(-100% - ${band.value / 2 + 4}px))` : `translateX(${band.value / 2 + 4}px)`
  }
})

function onKey (e) {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
  e.preventDefault()
  const dir = e.key === 'ArrowRight' ? 1 : -1
  const cur = active.value ?? (dir === 1 ? -1 : MONTHS.length)
  active.value = Math.max(0, Math.min(MONTHS.length - 1, cur + dir))
}

// ---- legend toggle with animated rescale ----
const isLastVisible = key => visible[key] && series.filter(s => visible[s.key]).length === 1

let raf = 0
let reduceMotion = false

function toggle (key) {
  if (isLastVisible(key)) return
  visible[key] = !visible[key]

  const from = { ...weights, max: scaleMax.value }
  const target = targetScale()
  const to = { ...Object.fromEntries(series.map(s => [s.key, visible[s.key] ? 1 : 0])), max: target.max }
  tickStep.value = target.step

  cancelAnimationFrame(raf)
  if (reduceMotion) {
    series.forEach(s => { weights[s.key] = to[s.key] })
    scaleMax.value = to.max
    return
  }
  const start = performance.now()
  const DURATION = 400
  const frame = now => {
    const t = Math.min(1, (now - start) / DURATION)
    const e = 1 - (1 - t) ** 3
    series.forEach(s => { weights[s.key] = from[s.key] + (to[s.key] - from[s.key]) * e })
    scaleMax.value = from.max + (to.max - from.max) * e
    if (t < 1) raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)
}

// ---- responsive width ----
let observer
onMounted(() => {
  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const measure = w => { width.value = Math.max(280, Math.round(w)) }
  measure(plotWrap.value.clientWidth)
  observer = new ResizeObserver(([entry]) => measure(entry.contentRect.width))
  observer.observe(plotWrap.value)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(raf)
})
</script>

<style scoped>
.hero-chart {
  /* Validated categorical slots (dataviz reference palette, light mode) */
  --series-1: #257de0;
  --series-2: #f47230;
  --series-3: #00b894;
}

.axis {
  font-size: 12px;
  fill: #6b7280;
  font-variant-numeric: tabular-nums;
}
.grid {
  stroke: #eef0f3;
  stroke-width: 1;
}
.baseline {
  stroke: #d1d5db;
  stroke-width: 1;
}
.hover-band {
  fill: #f3f4f6;
}
.direct-label {
  font-size: 12px;
  font-weight: 500;
  fill: #374151;
}

.swatch {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 3px;
  flex: none;
}

.legend-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 9999px;
  background: #fff;
  font-size: 0.875rem;
  color: #1f2937;
  transition: color 0.15s, background-color 0.15s, border-color 0.15s;
}
.legend-btn:hover {
  border-color: #9ca3af;
}
.legend-btn[aria-pressed='false'] {
  background: #f9fafb;
  color: #9ca3af;
  border-style: dashed;
}
.legend-btn[aria-pressed='false'] .swatch {
  opacity: 0.3;
}
.legend-btn:focus-visible,
.plot:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
  border-radius: 8px;
}

.tooltip {
  position: absolute;
  z-index: 10;
  min-width: 9rem;
  padding: 0.5rem 0.75rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  background: #fff;
  box-shadow: 0 8px 24px rgba(17, 24, 39, 0.12);
  font-size: 0.8125rem;
  line-height: 1.5;
  pointer-events: none;
  white-space: nowrap;
}

/* Bars grow from the baseline on first paint — pure CSS, so it runs before hydration */
.column {
  transform-box: view-box;
  animation: grow 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}
@keyframes grow {
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
}
.direct-labels {
  animation: fade 0.4s ease-out 0.7s both;
}
@keyframes fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .column,
  .direct-labels {
    animation: none;
  }
}
</style>
