import { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { QuizProgress } from '../components/ui/ProgressBar';
import { RadioOption } from '../components/ui/RadioOption';
import { Button } from '../components/ui/Button';
import { useQuiz } from '../hooks/useQuiz';

export function Quiz() {
  const navigate = useNavigate();
  const {
    state,
    currentQuestion,
    isLoaded,
    selectAnswer,
    goBack,
    completeQuiz,
    totalQuestions,
  } = useQuiz();

  useEffect(() => {
    if (isLoaded && state.isComplete && state.profile) {
      navigate('/resultado');
    }
  }, [isLoaded, state.isComplete, state.profile, navigate]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory">
        <div className="w-8 h-8 border-4 border-olive border-t-transparent rounded-full animate-spin" aria-label="Cargando quiz" />
      </div>
    );
  }

  if (!currentQuestion && !state.isComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory">
        <p className="font-lato body text-charcoal/60">Cargando pregunta...</p>
      </div>
    );
  }

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && !state.answers[`q${state.currentStep}`]) {
        e.preventDefault();
      }
    },
    [state.currentStep, state.answers]
  );

  if (state.isComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory">
        <div className="w-8 h-8 border-4 border-olive border-t-transparent rounded-full animate-spin" aria-label="Calculando resultado" />
      </div>
    );
  }

  const currentAnswer = state.answers[`q${state.currentStep}`];
  const canGoNext = !!currentAnswer;

  return (
    <div className="min-h-screen" onKeyDown={handleKeyDown}>
      <header className="fixed top-0 left-0 right-0 z-40 bg-ivory/95 backdrop-blur-sm border-b border-sand/50">
        <div className="container-page flex items-center justify-between h-16 lg:h-20">
          <div className="flex items-center gap-3">
            <span className="font-playfair heading-md text-charcoal">Mi Primera Cocina</span>
          </div>
          <QuizProgress currentStep={state.currentStep} totalSteps={totalQuestions} />
        </div>
      </header>

      <main className="pt-16 lg:pt-20 pb-20" id="main-content" tabIndex={-1}>
        <div className="container-page">
          <div className="max-w-2xl mx-auto">
            <article className="animate-in" role="radiogroup" aria-labelledby="question-title">
              <header className="mb-8 text-center">
                <p className="font-dm caption text-olive mb-2">
                  Pregunta {state.currentStep} de {totalQuestions}
                </p>
                <h1 id="question-title" className="font-playfair heading-lg text-charcoal text-balance">
                  {currentQuestion?.text}
                </h1>
              </header>

              <div className="radio-group" role="presentation">
                {currentQuestion?.options.map((option) => (
                  <RadioOption
                    key={option.id}
                    id={option.id}
                    name={`q${state.currentStep}`}
                    value={option.value}
                    label={option.label}
                    checked={currentAnswer === option.value}
                    onChange={() => selectAnswer(`q${state.currentStep}`, option.value)}
                  />
                ))}
              </div>

              <footer className="mt-10 flex items-center justify-between gap-4">
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={goBack}
                  disabled={state.currentStep === 1}
                  aria-label="Pregunta anterior"
                  className="flex-shrink-0"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  <span className="hidden sm:inline">Anterior</span>
                </Button>

                <div className="flex-1" />

                {state.currentStep === totalQuestions ? (
                  <Button
                    variant="primary"
                    size="xl"
                    onClick={completeQuiz}
                    disabled={!canGoNext}
                    aria-label="Ver mi resultado"
                    className="w-full sm:w-auto"
                  >
                    Ver mi resultado
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="xl"
                    onClick={() => {}}
                    disabled={!canGoNext}
                    aria-label="Siguiente pregunta"
                    className="w-full sm:w-auto"
                  >
                    Siguiente
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </Button>
                )}
              </footer>
            </article>
          </div>
        </div>
      </main>
    </div>
  );
}