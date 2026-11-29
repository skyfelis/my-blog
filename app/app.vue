<template>
  <a href="#main-content"
    class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-bold focus:text-brand-navy focus:shadow-md">
    本文へスキップ
  </a>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
const route = useRoute()
const siteUrl = 'https://blog.skyfelis.jp'

const canonicalUrl = computed(() => {
  const path = route.path === '/'
    ? '/'
    : `${route.path.replace(/\/+$/, '')}/`

  return new URL(path, siteUrl).toString()
})

useHead(() => ({
  link: [
    {
      rel: 'canonical',
      href: canonicalUrl.value
    },
    {
      rel: 'alternate',
      type: 'application/rss+xml',
      title: 'みおりん帳 RSS',
      href: `${siteUrl}/feed.xml`
    }
  ]
}))

useSeoMeta({
  ogUrl: canonicalUrl
})
</script>