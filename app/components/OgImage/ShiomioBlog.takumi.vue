<!-- components/OgImage/ShiomioBlog.takumi.vue -->
<!-- 白地・左揃え。上部にロゴとカテゴリ、中央にタイトル、下端に青と赤の帯 -->
<template>
    <div style="
            width: 100%;
            height: 100%;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            background: #ffffff;
            font-family: 'Noto Sans JP', sans-serif;
        ">
        <div style="
            flex: 1;
            display: flex;
            flex-direction: column;
            padding: 56px 72px 40px;
        ">
            <!-- 上部: ロゴ(左) + カテゴリ(右) -->
            <div style="display: flex; align-items: center; justify-content: space-between;">
                <div style="display: flex; align-items: center; gap: 12px;">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="#b32b40">
                        <ellipse cx="7" cy="6.5" rx="2.1" ry="2.7" transform="rotate(-25 7 6.5)" />
                        <ellipse cx="12" cy="5.2" rx="2.1" ry="2.7" />
                        <ellipse cx="17" cy="6.5" rx="2.1" ry="2.7" transform="rotate(25 17 6.5)" />
                        <ellipse cx="19" cy="11" rx="1.8" ry="2.4" transform="rotate(25 19 11)" />
                        <path
                            d="M12 10.2c-4.3 0-7 3.4-7 6.6 0 2.1 1.5 3.2 3.4 3.2 1.2 0 2.3-.7 3.6-.7s2.4.7 3.6.7c1.9 0 3.4-1.1 3.4-3.2 0-3.2-2.7-6.6-7-6.6Z" />
                    </svg>
                    <span style="font-size: 30px; font-weight: 700; color: #21385f; letter-spacing: 0.03em;">
                        みおりん帳
                    </span>
                </div>

                <span v-if="category" style="
                    display: flex;
                    font-size: 22px;
                    font-weight: 700;
                    color: #b32b40;
                    border: 2px solid #b32b40;
                    border-radius: 999px;
                    padding: 4px 20px;
                ">
                    {{ category }}
                </span>
            </div>

            <!-- 中央: タイトル（左に青い縦線） -->
            <div style="
                flex: 1;
                display: flex;
                align-items: center;
            ">
                <div style="
                    display: flex;
                    border-left: 8px solid #315e9b;
                    padding-left: 32px;
                ">
                    <span :style="{
                        fontSize: titleFontSize,
                        fontWeight: 700,
                        color: '#21385f',
                        lineHeight: 1.45
                    }">
                        {{ title }}
                    </span>
                </div>
            </div>

            <!-- 下部: 著者(左) + 日付(右) -->
            <div style="display: flex; align-items: center; justify-content: space-between;">
                <div style="display: flex; align-items: center; gap: 14px;">
                    <img src="/avatar.png" alt="" width="48" height="48" style="border-radius: 50%;" />
                    <span style="font-size: 26px; font-weight: 700; color: #21385f;">
                        {{ author || '深瀬みおり' }}
                    </span>
                </div>

                <span v-if="date" style="font-size: 22px; color: #475569;">
                    {{ formattedDate }}
                </span>
            </div>
        </div>

        <!-- 下端: 青と赤の帯 -->
        <div style="display: flex; height: 16px;">
            <div style="flex: 7; background: #315e9b;"></div>
            <div style="flex: 3; background: #b32b40;"></div>
        </div>
    </div>
</template>

<script setup lang="ts">
const props = defineProps<{
    title: string
    category?: string
    author?: string
    date?: string
}>()

// タイトルの文字数に応じてフォントサイズを調整
const titleFontSize = computed(() => {
    const len = props.title.length
    if (len > 40) return '42px'
    if (len > 24) return '50px'
    return '60px'
})

// "2026-10-06 12:00" → "2026.10.06"
const formattedDate = computed(() => props.date?.slice(0, 10).replaceAll('-', '.'))
</script>
