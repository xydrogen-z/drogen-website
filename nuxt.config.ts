export default defineNuxtConfig({
  compatibilityDate: '2025-05-01',
  devtools: { enabled: false },
  ssr: false,
  css: ['~/assets/css/main.css'],
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/drogen-website/',
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Drogen - AI-Native Lisp Programming Language',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Drogen is a cleanroom, AI-native Lisp programming language targeting deterministic WebAssembly and portable C99 with explicit types, effects, and machine-readable diagnostics.'
        },
        { name: 'theme-color', content: '#070a14' },
        { property: 'og:title', content: 'Drogen Programming Language' },
        {
          property: 'og:description',
          content:
            'A cleanroom, AI-native Lisp targeting deterministic WebAssembly and C99 with machine-readable diagnostics.'
        },
        {
          property: 'og:image',
          content: 'https://xydrogen-z.github.io/drogen-website/drogen-banner.jpg'
        }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/drogen-website/drogen-logo.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap'
        }
      ]
    }
  },
  nitro: {
    preset: 'static',
    prerender: {
      failOnError: true,
      routes: ['/']
    }
  }
})
