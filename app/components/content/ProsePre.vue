<template>
    <div class="not-prose my-6 overflow-hidden rounded-lg border border-brand-line bg-slate-50">
        <div class="flex flex-wrap items-center justify-end gap-1 border-b border-brand-line px-2 py-1 text-xs">
            <span v-if="filename || language" class="mr-auto break-all px-2 font-mono text-brand-navy">{{ filename || language }}</span>
            <button type="button" class="code-action" :aria-pressed="wrapped" @click="wrapped = !wrapped">折り返し</button>
            <button type="button" class="code-action" @click="copyCode"><span aria-live="polite">{{ copyLabel }}</span></button>
        </div>
        <pre ref="pre" :class="[$props.class, { 'code-wrap': wrapped }]" class="m-0 overflow-x-auto p-4 text-sm leading-relaxed text-slate-800"><slot /></pre>
    </div>
</template>

<script setup lang="ts">
const props = defineProps({
    code: {
        type: String,
        default: ''
    },
    language: {
        type: String,
        default: null
    },
    filename: {
        type: String,
        default: null
    },
    highlights: {
        type: Array as () => number[],
        default: () => []
    },
    meta: {
        type: String,
        default: null
    },
    class: {
        type: String,
        default: null
    }
})
const wrapped = ref(false)
const copyLabel = ref('コピー')
const pre = ref<HTMLPreElement | null>(null)
let resetLabel: ReturnType<typeof setTimeout>

async function copyCode() {
    try {
        await navigator.clipboard.writeText(props.code || pre.value?.textContent || '')
        copyLabel.value = 'コピーしました'
    } catch {
        copyLabel.value = 'コピーできませんでした'
    }
    clearTimeout(resetLabel)
    resetLabel = setTimeout(() => { copyLabel.value = 'コピー' }, 2400)
}

onBeforeUnmount(() => clearTimeout(resetLabel))
</script>

<style scoped>
.code-action {
    @apply min-h-10 rounded-full px-3 font-medium text-brand-blue hover:bg-brand-blue/10 active:bg-brand-blue/20;
}
.code-action[aria-pressed="true"] {
    @apply bg-brand-blue text-white;
}
.code-wrap,
.code-wrap :deep(code),
.code-wrap :deep(.line) {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
}
</style>
