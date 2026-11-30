<template>
  <footer class="bg-gray-900 text-gray-300">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 xl:px-0 pt-14 pb-8">
      <div class="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[2fr_1fr_1fr]">
        <div class="col-span-2 md:col-span-1 max-w-sm">
          <NuxtLink to="/" class="footer-link text-xl font-extrabold tracking-tight text-white">
            William Rinaldi
          </NuxtLink>
          <p class="mt-3 mb-0 text-gray-400 leading-relaxed">
            Senior frontend developer building data-heavy interfaces with Vue, Nuxt, and TypeScript.
          </p>
          <span class="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm font-medium text-gray-200">
            <span class="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true"></span>
            Open to full-time roles
          </span>
        </div>

        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" class="footer-heading">Explore</h2>
          <ul class="footer-list">
            <li><NuxtLink to="/" class="footer-link">Home</NuxtLink></li>
            <li><NuxtLink to="/about" class="footer-link">About</NuxtLink></li>
            <li><NuxtLink to="/experience" class="footer-link">Experience</NuxtLink></li>
            <li><NuxtLink to="/blog" class="footer-link">Blog</NuxtLink></li>
          </ul>
        </nav>

        <div>
          <h2 class="footer-heading">Connect</h2>
          <ul class="footer-list">
            <li>
              <a :href="`mailto:${email}`" class="footer-link">
                <Icon name="mdi:email-outline" class="text-lg" aria-hidden="true" />
                Email
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/wtrinaldi/" target="_blank" rel="noopener" class="footer-link">
                <Icon name="mdi:linkedin" class="text-lg" aria-hidden="true" />
                LinkedIn
                <Icon name="mdi:arrow-top-right" class="text-sm opacity-60" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href="https://github.com/wtRinaldi" target="_blank" rel="noopener" class="footer-link">
                <Icon name="mdi:github" class="text-lg" aria-hidden="true" />
                GitHub
                <Icon name="mdi:arrow-top-right" class="text-sm opacity-60" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-12 flex flex-col-reverse gap-4 border-t border-white/10 pt-6 text-sm text-gray-400 sm:flex-row sm:items-center sm:justify-between">
        <p class="m-0">
          &copy; {{ year }} William Rinaldi<span class="hidden sm:inline"> · </span><br class="sm:hidden">
          Built with Nuxt &amp; Tailwind CSS
        </p>

        <button
          type="button"
          class="footer-link self-start sm:self-auto"
          :aria-label="copied ? 'Email address copied' : `Copy email address ${email}`"
          @click="copyEmail"
        >
          <span class="tabular-nums">{{ email }}</span>
          <Icon :name="copied ? 'mdi:check' : 'mdi:content-copy'" class="text-base" aria-hidden="true" />
          <span class="sr-only" aria-live="polite">{{ copied ? 'Copied' : '' }}</span>
        </button>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, onBeforeUnmount } from 'vue'

const email = 'williamtrinaldi@gmail.com'
const year = new Date().getFullYear()
const copied = ref(false)
let timer

async function copyEmail () {
  try {
    await navigator.clipboard.writeText(email)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => { copied.value = false }, 2000)
  } catch (err) {
    window.location.href = `mailto:${email}`
  }
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<style scoped>
.footer-heading {
  margin: 0 0 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #9ca3af;
}

.footer-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 0.25rem;
  transition: color 0.15s;
}
.footer-link:hover {
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 4px;
}
.footer-link:focus-visible {
  outline: 2px solid #60a5fa;
  outline-offset: 3px;
}
</style>
