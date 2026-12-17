import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle,
  BookOpen,
  Camera,
  Gift,
  ArrowRight,
  Sparkles,
  Shield,
  Download,
  Smartphone,
  ChevronDown,
  ChevronUp,
  Clock,
  PiggyBank,
  Users,
  Home,
  X,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { TrackingEvents, buildCheckoutUrl } from '../services/tracking';
import { config } from '../config';
import { categories, bonuses, faqs, price } from '../data/profiles';
import { useQuiz } from '../hooks/useQuiz';

interface CategoryDetail {
  name: string;
  count: number;
  recipes: Array<{ id: number; title: string; minutes: number; photo: string }>;
}

const categoryRecipes: Record<string, CategoryDetail> = {
  'Desayunos fáciles': {
    name: 'Desayunos fáciles',
    count: 15,
    recipes: [
      { id: 1, title: 'Tostadas con huevo y aguacate', minutes: 12, photo: '/assets/fotos/001.webp' },
      { id: 2, title: 'Avena con banana y canela', minutes: 10, photo: '/assets/fotos/002.webp' },
      { id: 3, title: 'Huevos revueltos con tomate', minutes: 10, photo: '/assets/fotos/003.webp' },
      { id: 4, title: 'Yogur con fruta y avena tostada', minutes: 8, photo: '/assets/fotos/004.webp' },
      { id: 5, title: 'Panqueques de banana', minutes: 15, photo: '/assets/fotos/005.webp' },
    ],
  },
  'Almuerzos sencillos': {
    name: 'Almuerzos sencillos',
    count: 20,
    recipes: [
      { id: 16, title: 'Arroz con pollo y zanahoria', minutes: 30, photo: '/assets/fotos/016.webp' },
      { id: 17, title: 'Lentejas guisadas con papa', minutes: 35, photo: '/assets/fotos/017.webp' },
      { id: 18, title: 'Pollo a la plancha con ensalada', minutes: 20, photo: '/assets/fotos/018.webp' },
      { id: 19, title: 'Arroz salteado con huevo y verduras', minutes: 15, photo: '/assets/fotos/019.webp' },
      { id: 20, title: 'Ensalada de garbanzos y atún', minutes: 10, photo: '/assets/fotos/020.webp' },
    ],
  },
  'Cenas rápidas': {
    name: 'Cenas rápidas',
    count: 20,
    recipes: [
      { id: 36, title: 'Quesadillas de queso y frijoles', minutes: 12, photo: '/assets/fotos/036.webp' },
      { id: 38, title: 'Wrap de pollo y lechuga', minutes: 15, photo: '/assets/fotos/038.webp' },
      { id: 39, title: 'Tostadas de atún y aguacate', minutes: 8, photo: '/assets/fotos/039.webp' },
      { id: 40, title: 'Pizza rápida de tortilla', minutes: 12, photo: '/assets/fotos/040.webp' },
      { id: 41, title: 'Ensalada de huevo y aguacate', minutes: 15, photo: '/assets/fotos/041.webp' },
    ],
  },
  'Pastas y platos económicos': {
    name: 'Pastas y platos económicos',
    count: 15,
    recipes: [
      { id: 56, title: 'Pasta cremosa con tomate', minutes: 20, photo: '/assets/fotos/056.webp' },
      { id: 57, title: 'Espaguetis al ajo y aceite', minutes: 15, photo: '/assets/fotos/057.webp' },
      { id: 58, title: 'Pasta con atún y tomate', minutes: 20, photo: '/assets/fotos/058.webp' },
      { id: 59, title: 'Macarrones con queso', minutes: 18, photo: '/assets/fotos/059.webp' },
      { id: 60, title: 'Pasta con espinaca y ricota', minutes: 18, photo: '/assets/fotos/060.webp' },
    ],
  },
  'Snacks y comidas ligeras': {
    name: 'Snacks y comidas ligeras',
    count: 10,
    recipes: [
      { id: 71, title: 'Palomitas caseras', minutes: 8, photo: '/assets/fotos/071.webp' },
      { id: 72, title: 'Hummus rápido con zanahoria', minutes: 10, photo: '/assets/fotos/072.webp' },
      { id: 73, title: 'Bruschettas de tomate', minutes: 10, photo: '/assets/fotos/073.webp' },
      { id: 74, title: 'Bastones de pepino con yogur', minutes: 7, photo: '/assets/fotos/074.webp' },
      { id: 75, title: 'Garbanzos crujientes al horno', minutes: 35, photo: '/assets/fotos/075.webp' },
    ],
  },
  'Postres fáciles': {
    name: 'Postres fáciles',
    count: 10,
    recipes: [
      { id: 81, title: 'Manzana tibia con canela', minutes: 10, photo: '/assets/fotos/081.webp' },
      { id: 82, title: 'Mousse de yogur y cacao', minutes: 5, photo: '/assets/fotos/082.webp' },
      { id: 83, title: 'Banana dorada con canela', minutes: 8, photo: '/assets/fotos/083.webp' },
      { id: 84, title: 'Arroz con leche individual', minutes: 25, photo: '/assets/fotos/084.webp' },
      { id: 85, title: 'Bizcocho de cacao en taza', minutes: 8, photo: '/assets/fotos/085.webp' },
    ],
  },
  'Comidas de emergencia': {
    name: 'Comidas de emergencia',
    count: 10,
    recipes: [
      { id: 91, title: 'Arroz con atún y maíz', minutes: 10, photo: '/assets/fotos/091.webp' },
      { id: 92, title: 'Sopa rápida de fideos y huevo', minutes: 12, photo: '/assets/fotos/092.webp' },
      { id: 93, title: 'Tortilla de avena salada', minutes: 10, photo: '/assets/fotos/093.webp' },
      { id: 94, title: 'Papas cocidas con atún', minutes: 18, photo: '/assets/fotos/094.webp' },
      { id: 95, title: 'Pasta con mantequilla y queso', minutes: 12, photo: '/assets/fotos/095.webp' },
    ],
  },
};

const previewPages = [
  { page: 'Portada', image: '/assets/capa.png' },
  { page: 'Índice', image: '/assets/fotos/056.webp' },
  { page: 'Receta 056', image: '/assets/fotos/056.webp' },
  { page: 'Receta 001', image: '/assets/fotos/001.webp' },
  { page: 'Receta 036', image: '/assets/fotos/036.webp' },
  { page: 'Receta 071', image: '/assets/fotos/071.webp' },
  { page: 'Receta 081', image: '/assets/fotos/081.webp' },
  { page: 'Receta 091', image: '/assets/fotos/091.webp' },
];

export function Result() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [showPreview, setShowPreview] = useState<number | null>(null);
  const navigate = useNavigate();
  
  const { profileData, isLoaded } = useQuiz();

  // Redirect to home if quiz not completed
  useEffect(() => {
    if (isLoaded && !profileData) {
      navigate('/');
    }
  }, [isLoaded, profileData, navigate]);

  const handleCheckoutClick = (ctaType: 'primary' | 'secondary') => {
    TrackingEvents.checkoutClick(ctaType);
    TrackingEvents.initiateCheckout(price.amount, price.currency);

    const checkoutUrl = buildCheckoutUrl(config.checkoutUrl);
    if (checkoutUrl) {
      window.open(checkoutUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const scrollToOffer = () => {
    const offerSection = document.getElementById('oferta');
    if (offerSection) {
      offerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      offerSection.focus();
    }
  };

  // Show loading state while quiz data loads
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory">
        <div className="progress-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-fill animate-pulse" style={{ width: '50%' }} />
        </div>
      </div>
    );
  }

  // Redirect handled by useEffect, but guard against null profileData
  if (!profileData) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-40 bg-ivory/95 backdrop-blur-sm border-b border-sand/50">
        <div className="container-page flex items-center justify-between h-16 lg:h-20">
          <div className="flex items-center gap-3">
            <span className="font-playfair heading-md text-charcoal">Mi Primera Cocina</span>
          </div>
          <Button variant="ghost" size="sm" onClick={scrollToOffer}>
            Quiero mis 100 recetas
          </Button>
        </div>
      </header>

      <main className="pt-16 lg:pt-20" id="main-content" tabIndex={-1}>
        {/* Section 1: Resultado Personalizado */}
        <section className="section" aria-labelledby="result-headline">
          <div className="container-page">
            <div className="max-w-3xl mx-auto">
              <article className="result-profile-card animate-in text-center">
                <div className="result-profile-badge mb-4">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Tu perfil: {profileData.title}</span>
                </div>
                <h1 id="result-headline" className="font-playfair heading-lg text-charcoal mb-4">
                  {profileData.headline}
                </h1>
                <p className="font-lato body-lg text-charcoal/70 mb-6">{profileData.description}</p>

                <div className="grid sm:grid-cols-2 gap-4 text-left">
                  {profileData.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-olive flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="font-lato body-sm text-charcoal/80">{benefit}</span>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Section 2: Identificación */}
        <section className="section bg-white" aria-labelledby="identificacion-headline">
          <div className="container-page">
            <div className="max-w-3xl mx-auto text-center">
              <h2 id="identificacion-headline" className="font-playfair heading-lg text-charcoal mb-6">
                Aprender a cocinar no requiere experiencia profesional, equipos caros ni ingredientes sofisticados.
              </h2>
              <div className="grid sm:grid-cols-3 gap-6 mt-10">
                {[
                  { icon: Home, title: 'En tu cocina', desc: 'Con lo que ya tienes' },
                  { icon: PiggyBank, title: 'Presupuesto real', desc: 'Ingredientes accesibles' },
                  { icon: Clock, title: 'Tu tiempo', desc: 'Recetas de 10-30 min' },
                ].map((item, index) => (
                  <div key={item.title} className="p-4 animate-in" style={{ animationDelay: `${index * 100}ms` }}>
                    <div className="w-12 h-12 rounded-xl bg-olive/10 flex items-center justify-center mx-auto mb-3 text-olive">
                      <item.icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-playfair heading-sm text-charcoal mb-1">{item.title}</h3>
                    <p className="font-lato body-sm text-charcoal/70">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Presentación del Producto */}
        <section className="section" aria-labelledby="producto-headline">
          <div className="container-page">
            <div className="max-w-4xl mx-auto">
              <div className="card overflow-hidden animate-in">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative aspect-[3/4] bg-sand flex items-center justify-center p-8 lg:p-12">
                    <img
                      src="/assets/capa.png"
                      alt="Portada de Mi Primera Cocina - 100 recetas fáciles para aprender a cocinar desde cero"
                      className="w-full h-full object-contain max-h-[400px] drop-shadow-xl"
                    />
                  </div>
                  <div className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
                    <span className="font-dm caption text-olive mb-2">E-book digital</span>
                    <h2 id="producto-headline" className="font-playfair heading-lg text-charcoal mb-4">
                      Mi Primera Cocina
                    </h2>
                    <p className="font-lato body-lg text-charcoal/70 mb-6">
                      100 recetas fáciles para aprender a cocinar desde cero.
                    </p>
                    <div className="flex flex-wrap gap-3 mb-6">
                      {[
                        { icon: BookOpen, label: '118 páginas' },
                        { icon: Camera, label: '100 fotos gastronómicas' },
                        { icon: Users, label: 'Para 1 persona' },
                        { icon: Clock, label: '10-30 min cocción' },
                      ].map((spec, i) => (
                        <span key={i} className="flex items-center gap-1.5 font-dm body-sm text-charcoal/70 bg-sand px-3 py-1.5 rounded-full">
                          <spec.icon className="w-4 h-4" aria-hidden="true" />
                          {spec.label}
                        </span>
                      ))}
                    </div>
                    <Button
                      variant="primary"
                      size="xl"
                      fullWidth={true}
                      onClick={() => handleCheckoutClick('primary')}
                      className="group"
                    >
                      QUIERO APRENDER A COCINAR
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Button>
                    <p className="font-dm caption text-charcoal/50 text-center mt-3">
                      {price.formatted} · {price.type} · Acceso digital inmediato
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Qué está incluido */}
        <section className="section bg-white" aria-labelledby="incluido-headline">
          <div className="container-page">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 id="incluido-headline" className="font-playfair heading-lg text-charcoal mb-4">
                ¿Qué está incluido?
              </h2>
              <p className="font-lato body-lg text-charcoal/70">
                Todo lo que necesitas para comenzar a cocinar por tu cuenta, en un solo lugar.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {[
                { icon: BookOpen, title: '118 páginas', desc: 'Contenido completo y estructurado' },
                { icon: Camera, title: '100 recetas ilustradas', desc: 'Cada receta con su fotografía' },
                { icon: Sparkles, title: '100 fotos IA', desc: 'Imágenes gastronómicas generadas por IA' },
                { icon: Home, title: 'Ingredientes accesibles', desc: 'Productos de supermercado común' },
                { icon: CheckCircle, title: 'Paso a paso', desc: 'Instrucciones claras y numeradas' },
                { icon: Users, title: 'Para una persona', desc: 'Porciones individuales sin desperdicio' },
                { icon: Shield, title: 'Fundamentos', desc: 'Técnicas básicas explicadas' },
                { icon: Gift, title: '3 bonos incluidos', desc: 'Menú, lista de compras y guía' },
              ].map((item, i) => (
                <div key={i} className="card p-5 text-center animate-in" style={{ animationDelay: `${i * 50}ms` }}>
                  <div className="w-12 h-12 rounded-xl bg-olive/10 flex items-center justify-center mx-auto mb-3 text-olive">
                    <item.icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-playfair heading-sm text-charcoal mb-1">{item.title}</h3>
                  <p className="font-lato body-sm text-charcoal/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Categorías */}
        <section className="section" aria-labelledby="categorias-headline">
          <div className="container-page">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 id="categorias-headline" className="font-playfair heading-lg text-charcoal mb-4">
                7 categorías, 100 recetas
              </h2>
              <p className="font-lato body-lg text-charcoal/70">
                Organizadas para que siempre sepas qué preparar.
              </p>
            </div>
            <div className="space-y-4 max-w-4xl mx-auto">
              {categories.map((category, catIndex) => {
                const detail = categoryRecipes[category.name];
                const isExpanded = expandedCategory === category.name;
                const recipesToShow = detail?.recipes.slice(0, isExpanded ? detail.count : 3) || [];

                return (
                  <article key={category.name} className="card overflow-hidden animate-in" style={{ animationDelay: `${catIndex * 50}ms` }}>
                    <button
                      onClick={() => setExpandedCategory(isExpanded ? null : category.name)}
                      className="w-full p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left"
                      aria-expanded={isExpanded}
                      aria-controls={`category-${category.name}`}
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-14 h-14 rounded-xl bg-olive/10 flex items-center justify-center flex-shrink-0 text-olive">
                          <Camera className="w-7 h-7" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-playfair heading-md text-charcoal">{category.name}</h3>
                          <p className="font-lato body-sm text-charcoal/60">{category.count} recetas</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <span className="font-dm body-sm text-charcoal/50">Ver {isExpanded ? 'menos' : 'todo'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-charcoal/50" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-charcoal/50" aria-hidden="true" />
                        )}
                      </div>
                    </button>

                    <div id={`category-${category.name}`} className="overflow-hidden transition-all duration-normal" style={{ maxHeight: isExpanded ? '2000px' : '0' }}>
                      <div className="px-5 pb-6 sm:px-6 border-t border-sand/50">
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                          {recipesToShow.map((recipe) => (
                            <Link
                              key={recipe.id}
                              to={`/receta/${recipe.id}`}
                              className="card-interactive aspect-[4/3] relative overflow-hidden p-0"
                              onClick={(e: React.MouseEvent) => e.preventDefault()}
                            >
                              <img
                                src={recipe.photo}
                                alt={`Foto de ${recipe.title}`}
                                className="product-preview-img"
                                loading="lazy"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent p-4 flex flex-col justify-end">
                                <span className="font-dm caption text-white/80 mb-1">{recipe.minutes} min</span>
                                <h4 className="font-playfair heading-sm text-white text-balance">{recipe.title}</h4>
                              </div>
                            </Link>
                          ))}
                        </div>
                        {isExpanded && detail && detail.count > recipesToShow.length && (
                          <p className="font-dm body-sm text-charcoal/50 text-center mt-4">
                            Y {detail.count - recipesToShow.length} recetas más en esta categoría
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 6: Prévia del Producto */}
        <section className="section bg-white" aria-labelledby="previa-headline">
          <div className="container-page">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 id="previa-headline" className="font-playfair heading-lg text-charcoal mb-4">
                Prévia del producto
              </h2>
              <p className="font-lato body-lg text-charcoal/70">
                Explora algunas páginas del e-book. Haz clic para ampliar.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {previewPages.map((page, index) => (
                <button
                  key={page.page}
                  onClick={() => setShowPreview(index)}
                  className="card-interactive aspect-[3/4] relative overflow-hidden p-0 animate-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                  aria-label={`Ver página: ${page.page}`}
                >
                  <img
                    src={page.image}
                    alt={`Página del e-book: ${page.page}`}
                    className="product-preview-img"
                    loading="lazy"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-charcoal/80 to-transparent">
                    <span className="font-dm caption text-white text-balance">{page.page}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: Bonos */}
        <section className="section" aria-labelledby="bonos-headline">
          <div className="container-page">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 id="bonos-headline" className="font-playfair heading-lg text-charcoal mb-4">
                3 bonos incluidos sin costo extra
              </h2>
              <p className="font-lato body-lg text-charcoal/70">
                Los tres bonos están integrados en el e-book para que tengas todo en un solo lugar.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {bonuses.map((bonus, index) => (
                <article key={bonus.id} className="card p-6 text-center animate-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="w-14 h-14 rounded-xl bg-terracotta/10 flex items-center justify-center mx-auto mb-4 text-terracotta">
                    <Gift className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-playfair heading-sm text-charcoal mb-2">{bonus.title}</h3>
                  <p className="font-lato body-sm text-charcoal/70">{bonus.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 8: Oferta Comercial */}
        <section id="oferta" className="section bg-olive text-white" aria-labelledby="oferta-headline">
          <div className="container-page">
            <div className="max-w-3xl mx-auto text-center">
              <h2 id="oferta-headline" className="font-playfair heading-lg text-white mb-4">
                Todo en uno, pago único
              </h2>
              <p className="font-lato body-lg text-white/90 mb-8 max-w-xl mx-auto">
                Acceso digital inmediato · 100 recetas paso a paso · Menú semanal incluido · Lista de compras incluida
              </p>

              <div className="card bg-white/10 border-white/20 backdrop-blur-sm p-8 mb-8">
                <div className="font-playfair display-md text-white mb-2">{price.formatted}</div>
                <div className="font-dm body text-white/80">{price.type}</div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <Button
                  variant="terracotta"
                  size="xl"
                  fullWidth={true}
                  onClick={() => handleCheckoutClick('primary')}
                  className="group"
                >
                  QUIERO APRENDER A COCINAR
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Button>
                <Button
                  variant="secondary"
                  size="xl"
                  fullWidth={true}
                  onClick={() => handleCheckoutClick('secondary')}
                >
                  QUIERO MIS 100 RECETAS
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 text-white/80 font-dm body-sm">
                <span className="flex items-center gap-1.5"><Shield className="w-4 h-4" aria-hidden="true" /> Garantía según plataforma</span>
                <span className="flex items-center gap-1.5"><Download className="w-4 h-4" aria-hidden="true" /> Acceso digital inmediato</span>
                <span className="flex items-center gap-1.5"><Smartphone className="w-4 h-4" aria-hidden="true" /> Se lee en celular</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 9: FAQ */}
        <section className="section bg-white" aria-labelledby="faq-headline">
          <div className="container-page">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 id="faq-headline" className="font-playfair heading-lg text-charcoal mb-4">
                Preguntas frecuentes
              </h2>
              <p className="font-lato body-lg text-charcoal/70">
                Resolvemos tus dudas antes de que empieces.
              </p>
            </div>
            <div className="max-w-2xl mx-auto">
              {faqs.map((faq, index) => (
                <article key={index} className="faq-item animate-in" style={{ animationDelay: `${index * 50}ms` }}>
                  <button
                    className="faq-question"
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    aria-expanded={expandedFaq === index}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span className="text-left flex-1">{faq.question}</span>
                    {expandedFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-charcoal/50 flex-shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-charcoal/50 flex-shrink-0" aria-hidden="true" />
                    )}
                  </button>
                  <div
                    id={`faq-answer-${index}`}
                    className="faq-answer overflow-hidden transition-all duration-normal"
                    style={{ maxHeight: expandedFaq === index ? '500px' : '0', opacity: expandedFaq === index ? 1 : 0 }}
                  >
                    <p>{faq.answer}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="section" aria-labelledby="final-cta-headline">
          <div className="container-page">
            <div className="max-w-xl mx-auto text-center">
              <h2 id="final-cta-headline" className="font-playfair heading-lg text-charcoal mb-4">
                Tu cocina te está esperando
              </h2>
              <p className="font-lato body-lg text-charcoal/70 mb-8">
                100 recetas. Un solo pago. Acceso para siempre.
              </p>
              <Button
                variant="primary"
                size="xl"
                fullWidth={true}
                onClick={() => handleCheckoutClick('primary')}
                className="group max-w-xs mx-auto"
              >
                EMPEZAR AHORA
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Button>
              <p className="font-dm caption text-charcoal/50 mt-4">
                {price.formatted} · Pago único · Acceso digital inmediato
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-sand/50 bg-white">
        <div className="container-page py-8 lg:py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="font-lato body-sm text-charcoal/60">
              Mi Primera Cocina — 100 recetas para aprender a cocinar desde cero
            </p>
            <div className="flex items-center gap-6">
              <Link to="/privacidad" className="font-dm body-sm text-charcoal/60 hover:text-olive transition-colors">
                Privacidad
              </Link>
              <Link to="/terminos" className="font-dm body-sm text-charcoal/60 hover:text-olive transition-colors">
                Términos
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Preview Modal */}
      {showPreview !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 backdrop-blur-sm p-4"
          onClick={() => setShowPreview(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-title"
        >
          <button
            onClick={() => setShowPreview(null)}
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors p-2"
            aria-label="Cerrar previsualización"
          >
            <X className="w-8 h-8" aria-hidden="true" />
          </button>
          <div className="relative max-w-3xl w-full max-h-[90vh]">
            <img
              src={previewPages[showPreview].image}
              alt={`Página completa: ${previewPages[showPreview].page}`}
              className="w-full h-auto rounded-xl shadow-xl"
            />
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <h3 id="preview-title" className="font-playfair heading-md text-white mb-1">
                {previewPages[showPreview].page}
              </h3>
              <p className="font-dm caption text-white/70">Haz clic fuera para cerrar</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}