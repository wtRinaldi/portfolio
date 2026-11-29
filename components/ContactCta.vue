<template>
  <section id="contact" class="contact max-w-6xl mx-auto px-4 sm:px-6 xl:px-0" aria-labelledby="contact-heading">
    <div class="rounded-2xl border border-gray-200 bg-white px-6 py-12 sm:px-12 text-center shadow-sm">
      <h2 id="contact-heading" class="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight text-gray-900">
        Let's build something people can actually use.
      </h2>
      <p class="mt-4 mb-0 text-gray-700 md:text-lg max-w-2xl mx-auto">
        I'm open to full-time frontend roles, especially on teams building data-heavy products.
        The fastest way to reach me is email.
      </p>

      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href="mailto:williamtrinaldi@gmail.com"
          class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
        >
          <Icon name="mdi:email-outline" class="text-xl" aria-hidden="true" />
          Email me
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

      <p class="mt-5 mb-0 text-sm text-gray-600">
        williamtrinaldi@gmail.com
      </p>
    </div>
  </section>
</template>

<style scoped>
/* Clear the fixed header when jumping to #contact */
.contact {
  scroll-margin-top: 6rem;
}
</style>
