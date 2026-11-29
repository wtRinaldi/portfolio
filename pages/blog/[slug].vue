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
</script>
