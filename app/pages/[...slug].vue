<template>
  <div v-if="page" class="mx-auto max-w-none">
    <div :class="tocLinks.length
      ? isDesktopTocOpen
        ? 'min-[1180px]:grid min-[1180px]:grid-cols-[minmax(0,1fr)_16rem] min-[1180px]:gap-10'
        : 'min-[1180px]:grid min-[1180px]:grid-cols-[minmax(0,1fr)_2.75rem] min-[1180px]:gap-6'
      : ''
      ">
      <article class="w-full min-w-0 max-w-[50rem]">
        <!-- 記事ヘッダー -->
        <header class="mb-12 border-b border-brand-line pb-8">
          <p v-if="page.category" class="text-xs font-medium leading-5 text-brand-red">
            {{ page.category.parent }} / {{ page.category.child }}
          </p>

          <h1 class="mt-4 text-3xl font-semibold leading-[1.4] tracking-tight text-brand-navy sm:text-4xl">
            {{ page.title }}
          </h1>

          <div v-if="page.date" class="mt-6 font-mono text-[11px] tracking-wide text-slate-500">
            <time :datetime="page.date">{{ page.date }}</time>
          </div>
        </header>

        <!-- スマホ・タブレット用目次 -->
        <details v-if="tocLinks.length" class="group mb-10 border-y border-brand-line min-[1180px]:hidden">
          <summary
            class="flex min-h-12 cursor-pointer list-none items-center justify-between text-sm font-semibold text-slate-800 [&::-webkit-details-marker]:hidden">
            <span>目次</span>

            <svg aria-hidden="true" class="h-4 w-4 text-slate-400 transition-transform group-open:rotate-180"
              viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="m6 9 6 6 6-6" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" />
            </svg>
          </summary>

          <ArticleToc :links="tocLinks" class="mb-4 mt-2" />
        </details>

        <!-- 記事本文 -->
        <div class="prose prose-slate max-w-none
    text-[17px] tracking-[0.04em]
    [--tw-prose-body:#333] [--tw-prose-bold:#1f2937]
    prose-headings:text-slate-800 prose-headings:font-bold prose-headings:no-underline
    prose-p:leading-[1.9]
    prose-li:leading-[1.9]

    /* --- 見出しデザイン --- */
    prose-h2:scroll-mt-6
    prose-h2:text-xl sm:prose-h2:text-2xl
    prose-h2:border-b prose-h2:border-brand-line prose-h2:pb-2
    prose-h2:mt-12 prose-h2:mb-6 prose-h2:text-brand-navy
    prose-h3:scroll-mt-6 prose-h3:text-lg sm:prose-h3:text-xl
    prose-h3:mt-8 prose-h3:mb-4 prose-h3:text-brand-navy
    prose-h4:text-base
    prose-h4:mt-6 prose-h4:mb-3

    /* --- テーブル --- */
    prose-table:w-full prose-table:border-collapse prose-table:text-sm
    prose-thead:bg-transparent prose-thead:text-slate-800
    prose-th:p-3 prose-th:font-semibold
    prose-td:border-b prose-td:border-slate-200 prose-td:p-3
    [&_th:nth-child(odd)]:bg-sky-50/60
    [&_td:nth-child(odd)]:bg-sky-50/40

    /* --- 引用・画像・リンク --- */
    prose-blockquote:border-l-2
    prose-blockquote:border-brand-blue
    prose-blockquote:not-italic
    prose-img:mx-auto
    prose-a:text-brand-blue
    prose-a:underline
    prose-a:decoration-1
    prose-a:underline-offset-4
    hover:prose-a:text-brand-navy">
          <ContentRenderer :value="page" />
        </div>

        <ArticleShare :title="page.title" :path="route.path" />

        <CodocSupport />

        <!-- 記事フッター -->
        <footer class="mt-14 border-t border-slate-300 pt-6">
          <NuxtLink to="/"
            class="group inline-flex items-center gap-3 text-sm text-slate-600 transition-colors hover:text-brand-blue">
            <span class="font-mono text-[10px] tracking-[0.14em]">
              ← INDEX
            </span>
            <span>記事一覧へ戻る</span>
          </NuxtLink>
        </footer>
      </article>

      <!-- PC用追従目次 -->
      <aside v-if="tocLinks.length" class="hidden min-[1180px]:block">
        <!-- 開いている状態 -->
        <div v-if="isDesktopTocOpen"
          class="sticky top-8 max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-300 pt-5">
          <div class="mb-4 flex items-center justify-between gap-3">
            <p class="font-mono text-[10px] tracking-[0.2em] text-brand-blue">
              目次
            </p>

            <button type="button"
              class="inline-flex h-7 w-7 shrink-0 items-center justify-center text-slate-500 transition-colors hover:text-brand-blue"
              aria-label="目次を閉じる" @click="isDesktopTocOpen = false">
              <svg aria-hidden="true" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="m15 6-6 6 6 6" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" />
              </svg>
            </button>
          </div>

          <ArticleToc :links="tocLinks" />
        </div>

        <!-- 閉じている状態 -->
        <button v-else type="button"
          class="sticky top-8 flex w-full flex-col items-center gap-3 border-t border-slate-300 py-4 text-slate-500 transition-colors hover:border-brand-blue hover:text-brand-blue"
          aria-label="目次を開く" @click="isDesktopTocOpen = true">
          <svg aria-hidden="true" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M8 6h11M8 12h11M8 18h11M4 6h.01M4 12h.01M4 18h.01" stroke-width="1.5" stroke-linecap="square" />
          </svg>

          <span class="font-mono text-[10px] tracking-[0.16em] [writing-mode:vertical-rl]">
            目次
          </span>
        </button>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'article' })

const route = useRoute()
const isDesktopTocOpen = ref(true)

// 末尾スラッシュの有無にかかわらず、同じ記事パスとして扱う
const contentPath = computed(() => {
  return route.path === '/' ? '/' : route.path.replace(/\/+$/, '')
})

// 記事データの取得
const { data: page } = await useAsyncData(
  `page-${contentPath.value}`,
  () => queryCollection('content').path(contentPath.value).first()
)

// 記事が存在しない場合は 404 エラー
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

type TocLink = {
  id: string
  text: string
  depth: number
  children?: TocLink[]
}

const tocLinks = computed<TocLink[]>(() => {
  const body = page.value?.body as {
    toc?: {
      links?: TocLink[]
    }
  } | undefined

  return body?.toc?.links ?? []
})

// SEOメタ情報の設定
useSeoMeta({
  title: `${page.value.title} | みおりん帳`,
  description: page.value.description,
  ogTitle: page.value.title,
  ogDescription: page.value.description,
  ogType: 'article',
  twitterCard: 'summary_large_image'
})

// OGP画像の自動生成 (タイトル・カテゴリーを反映)
defineOgImage('ShiomioBlogTakumi', {
  title: page.value.title,
  category: page.value.category
    ? `${page.value.category.parent} / ${page.value.category.child}`
    : undefined,
  author: '深瀬みおり',
  date: page.value.date
})
</script>
