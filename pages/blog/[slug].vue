<template>
  <NuxtLayout name="contained-padded">
    <article class="max-w-2xl mx-auto">
      <ContentRenderer :value="doc" />
    </article>
  </NuxtLayout>
</template>

<script setup>
const { slug } = useRoute().params

const { data: doc } = await useAsyncData(`blog-${slug}`, () =>
  queryContent('blog', slug).findOne().catch(() => null)
)

// A missing post returns a real 404 (not a 200 "Document not found" page),
// so search engines drop deleted or mistyped URLs.
if (!doc.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}

// Title and description from the post's frontmatter (ContentDoc used to do this)
useContentHead(doc)

const siteUrl = useSiteConfig().url

// Link previews: the post's own image when it's a PNG/JPG (most preview sites can't render SVG),
// otherwise the site-wide og-image.png set in app.vue
const postImage = /\.(png|jpe?g)$/i.test(doc.value.img || '') ? `${siteUrl}${doc.value.img}` : null
useSeoMeta({
  ogType: 'article',
  ...(postImage && { ogImage: postImage, ogImageWidth: null, ogImageHeight: null, ogImageAlt: doc.value.title })
})

// Article details for search engines (headline, publish date, author)
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: doc.value.title,
      description: doc.value.description,
      datePublished: doc.value.date,
      url: `${siteUrl}${doc.value._path}`,
      ...(doc.value.img && { image: `${siteUrl}${doc.value.img}` }),
      author: { '@type': 'Person', name: 'William Rinaldi', url: `${siteUrl}/` }
    })
  }]
})
</script>
