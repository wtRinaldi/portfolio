<template>
  <section class="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 py-12 px-4 sm:px-6 xl:px-0">
    <!-- Text Content -->
    <div class="flex flex-col flex-[5] min-w-0 text-center lg:text-left rise-in">
      <span class="self-center lg:self-start inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-800 mb-6">
        <span class="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
        Open to full-time roles
      </span>

      <p class="text-sm font-semibold uppercase tracking-[0.14em] text-blue-600 mb-3">
        Senior Frontend Developer · Vue · Nuxt · TypeScript
      </p>

      <h1 class="text-4xl md:text-5xl xl:text-[3.5rem] leading-[1.1] font-extrabold tracking-tight text-gray-900 mb-6">
        I turn complex data into interfaces people can actually use.
      </h1>

      <p class="text-gray-700 md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
        For 10 years I've built dashboards, analytics tools, and data-heavy workflows in healthcare, finance, and insurance.
      </p>

      <div class="flex flex-wrap justify-center lg:justify-start gap-3 mt-8">
        <NuxtLink
          to="/experience"
          class="inline-flex items-center rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
        >
          See my experience
        </NuxtLink>
        <a
          href="#contact"
          @click="scrollToContact"
          class="inline-flex items-center rounded-lg border border-gray-300 bg-white px-5 py-3 font-semibold text-gray-900 hover:border-gray-400 transition-colors"
        >
          Get in touch
        </a>
      </div>
    </div>

    <!-- Live chart -->
    <div class="w-full flex-[6] min-w-0 rise-in rise-in--late">
      <HeroChart />
    </div>
  </section>
</template>

<script setup>
// Smooth-scroll to the contact section (its scroll-margin-top clears the fixed header).
// Falls back to the plain #contact jump without JS; jumps instantly for reduced-motion users.
const scrollToContact = (event) => {
  const target = document.getElementById('contact')
  if (!target) return
  event.preventDefault()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
}
</script>

<style scoped>
/* Transform-only entrance: no opacity fade, so the headline counts for LCP on first paint. */
@keyframes riseIn {
  from { transform: translateY(16px); }
  to { transform: translateY(0); }
}

.rise-in {
  animation: riseIn 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

.rise-in--late {
  animation-delay: 0.1s;
}

@media (prefers-reduced-motion: reduce) {
  .rise-in {
    animation: none;
  }
}
</style>
