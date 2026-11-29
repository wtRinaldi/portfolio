<template>
  <NuxtLayout name="contained-padded">
    <ContentDoc :path="`/about`" v-slot="{ doc }">
      <article class="about max-w-2xl mx-auto">
        <header class="flex items-center gap-5 sm:gap-6 mb-8 lg:mb-10">
          <!-- Source is 200×200, so keep the display small enough to stay sharp on high-DPI screens -->
          <img
            src="/william-rinaldi.jpg"
            alt="William Rinaldi"
            width="96"
            height="96"
            fetchpriority="high"
            class="h-20 w-20 sm:h-24 sm:w-24 flex-none rounded-full object-cover ring-4 ring-white shadow-md"
          >
          <div>
            <h1 class="page-header !pb-0 text-gray-900 tracking-tight">About me</h1>
            <p class="m-0 mt-1 text-gray-600">Senior Frontend Developer &middot; Hayden, Idaho</p>
          </div>
        </header>
        <ContentRenderer :value="doc" class="about-body" />
      </article>
    </ContentDoc>
    <ContactCta class="mt-16 lg:mt-24" />
  </NuxtLayout>
</template>

<style scoped>
.about-body,
.about-body :deep(p) {
  color: #374151; /* gray-700 */
  line-height: 1.75;
}
.about-body :deep(a) {
  color: #2563eb; /* blue-600, 4.95:1 on the page background */
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.about-body :deep(a:hover) {
  color: #1e40af; /* blue-800 */
}
.about-body :deep(strong) {
  color: #111827; /* gray-900 */
}
</style>
