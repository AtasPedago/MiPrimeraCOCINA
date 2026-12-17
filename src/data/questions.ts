export interface QuizOption {
  id: string;
  label: string;
  value: string;
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: QuizOption[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    text: '¿Con quién vives actualmente?',
    options: [
      { id: 'q1-a', label: 'Vivo solo', value: 'solo' },
      { id: 'q1-b', label: 'Vivo con mi pareja', value: 'pareja' },
      { id: 'q1-c', label: 'Comparto vivienda', value: 'compartida' },
      { id: 'q1-d', label: 'Vivo con mi familia', value: 'familia' },
    ],
  },
  {
    id: 2,
    text: '¿Cuál es tu nivel en la cocina?',
    options: [
      { id: 'q2-a', label: 'No sé cocinar', value: 'nada' },
      { id: 'q2-b', label: 'Sé preparar algunas cosas', value: 'basico' },
      { id: 'q2-c', label: 'Cocino platos básicos', value: 'intermedio' },
      { id: 'q2-d', label: 'Quiero aprender nuevas recetas', value: 'avanzado' },
    ],
  },
  {
    id: 3,
    text: '¿Con qué frecuencia pides comida a domicilio?',
    options: [
      { id: 'q3-a', label: 'Todos los días', value: 'diario' },
      { id: 'q3-b', label: 'Varias veces por semana', value: 'semanal' },
      { id: 'q3-c', label: 'Una vez por semana', value: 'ocasional' },
      { id: 'q3-d', label: 'Casi nunca', value: 'nunca' },
    ],
  },
  {
    id: 4,
    text: '¿Qué es lo que más te cuesta al cocinar?',
    options: [
      { id: 'q4-a', label: 'No sé qué preparar', value: 'ideas' },
      { id: 'q4-b', label: 'No sé cómo empezar', value: 'inicio' },
      { id: 'q4-c', label: 'No tengo mucho tiempo', value: 'tiempo' },
      { id: 'q4-d', label: 'Organizar las compras', value: 'compras' },
    ],
  },
  {
    id: 5,
    text: '¿Cuánto tiempo tienes para cocinar?',
    options: [
      { id: 'q5-a', label: 'Menos de 15 minutos', value: 'muy-poco' },
      { id: 'q5-b', label: 'Entre 15 y 30 minutos', value: 'poco' },
      { id: 'q5-c', label: 'Entre 30 y 45 minutos', value: 'medio' },
      { id: 'q5-d', label: 'Depende del día', value: 'variable' },
    ],
  },
  {
    id: 6,
    text: '¿Qué comidas te gustaría aprender a preparar?',
    options: [
      { id: 'q6-a', label: 'Desayunos fáciles', value: 'desayunos' },
      { id: 'q6-b', label: 'Almuerzos y cenas', value: 'principales' },
      { id: 'q6-c', label: 'Comidas rápidas y económicas', value: 'rapidas' },
      { id: 'q6-d', label: 'Un poco de todo', value: 'todo' },
    ],
  },
  {
    id: 7,
    text: '¿Cuál es tu principal objetivo?',
    options: [
      { id: 'q7-a', label: 'Ahorrar dinero', value: 'ahorrar' },
      { id: 'q7-b', label: 'Ser más independiente', value: 'independencia' },
      { id: 'q7-c', label: 'Comer mejor', value: 'salud' },
      { id: 'q7-d', label: 'Aprender a cocinar', value: 'aprender' },
    ],
  },
  {
    id: 8,
    text: '¿Qué te ayudaría más a comenzar?',
    options: [
      { id: 'q8-a', label: 'Recetas explicadas paso a paso', value: 'pasos' },
      { id: 'q8-b', label: 'Ingredientes fáciles de encontrar', value: 'ingredientes' },
      { id: 'q8-c', label: 'Un menú semanal organizado', value: 'menu' },
      { id: 'q8-d', label: 'Una guía completa para principiantes', value: 'guia' },
    ],
  },
];

export const TOTAL_QUESTIONS = quizQuestions.length;

export type QuizAnswers = Record<string, string>;

export const STORAGE_KEY = 'mi-primera-cocina-quiz-answers';
export const STORAGE_STEP_KEY = 'mi-primera-cocina-quiz-step';