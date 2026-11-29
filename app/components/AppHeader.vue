<template>
    <header class="relative z-10 [view-transition-name:site-header] border-b border-brand-line bg-white bg-[url('/images/header-bg.webp')] bg-cover bg-center">
        <div aria-hidden="true" class="absolute inset-0 bg-white/35"></div>
        <!-- タイトル帯 -->
        <div class="relative">
            <div class="relative mx-auto max-w-[1300px] px-5 pb-8 pt-10 text-center sm:px-10 lg:text-left">
                <NuxtLink to="/" class="group inline-block whitespace-nowrap">
                    <span class="flex items-center justify-center gap-2 lg:justify-start">
                        <svg aria-hidden="true" class="h-4 w-4 text-brand-red" viewBox="0 0 24 24" fill="currentColor">
                            <ellipse cx="7" cy="6.5" rx="2.1" ry="2.7" transform="rotate(-25 7 6.5)" />
                            <ellipse cx="12" cy="5.2" rx="2.1" ry="2.7" />
                            <ellipse cx="17" cy="6.5" rx="2.1" ry="2.7" transform="rotate(25 17 6.5)" />
                            <ellipse cx="19" cy="11" rx="1.8" ry="2.4" transform="rotate(25 19 11)" />
                            <path
                                d="M12 10.2c-4.3 0-7 3.4-7 6.6 0 2.1 1.5 3.2 3.4 3.2 1.2 0 2.3-.7 3.6-.7s2.4.7 3.6.7c1.9 0 3.4-1.1 3.4-3.2 0-3.2-2.7-6.6-7-6.6Z" />
                        </svg>
                        <span class="text-xs font-semibold tracking-[0.22em] text-brand-navy">
                            SKYFELIS
                        </span>
                    </span>
                    <span
                        class="mt-1 block text-3xl font-bold tracking-[0.03em] text-brand-navy transition-colors group-hover:text-brand-blue sm:text-4xl">
                        みおりん帳
                    </span>
                </NuxtLink>
            </div>
        </div>

        <!-- ナビゲーションバー -->
        <div class="relative bg-white/70 backdrop-blur-sm">
            <div class="mx-auto max-w-[1300px] sm:px-10">
                <button type="button"
                    class="flex min-h-[54px] w-full items-center gap-3 px-5 text-sm text-brand-navy transition-colors hover:text-brand-blue sm:hidden"
                    aria-controls="main-navigation" :aria-expanded="isMenuOpen" @click="isMenuOpen = !isMenuOpen">
                    <svg v-if="isMenuOpen" class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                        aria-hidden="true">
                        <path stroke-linecap="square" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <svg v-else class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                        aria-hidden="true">
                        <path stroke-linecap="square" stroke-width="2" d="M4 7h16M4 12h16M4 17h16" />
                    </svg>
                    {{ isMenuOpen ? 'メニューを閉じる' : 'メニュー' }}
                </button>

                <nav id="main-navigation" aria-label="メイン" :class="isMenuOpen ? 'flex' : 'hidden'"
                    class="flex-col sm:-ml-[18px] sm:flex sm:flex-row">
                    <NuxtLink to="/" exact-active-class="nav-selected" class="nav-item">
                        Home
                    </NuxtLink>
                    <NuxtLink to="/about" active-class="nav-selected" class="nav-item">
                        About
                    </NuxtLink>
                    <NuxtLink to="/privacy" active-class="nav-selected" class="nav-item">
                        Privacy
                    </NuxtLink>
                    <NuxtLink to="/contact" active-class="nav-selected" class="nav-item">
                        Contact
                    </NuxtLink>
                </nav>
            </div>
        </div>
    </header>
</template>

<script setup lang="ts">
const route = useRoute()
const isMenuOpen = ref(false)

watch(
    () => route.fullPath,
    () => {
        isMenuOpen.value = false
    }
)
</script>
