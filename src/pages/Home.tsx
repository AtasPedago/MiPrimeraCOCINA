import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChefHat, PiggyBank, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { TrackingEvents } from '../services/tracking';

const benefits = [
  {
    icon: ChefHat,
    title: 'Aprende desde cero',
    description: 'Recetas explicadas paso a paso para principiantes absolutos.',
  },
  {
    icon: PiggyBank,
    title: 'Ahorra dinero cocinando en casa',
    description: 'Deja de gastar en delivery y prepara tus propias comidas.',
  },
  {
    icon: Clock,
    title: 'Prepara comidas sin complicaciones',
    description: 'Recetas rápidas de 10 a 30 minutos para tu rutina diaria.',
  },
];

export function Home() {
  const navigate = useNavigate();

  const handleQuizStart = () => {
    TrackingEvents.quizStart();
    navigate('/quiz');
  };

  return (
    <div className="min-h-screen">
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center py-12 lg:py-20 overflow-hidden" aria-labelledby="home-headline">
        <div className="container-page">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-olive/10 text-olive font-dm body-sm mb-8 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-olive opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-olive"></span>
              </span>
              Quiz gratuito · 8 preguntas · ~1 minuto
            </div>

            <h1 id="home-headline" className="font-playfair display-lg text-charcoal mb-6 animate-slide-up text-balance">
              ¿Quieres aprender a cocinar, pero no sabes por dónde empezar?
            </h1>

            <p className="font-lato body-lg text-charcoal/80 mb-10 animate-slide-up" style={{ animationDelay: '100ms' }}>
              Descubre cómo preparar comidas deliciosas, económicas y sencillas, incluso si nunca has cocinado por tu cuenta.
            </p>

            <div className="grid sm:grid-cols-3 gap-6 mb-12 animate-slide-up" style={{ animationDelay: '200ms' }} role="list" aria-label="Beneficios principales">
              {benefits.map((benefit, index) => (
                <article key={benefit.title} className="card p-6 text-left animate-in" style={{ animationDelay: `${300 + index * 100}ms` }} role="listitem">
                  <div className="w-12 h-12 rounded-xl bg-olive/10 flex items-center justify-center mb-4 text-olive" aria-hidden="true">
                    <benefit.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-playfair heading-sm text-charcoal mb-2">{benefit.title}</h3>
                  <p className="font-lato body-sm text-charcoal/70">{benefit.description}</p>
                </article>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '400ms' }}>
              <Button
                size="xl"
                fullWidth={true}
                onClick={handleQuizStart}
                className="group"
              >
                Descubrir cómo empezar
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Button>
            </div>

            <p className="font-dm caption text-charcoal/50 mt-6 animate-fade-in" style={{ animationDelay: '500ms' }}>
              Gratis · 8 preguntas · Aproximadamente 1 minuto
            </p>
          </div>
        </div>

        <div
          className="absolute inset-0 -z-10 opacity-5 pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[60vh] max-h-[500px] bg-gradient-to-t from-ivory to-transparent" />
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="promise-headline">
        <div className="container-page">
          <div className="max-w-3xl mx-auto text-center">
            <h2 id="promise-headline" className="font-playfair heading-lg text-charcoal mb-4">
              Cocinar también es independencia.
            </h2>
            <p className="font-lato body-lg text-charcoal/70">
              Aprende a cocinar desde cero con 100 recetas fáciles, económicas y deliciosas, explicadas paso a paso.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}