<template>
    <div class="flex min-h-screen flex-col bg-white text-ink">
        <AppHeader />

        <div class="mx-auto w-full max-w-[1300px] flex-1 px-5 py-8 sm:px-10 sm:py-14 lg:flex lg:items-start lg:gap-14">
            <main id="main-content" tabindex="-1" class="min-w-0 flex-1 focus:outline-none">
                <slot />
            </main>

            <AppSidebar />
        </div>

        <AppFooter />
    </div>
</template>