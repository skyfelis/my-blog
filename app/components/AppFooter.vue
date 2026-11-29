<template>
    <footer class="mt-auto bg-brand-line py-8 text-sm text-slate-600">
        <div
            class="mx-auto flex max-w-[1300px] flex-col gap-3 px-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-y-2 sm:px-10">
            <NuxtLink to="/"
                class="inline-flex items-center gap-2 font-bold text-brand-navy transition-colors hover:text-brand-blue sm:mr-3 sm:border-r sm:border-brand-blue/40 sm:pr-3">
                <svg aria-hidden="true" class="h-4 w-4 text-brand-red" viewBox="0 0 24 24" fill="currentColor">
                    <ellipse cx="7" cy="6.5" rx="2.1" ry="2.7" transform="rotate(-25 7 6.5)" />
                    <ellipse cx="12" cy="5.2" rx="2.1" ry="2.7" />
                    <ellipse cx="17" cy="6.5" rx="2.1" ry="2.7" transform="rotate(25 17 6.5)" />
                    <ellipse cx="19" cy="11" rx="1.8" ry="2.4" transform="rotate(25 19 11)" />
                    <path
                        d="M12 10.2c-4.3 0-7 3.4-7 6.6 0 2.1 1.5 3.2 3.4 3.2 1.2 0 2.3-.7 3.6-.7s2.4.7 3.6.7c1.9 0 3.4-1.1 3.4-3.2 0-3.2-2.7-6.6-7-6.6Z" />
                </svg>
                みおりん帳
            </NuxtLink>

            <nav aria-label="フッター"
                class="flex flex-wrap gap-x-5 gap-y-2 text-brand-navy [&_a]:transition-colors [&_a:hover]:text-brand-blue">
                <NuxtLink to="/about">このブログについて</NuxtLink>
                <NuxtLink to="/privacy">プライバシーポリシー</NuxtLink>
                <NuxtLink to="/contact">お問い合わせ</NuxtLink>
                <a href="/feed.xml" type="application/rss+xml">RSS</a>
            </nav>

            <p class="text-slate-600 sm:ml-auto">
                &copy; {{ new Date().getFullYear() }} SKYFELIS
            </p>
        </div>
    </footer>
</template>
