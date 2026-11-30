<template>
  <a href="#main" class="skip-link">Skip to content</a>

  <header
    class="site-header fixed inset-x-0 top-0 z-50 transition-[box-shadow,background-color] duration-200"
    :class="scrolled || isOpen ? 'bg-white shadow-[0_1px_0_#e5e7eb,0_4px_16px_rgba(17,24,39,0.06)]' : 'bg-white/85 shadow-[0_1px_0_#e5e7eb]'"
  >
    <nav class="max-w-6xl mx-auto h-16 px-4 sm:px-6 xl:px-0 flex items-center gap-6" aria-label="Main">
      <!-- Brand -->
      <NuxtLink to="/" class="brand mr-auto" @click="close">
        <span class="monogram" aria-hidden="true">WR</span>
        <span class="leading-tight">
          <span class="block font-bold tracking-tight text-gray-900">William Rinaldi</span>
          <span class="hidden sm:block text-xs text-gray-600">Senior Frontend Developer</span>
        </span>
      </NuxtLink>

      <!-- Desktop links -->
      <ul class="hidden md:flex items-center gap-1 list-none m-0 p-0">
        <li v-for="l in links" :key="l.to">
          <NuxtLink
            :to="l.to"
            class="nav-link"
            :class="{ 'nav-link--active': isActive(l.to) }"
            :aria-current="isActive(l.to) ? 'page' : undefined"
          >
            {{ l.label }}
          </NuxtLink>
        </li>
      </ul>

      <!-- "/#contact" rendered as a plain link so it never gets the active state or aria-current -->
      <NuxtLink to="/#contact" custom v-slot="{ href, navigate }">
        <a :href="href" class="contact-btn hidden md:inline-flex" @click="navigate">
          Contact
          <Icon name="mdi:arrow-right" class="text-base" aria-hidden="true" />
        </a>
      </NuxtLink>

      <!-- Mobile toggle -->
      <button
        type="button"
        class="menu-btn grid place-items-center md:hidden"
        :aria-expanded="isOpen"
        aria-controls="mobile-menu"
        @click="isOpen = !isOpen"
      >
        <span class="sr-only">{{ isOpen ? 'Close menu' : 'Open menu' }}</span>
        <span class="burger" :class="{ 'burger--open': isOpen }" aria-hidden="true">
          <span /><span /><span />
        </span>
      </button>
    </nav>

    <!-- Mobile panel: v-if keeps hidden links out of the tab order -->
    <Transition name="panel">
      <div v-if="isOpen" id="mobile-menu" class="md:hidden border-t border-gray-100 bg-white">
        <ul class="list-none m-0 px-4 sm:px-6 pt-3 pb-2">
          <li v-for="l in links" :key="l.to">
            <NuxtLink
              :to="l.to"
              class="mobile-link"
              :class="{ 'mobile-link--active': isActive(l.to) }"
              :aria-current="isActive(l.to) ? 'page' : undefined"
              @click="close"
            >
              {{ l.label }}
              <Icon name="mdi:chevron-right" class="text-xl text-gray-400" aria-hidden="true" />
            </NuxtLink>
          </li>
        </ul>
        <div class="px-4 sm:px-6 pb-5 pt-2">
          <NuxtLink to="/#contact" custom v-slot="{ href, navigate }">
            <a :href="href" class="contact-btn flex w-full justify-center py-3" @click="close(); navigate($event)">
              Get in touch
              <Icon name="mdi:arrow-right" class="text-base" aria-hidden="true" />
            </a>
          </NuxtLink>
          <div class="mt-4 flex items-center justify-center gap-6 text-sm text-gray-600">
            <a href="https://www.linkedin.com/in/wtrinaldi/" target="_blank" rel="noopener" class="social">
              <Icon name="mdi:linkedin" class="text-lg" aria-hidden="true" />LinkedIn
            </a>
            <a href="https://github.com/wtRinaldi" target="_blank" rel="noopener" class="social">
              <Icon name="mdi:github" class="text-lg" aria-hidden="true" />GitHub
            </a>
            <a href="/WilliamRinaldi_resume.pdf" download class="social">
              <Icon name="mdi:file-download-outline" class="text-lg" aria-hidden="true" />Résumé
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </header>

  <!-- Dim the page behind the open mobile menu; tap to close -->
  <Transition name="fade">
    <div v-if="isOpen" class="fixed inset-0 z-40 bg-gray-900/40 md:hidden" aria-hidden="true" @click="close" />
  </Transition>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

const links = [
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/blog', label: 'Blog' }
]

const route = useRoute()
const isOpen = ref(false)
const scrolled = ref(false)

// Section match, so /blog/some-post still highlights "Blog"
const isActive = to => route.path === to || route.path.startsWith(`${to}/`)

function close () {
  isOpen.value = false
}

watch(() => route.fullPath, close)

function onScroll () {
  scrolled.value = window.scrollY > 8
}
function onKey (e) {
  if (e.key === 'Escape' && isOpen.value) {
    close()
    document.querySelector('.menu-btn')?.focus()
  }
}
function onResize () {
  if (window.innerWidth >= 768) close()
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', onResize)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', onResize)
  document.documentElement.style.overflow = ''
})

// Lock page scroll while the mobile menu is open
watch(isOpen, open => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
})
</script>

<style scoped>
.site-header {
  -webkit-backdrop-filter: saturate(180%) blur(10px);
  backdrop-filter: saturate(180%) blur(10px);
}

.skip-link {
  position: fixed;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 60;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  background: #111827;
  color: #fff;
  font-weight: 600;
  transform: translateY(-200%);
}
.skip-link:focus {
  transform: none;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  border-radius: 0.5rem;
}
.monogram {
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  flex: none;
  border-radius: 0.625rem;
  background: #111827;
  color: #fff;
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.02em;
  transition: background-color 0.15s;
}
.brand:hover .monogram {
  background: #2563eb;
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 2.5rem;
  padding: 0 0.875rem;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: #4b5563;
  transition: color 0.15s, background-color 0.15s;
}
.nav-link:hover {
  color: #111827;
  background: #f3f4f6;
}
/* Active: darker, bolder text plus an underline bar, so it doesn't depend on color alone */
.nav-link--active {
  color: #111827;
  font-weight: 600;
}
.nav-link--active::after {
  content: '';
  position: absolute;
  left: 0.875rem;
  right: 0.875rem;
  bottom: -0.75rem;
  height: 2px;
  border-radius: 2px;
  background: #2563eb;
}

.contact-btn {
  align-items: center;
  gap: 0.375rem;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  background: #111827;
  color: #fff;
  font-size: 0.9375rem;
  font-weight: 600;
  transition: background-color 0.15s;
}
.contact-btn:hover {
  background: #2563eb;
}

.menu-btn {
  width: 2.75rem;
  height: 2.75rem;
  margin-right: -0.5rem;
  border-radius: 0.5rem;
}
.menu-btn:hover {
  background: #f3f4f6;
}
.burger {
  position: relative;
  width: 1.25rem;
  height: 0.875rem;
}
.burger span {
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  border-radius: 2px;
  background: #111827;
  transition: transform 0.25s ease, opacity 0.2s ease, top 0.25s ease;
}
.burger span:nth-child(1) { top: 0; }
.burger span:nth-child(2) { top: calc(50% - 1px); }
.burger span:nth-child(3) { top: calc(100% - 2px); }
.burger--open span:nth-child(1) { top: calc(50% - 1px); transform: rotate(45deg); }
.burger--open span:nth-child(2) { opacity: 0; }
.burger--open span:nth-child(3) { top: calc(50% - 1px); transform: rotate(-45deg); }

.mobile-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 3.25rem;
  padding: 0 0.75rem;
  border-radius: 0.625rem;
  font-size: 1.125rem;
  font-weight: 500;
  color: #374151;
}
.mobile-link:hover {
  background: #f3f4f6;
}
.mobile-link--active {
  color: #111827;
  font-weight: 700;
  background: #f3f4f6;
  box-shadow: inset 3px 0 0 #2563eb;
}

.social {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
}
.social:hover {
  color: #111827;
}

.nav-link:focus-visible,
.contact-btn:focus-visible,
.menu-btn:focus-visible,
.brand:focus-visible,
.mobile-link:focus-visible,
.social:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
}

.panel-enter-active,
.panel-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.panel-enter-from,
.panel-leave-to {
  opacity: 0;
  transform: translateY(-0.5rem);
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .burger span,
  .panel-enter-active,
  .panel-leave-active,
  .fade-enter-active,
  .fade-leave-active {
    transition: none;
  }
}
</style>
