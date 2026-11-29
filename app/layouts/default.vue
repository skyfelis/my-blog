<template>
    <div class="flex min-h-screen flex-col bg-white text-ink">
        <AppHeader />

        <main id="main-content" tabindex="-1" class="mx-auto focus:outline-none w-full max-w-[1300px] flex-1 px-5 py-10 sm:px-10 sm:py-14">
            <slot />
        </main>

        <AppFooter />
    </div>
</template>
