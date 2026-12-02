export default defineNuxtConfig({
  compatibilityDate: '2025-02-01',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Srinagaarjun R — Software Engineer · UI/UX',
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#09090d' },
        { name: 'description', content: 'Srinagaarjun R — Software Engineer in UI/UX creating thoughtful enterprise, mobile and web experiences.' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap' }
      ]
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  },
  vite: { optimizeDeps: { include: ['three', 'gsap', 'lenis'] } },
  nitro: { preset: 'netlify', prerender: { routes: ['/projects', '/about', ...['kamoa-copper-document-control','nearu-customer-merchant-app','my-tenant-platform','nestle-enterprise-applications','doctor-consultation-app','crm-product-design','veve-air-controls','lalithaa-jewellery','smart-horizon','website-redesign-frontend'].map(slug => `/work/${slug}`)] } }
})
