export const config = {
  checkoutUrl: import.meta.env.VITE_CHECKOUT_URL || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
  appName: 'Mi Primera Cocina',
  appDescription: 'Aprende a cocinar desde cero con 100 recetas fáciles, económicas y deliciosas',
  defaultLocale: 'es-LA',
  price: {
    amount: 7.9,
    currency: 'USD',
    formatted: 'US$ 7,90',
  },
  routes: {
    home: '/',
    quiz: '/quiz',
    result: '/resultado',
    privacy: '/privacidad',
    terms: '/terminos',
  },
  storageKeys: {
    quizAnswers: 'mi-primera-cocina-quiz-answers',
    quizStep: 'mi-primera-cocina-quiz-step',
    quizProfile: 'mi-primera-cocina-quiz-profile',
  },
} as const;

export type Config = typeof config;