<template>
    <div class="py-4">
        <div v-if="selectedCategory || monthQuery"
            class="mb-9 flex flex-wrap items-center justify-between gap-3 border-y border-slate-300 py-3 text-sm">
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span class="font-mono text-[10px] tracking-[0.18em] text-brand-blue">
                    FILTER
                </span>

                <span v-if="selectedCategory" class="text-slate-700">
                    {{ selectedCategory.parent }}
                    <template v-if="selectedCategory.child">
                        / {{ selectedCategory.child }}
                    </template>
                </span>

                <span v-if="monthQuery" class="font-mono text-xs text-slate-600">
                    {{ monthQuery }}
                </span>
            </div>

            <button type="button"
                class="filter-button"
                @click="clearFilter">
                CLEAR FILTER
            </button>
        </div>

        <header class="mb-8 sm:mb-10">
            <h1 class="text-3xl font-semibold tracking-tight text-brand-navy">
                {{ (selectedCategory || monthQuery) ? '絞り込み結果' : '記事一覧' }}
            </h1>
        </header>

        <div v-if="posts && posts.length > 0" class="border-t border-brand-line">
            <NuxtLink v-for="post in posts" :key="post.path" :to="post.path"
                class="group grid gap-2 border-b border-brand-line py-6 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6 sm:py-7">
                <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs leading-5 text-slate-600 sm:flex-col sm:items-start sm:pt-1">
                    <time v-if="post.date" :datetime="post.date" class="font-mono tabular-nums">
                        {{ post.date }}
                    </time>

                    <p v-if="post.category" class="text-brand-red">
                        {{ post.category.parent }} / {{ post.category.child }}
                    </p>
                </div>

                <div>
                    <h2
                        class="text-xl font-semibold leading-snug tracking-tight text-brand-navy transition-colors group-hover:text-brand-blue group-focus-visible:text-brand-blue">
                        {{ post.title }}
                    </h2>

                    <p v-if="post.description" class="mt-2 max-w-2xl text-sm leading-7 text-ink">
                        {{ post.description }}
                    </p>
                </div>
            </NuxtLink>
        </div>

        <div v-else class="border-y border-slate-300 py-14 text-center text-sm text-slate-500">
            <p>条件に一致する記事が見つかりませんでした。</p>
            <button type="button" class="filter-button mt-4"
                @click="clearFilter">
                SHOW ALL NOTES
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
definePageMeta({
    layout: 'two-column'
})

const PER_PAGE = 10
const route = useRoute()
const router = useRouter()

// クエリパラメータの監視
const currentPage = computed(() => Math.max(1, Number(route.query.page) || 1))
const categoryQuery = computed(() => route.query.category as string | undefined)
const subCategoryQuery = computed(() => route.query.subCategory as string | undefined)
const monthQuery = computed(() => route.query.month as string | undefined)

// 選択中のカテゴリー表示用
const selectedCategory = computed(() => {
    if (!categoryQuery.value) return null
    return {
        parent: categoryQuery.value,
        child: subCategoryQuery.value
    }
})

// 絞り込み解除処理
const clearFilter = () => {
    router.push('/')
}

function goToCategory(category: { parent: string; child: string }) {
    router.push({
        path: '/',
        query: { category: category.parent, subCategory: category.child }
    })
}

// 💡 useAsyncData の設定を強化
const { data, refresh } = await useAsyncData(
    'home-posts',
    async () => {
        const allPosts = await queryCollection('content').all()

        const filtered = allPosts.filter((post) => {
            if (categoryQuery.value && post.category?.parent !== categoryQuery.value) {
                return false
            }
            if (subCategoryQuery.value && post.category?.child !== subCategoryQuery.value) {
                return false
            }
            if (monthQuery.value && String(post.date).slice(0, 7) !== monthQuery.value) {
                return false
            }
            return true
        })

        filtered.sort((a, b) => {
            const dateA = new Date(a.date || 0).getTime()
            const dateB = new Date(b.date || 0).getTime()
            return dateB - dateA
        })

        const total = filtered.length
        const posts = filtered.slice(
            (currentPage.value - 1) * PER_PAGE,
            currentPage.value * PER_PAGE
        )

        return { posts, total }
    },
    { watch: [currentPage, categoryQuery, subCategoryQuery, monthQuery] }
)

// 💡 SSR時に空データで渡ってきた場合にクライアントで自動補完
onMounted(() => {
    if (!data.value || data.value.posts.length === 0) {
        refresh()
    }
})

const posts = computed(() => data.value?.posts ?? [])
const totalPages = computed(() => Math.max(1, Math.ceil((data.value?.total ?? 0) / PER_PAGE)))

// SEO メタ情報 & OGP
useSeoMeta({
    title: 'みおりん帳',
    description: '深瀬みおりのブログ・日常の記録',
    ogTitle: 'みおりん帳',
    ogDescription: '深瀬みおりのブログ・日常の記録',
    ogType: 'website',
    twitterCard: 'summary_large_image'
})

defineOgImage('ShiomioBlogTakumi', {
    title: 'みおりん帳',
    category: '深瀬みおりのブログ',
    author: '深瀬みおり'
})
</script>