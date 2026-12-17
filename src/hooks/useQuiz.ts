import { useState, useEffect, useCallback } from 'react';
import { quizQuestions, TOTAL_QUESTIONS, type QuizAnswers, STORAGE_KEY, STORAGE_STEP_KEY } from '../data/questions';
import { profiles, type ProfileId, profileOrder } from '../data/profiles';
import { trackEvent, trackStandardEvent } from '../services/tracking';

export interface QuizState {
  currentStep: number;
  answers: QuizAnswers;
  isComplete: boolean;
  profile: ProfileId | null;
}

const INITIAL_STATE: QuizState = {
  currentStep: 1,
  answers: {},
  isComplete: false,
  profile: null,
};

export function useQuiz() {
  const [state, setState] = useState<QuizState>(INITIAL_STATE);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedAnswers = localStorage.getItem(STORAGE_KEY);
      const savedStep = localStorage.getItem(STORAGE_STEP_KEY);

      if (savedAnswers) {
        const parsed = JSON.parse(savedAnswers);
        setState((prev) => ({ ...prev, answers: parsed }));
      }

      if (savedStep) {
        const step = parseInt(savedStep, 10);
        if (step >= 1 && step <= TOTAL_QUESTIONS) {
          setState((prev) => ({ ...prev, currentStep: step }));
        } else if (step > TOTAL_QUESTIONS) {
          setState((prev) => ({ ...prev, currentStep: TOTAL_QUESTIONS + 1, isComplete: true }));
        }
      }
    } catch (error) {
      console.warn('[Quiz] Failed to load saved state', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const saveState = useCallback((answers: QuizAnswers, step: number) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
      localStorage.setItem(STORAGE_STEP_KEY, step.toString());
    } catch (error) {
      console.warn('[Quiz] Failed to save state', error);
    }
  }, []);

  const clearState = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(STORAGE_STEP_KEY);
      localStorage.removeItem('mi-primera-cocina-quiz-profile');
    } catch (error) {
      console.warn('[Quiz] Failed to clear state', error);
    }
  }, []);

  const selectAnswer = useCallback(
    (questionId: string, value: string) => {
      setState((prev) => {
        const newAnswers = { ...prev.answers, [questionId]: value };
        const currentQuestion = quizQuestions.find((q) => q.id === prev.currentStep);
        const nextStep = Math.min(prev.currentStep + 1, TOTAL_QUESTIONS + 1);
        const isLastQuestion = prev.currentStep === TOTAL_QUESTIONS;

        if (prev.currentStep === 1) {
          trackEvent('QuizStart');
        }

        if (currentQuestion) {
          trackStandardEvent('QuizStep', {
            step: prev.currentStep,
            question_id: currentQuestion.id,
            answer_value: value,
          });
        }

        saveState(newAnswers, nextStep);

        return {
          ...prev,
          currentStep: nextStep,
          answers: newAnswers,
          isComplete: isLastQuestion,
        };
      });
    },
    [saveState]
  );

  const goToStep = useCallback(
    (step: number) => {
      if (step >= 1 && step <= TOTAL_QUESTIONS + 1) {
        setState((prev) => {
          saveState(prev.answers, step);
          return { ...prev, currentStep: step };
        });
      }
    },
    [saveState]
  );

  const goBack = useCallback(() => {
    setState((prev) => {
      const newStep = Math.max(prev.currentStep - 1, 1);
      saveState(prev.answers, newStep);
      return { ...prev, currentStep: newStep };
    });
  }, [saveState]);

  const calculateProfile = useCallback((): ProfileId => {
    const { answers } = state;

    const q2 = answers['q2'] || '';
    const q4 = answers['q4'] || '';
    const q5 = answers['q5'] || '';
    const q7 = answers['q7'] || '';

    const scores: Record<ProfileId, number> = { A: 0, B: 0, C: 0, D: 0 };

    if (q2 === 'nada' || q2 === 'basico') scores.A += 3;
    if (q2 === 'intermedio') scores.D += 2;
    if (q2 === 'avanzado') scores.D += 3;

    if (q4 === 'inicio' || q4 === 'ideas') scores.A += 2;
    if (q4 === 'tiempo') scores.B += 3;
    if (q4 === 'compras') scores.C += 2;

    if (q5 === 'muy-poco' || q5 === 'poco') scores.B += 3;
    if (q5 === 'medio') scores.D += 1;
    if (q5 === 'variable') scores.D += 1;

    if (q7 === 'aprender') scores.A += 3;
    if (q7 === 'independencia') scores.D += 3;
    if (q7 === 'ahorrar') scores.C += 3;
    if (q7 === 'salud') scores.D += 1;

    let maxScore = -1;
    let selectedProfile: ProfileId = 'A';

    profileOrder.forEach((profile) => {
      if (scores[profile] > maxScore) {
        maxScore = scores[profile];
        selectedProfile = profile;
      }
    });

    return selectedProfile;
  }, [state.answers]);

  const completeQuiz = useCallback(() => {
    const profile = calculateProfile();

    setState((prev) => {
      saveState(prev.answers, TOTAL_QUESTIONS + 1);
      try {
        localStorage.setItem('mi-primera-cocina-quiz-profile', profile);
      } catch (error) {
        console.warn('[Quiz] Failed to save profile', error);
      }
      trackStandardEvent('QuizComplete', { profile_id: profile });
      trackStandardEvent('ViewContent', {
        content_name: 'Mi Primera Cocina',
        content_type: 'product',
        value: 7.9,
        currency: 'USD',
      });

      return {
        ...prev,
        currentStep: TOTAL_QUESTIONS + 1,
        isComplete: true,
        profile,
      };
    });
  }, [calculateProfile, saveState]);

  const restartQuiz = useCallback(() => {
    clearState();
    setState(INITIAL_STATE);
  }, [clearState]);

  const currentQuestion = quizQuestions.find((q) => q.id === state.currentStep);
  const progress = state.currentStep / TOTAL_QUESTIONS;
  const profileData = state.profile ? profiles[state.profile] : null;

  return {
    state,
    currentQuestion,
    progress,
    profileData,
    isLoaded,
    selectAnswer,
    goToStep,
    goBack,
    completeQuiz,
    restartQuiz,
    totalQuestions: TOTAL_QUESTIONS,
  };
}