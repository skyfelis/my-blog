import standaloneLinks from './markdown/standalone-links'

// nuxt.config.ts
export default defineNuxtConfig({
  site: {
    url: 'https://blog.skyfelis.jp',
    name: 'みおりん帳',
    trailingSlash: true
  },

  modules: [
    '@nuxtjs/sitemap',
    '@nuxt/content',
    'nuxt-og-image',
    '@nuxt/fonts',
  ],

  css: ['~/assets/css/tailwind.css'],

  postcss: {
    plugins: {
      'tailwindcss/nesting': {},
      tailwindcss: {},
      autoprefixer: {}
    }
  },

  nitro: {
    preset: 'cloudflare_module',
    prerender: {
      crawlLinks: true,
      routes: ['/', '/feed.xml']
    }
  },

  ogImage: {
    enabled: true,
    zeroRuntime: true,
    runtimeCacheStorage: false
  },

  sitemap: {
    zeroRuntime: true,
    exclude: [
      '/avatar.png',
      '/feed.xml'
    ]
  },

  app: {
    head: {
      htmlAttrs: { lang: 'ja' }
    }
  },

  experimental: {
    viewTransition: true
  },

  devtools: { enabled: true },
  compatibilityDate: '2026-07-29',

  // Nuxt Content v3 の設定
  content: {
    build: {
      markdown: {
        rehypePlugins: { embedLinkCards: { instance: standaloneLinks } },
        toc: {
          depth: 3,
          searchDepth: 3
        },
        highlight: {
          theme: 'github-light'
        }
      }
    },

    renderer: {
      anchorLinks: false
    }
  },

  runtimeConfig: {
    uploadApiKey: process.env.NUXT_UPLOAD_API_KEY
  },

  fonts: {
    families: [
      {
        name: 'BIZ UDPGothic',
        provider: 'google',
        weights: [400, 700],
        global: true
      },
      {
        name: 'Noto Sans JP',
        src: '/fonts/NotoSansJP-Regular.woff2',
        weight: 400,
        style: 'normal',
        global: true
      },
      {
        name: 'Noto Sans JP',
        src: '/fonts/NotoSansJP-Bold.woff2',
        weight: 700,
        style: 'normal',
        global: true
      }
    ]
  },

  hooks: {
    'pages:extend'(pages) {
      if (process.env.NODE_ENV === 'production') {
        const filteredPages = pages.filter(p => !p.path?.startsWith('/admin'))
        pages.length = 0
        pages.push(...filteredPages)
      }
    }
  },
})
