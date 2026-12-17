export type ProfileId = 'A' | 'B' | 'C' | 'D';

export interface Profile {
  id: ProfileId;
  title: string;
  headline: string;
  description: string;
  benefits: string[];
  featuredCategories: string[];
  recommendedPhotos: number[];
  commercialAngle: string;
}

export const profiles: Record<ProfileId, Profile> = {
  A: {
    id: 'A',
    title: 'Principiante desde cero',
    headline: 'Tu primera cocina comienza aquí.',
    description:
      'No necesitas experiencia previa. Con instrucciones claras y recetas sencillas puedes aprender a preparar tus propias comidas.',
    benefits: [
      'Recetas explicadas paso a paso desde lo más básico',
      'Ingredientes comunes y fáciles de encontrar',
      'Fundamentos de cocina para ganar confianza',
      'Menú semanal organizado para no improvisar',
    ],
    featuredCategories: [
      'Desayunos fáciles',
      'Comidas de emergencia',
      'Snacks y comidas ligeras',
    ],
    recommendedPhotos: [1, 2, 3, 11, 91, 92, 71],
    commercialAngle:
      'Todo lo que necesitas para dar tus primeros pasos en la cocina, sin frustración ni ingredientes imposibles.',
  },
  B: {
    id: 'B',
    title: 'Cocina práctica',
    headline: 'Cocinar no tiene que quitarte horas de tu día.',
    description:
      'Con recetas sencillas y una mejor organización puedes preparar tus comidas sin complicaciones.',
    benefits: [
      'Recetas listas en 15-30 minutos',
      'Menú semanal para planificar en minutos',
      'Lista de compras inteligente para ir una sola vez',
      'Trucos de organización y batch cooking',
    ],
    featuredCategories: [
      'Cenas rápidas',
      'Almuerzos sencillos',
      'Comidas de emergencia',
    ],
    recommendedPhotos: [36, 38, 39, 40, 16, 19, 92],
    commercialAngle:
      'Recetas reales para gente real: rápidas, sabrosas y compatibles con tu rutina.',
  },
  C: {
    id: 'C',
    title: 'Cocina económica',
    headline: 'Descubre cómo aprovechar mejor tus ingredientes.',
    description:
      'Aprende a preparar comidas económicas y organiza tus compras para depender menos de la comida a domicilio.',
    benefits: [
      '100 recetas con ingredientes accesibles',
      'Lista de compras inteligente para no desperdiciar',
      'Recetas para una persona sin merma',
      'Alternativas caseras a pedidos delivery',
    ],
    featuredCategories: [
      'Pastas y platos económicos',
      'Almuerzos sencillos',
      'Comidas de emergencia',
    ],
    recommendedPhotos: [56, 57, 58, 16, 17, 91, 94],
    commercialAngle:
      'Gasta menos comiendo mejor. Cada receta está pensada para tu bolsillo y tu despensa.',
  },
  D: {
    id: 'D',
    title: 'Independencia en la cocina',
    headline: 'Es momento de ganar confianza en tu cocina.',
    description:
      'Descubre nuevas recetas y aprende a organizar tus comidas para tener más autonomía en tu rutina.',
    benefits: [
      'Variedad de 7 categorías culinarias',
      'Técnicas fundamentales explicadas',
      'Menú semanal flexible y adaptable',
      'Guía de supervivencia para resolver imprevistos',
    ],
    featuredCategories: [
      'Desayunos fáciles',
      'Almuerzos sencillos',
      'Cenas rápidas',
      'Pastas y platos económicos',
    ],
    recommendedPhotos: [1, 16, 36, 56, 71, 81, 91],
    commercialAngle:
      'Tu cocina, tus reglas. 100 recetas para cocinar con libertad y disfrutar el proceso.',
  },
};

export const profileOrder: ProfileId[] = ['A', 'B', 'C', 'D'];

export interface CategoryInfo {
  name: string;
  count: number;
  photoIds: number[];
}

export const categories: CategoryInfo[] = [
  { name: 'Desayunos fáciles', count: 15, photoIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] },
  { name: 'Almuerzos sencillos', count: 20, photoIds: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35] },
  { name: 'Cenas rápidas', count: 20, photoIds: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55] },
  { name: 'Pastas y platos económicos', count: 15, photoIds: [56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70] },
  { name: 'Snacks y comidas ligeras', count: 10, photoIds: [71, 72, 73, 74, 75, 76, 77, 78, 79, 80] },
  { name: 'Postres fáciles', count: 10, photoIds: [81, 82, 83, 84, 85, 86, 87, 88, 89, 90] },
  { name: 'Comidas de emergencia', count: 10, photoIds: [91, 92, 93, 94, 95, 96, 97, 98, 99, 100] },
];

export const productSpecs = {
  pages: 118,
  recipes: 100,
  photos: 100,
  bonuses: 3,
  format: 'PDF digital',
  servings: '1 persona',
  language: 'Español latinoamericano',
};

export const bonuses = [
  {
    id: 1,
    title: 'BONUS 01 — Menú Semanal',
    description: 'Organiza tus comidas durante toda la semana.',
  },
  {
    id: 2,
    title: 'BONUS 02 — Lista de Compras Inteligente',
    description: 'Compra los ingredientes que realmente necesitas.',
  },
  {
    id: 3,
    title: 'BONUS 03 — Guía de Supervivencia en la Cocina',
    description: 'Aprende los fundamentos esenciales para comenzar a cocinar.',
  },
];

export const faqs = [
  {
    question: '¿Necesito saber cocinar?',
    answer: 'No. El contenido fue diseñado especialmente para principiantes.',
  },
  {
    question: '¿Las recetas utilizan ingredientes difíciles de encontrar?',
    answer: 'Las recetas priorizan ingredientes comunes y accesibles.',
  },
  {
    question: '¿Las recetas son para una persona?',
    answer: 'Sí. Las recetas están diseñadas principalmente para una porción.',
  },
  {
    question: '¿Cómo recibiré el producto?',
    answer: 'Recibirás acceso digital siguiendo las instrucciones enviadas después de confirmar tu compra.',
  },
  {
    question: '¿Es un pago mensual?',
    answer: 'No. Es un pago único.',
  },
  {
    question: '¿Puedo leerlo desde mi celular?',
    answer: 'Sí. El producto está disponible en formato PDF digital.',
  },
];

export const price = {
  amount: 7.9,
  currency: 'USD',
  formatted: 'US$ 7,90',
  type: 'Pago único',
};