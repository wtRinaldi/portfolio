export default defineNuxtConfig({
  ssr: true,
  nitro: {
    prerender: {
      // Emit /experience as experience.html, not experience/index.html, so Netlify serves
      // /experience directly instead of 301-redirecting to /experience/ (matches links + sitemap)
      autoSubfolderIndex: false,
      crawlLinks: true,
      routes: [
        '/',
        // Unlisted blog posts: nothing links to them, so the crawler won't find them.
        // Listed here so their URLs keep working as static pages.
        '/blog/animated-menu'
      ],
      ignore: ['/fullstack-test'] // routes to not prerender
    }
  },
  app: {
    head: {
      // Page titles come from each page; app.vue's titleTemplate appends " | William Rinaldi"
      meta: [{
        name: 'description',
        content: 'Senior front-end developer with 10 years turning complex data into usable dashboards, analytics tools, and data-heavy interfaces in Vue, Nuxt, and TypeScript.'
      }],
      htmlAttrs: {
        lang: 'en'
      },
      link: [{ rel: 'icon', type: 'image/x-icon', sizes: '32x32', href: '/favicon_32x32.ico' }]
    }
  },

  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
      ...(process.env.NODE_ENV === 'production' ? { cssnano: {} } : {})
    }
  },

  image: {
    providers: {
      provider: 'unsplash',
      unsplash: {
        baseUrl: 'https://api.unsplash.com'
      },
    },
    format: ['webp'],
    presets: {
      product: {
        modifiers: {
          format: 'webp',
          fit: 'cover',
          quality: '60'
        }
      }
    }
  },

  runtimeConfig: {
    currencyKey: process.env.CURRENCY_API_KEY,
    imageKey: process.env.UNSPLASH_API_KEY,
  },

  modules: [
    '@nuxt/image',
    'nuxt-icon',
    '@vite-pwa/nuxt',
    '@nuxt/content',
    '@nuxtjs/sitemap',
    'nuxt-vitalizer',
  ],

  vitalizer: {
    disableStylesheets: 'entry'  // ← This removes the blocking entry.*.css link
    // Optional extras if you want more aggressive LCP wins:
    // disablePrefetchLinks: true,
    // disablePreloadLinks: true
  },

  content: {
    documentDriven: true,
    highlight: {
      theme: 'github-dark'
    }
  },

  site: {
    url: 'https://williamrinaldi.com',
    name: 'William Rinaldi',
  },

  sitemap: {
    exclude: ['/fullstack-test']
  },

pwa: {
  devOptions: { enabled: false },
  registerType: 'autoUpdate',
  manifest: {
    id: 'com.williamrinaldi.portfolio',  // Pixel/Android app recognition
    name: 'William Rinaldi Portfolio',
    short_name: 'WRinaldi',
    description: 'Front End Developer William Rinaldi portfolio website',
    lang: 'en',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    theme_color: '#000000',
    background_color: '#FFFFFF',
    icons: [
      {
        src: 'maskable_icon_x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any maskable'
      },
      {
        src: 'maskable_icon_x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any maskable'
      }
    ]
  },

  workbox: {
    navigateFallback: '/', 
    globPatterns: ['**/*.{js,css,html,ico,png,svg}'],

    // Precache static pages explicitly, root '/' handled automatically
    additionalManifestEntries: [
      { url: '/about', revision: '1' },
      { url: '/experience', revision: '1' },
      { url: '/blog', revision: '1' }
    ],

    runtimeCaching: [
      {
        urlPattern: /^https:\/\/williamrinaldi\.com\/.*$/,
        handler: 'NetworkFirst',
        method: 'GET',
        options: {
          cacheName: 'network-cache',
          cacheableResponse: {
            statuses: [0, 200],
          },
        },
      },
      {
        urlPattern: /\/$/,
        handler: 'StaleWhileRevalidate',
        options: {
          cacheName: 'html-cache',
        },
      },
    ]
  }

},


  compatibilityDate: '2025-04-12'
})