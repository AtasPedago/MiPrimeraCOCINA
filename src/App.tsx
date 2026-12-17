import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Quiz } from './pages/Quiz';
import { Result } from './pages/Result';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/resultado" element={<Result />} />
          <Route path="/privacidad" element={<Privacy />} />
          <Route path="/terminos" element={<Terms />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

function Privacy() {
  return (
    <div className="min-h-screen py-16 lg:py-20">
      <div className="container-page">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-playfair heading-lg text-charcoal mb-8">Política de Privacidad</h1>
          <div className="prose prose-charcoal max-w-none font-lato body">
            <p className="mb-4">Esta política describe cómo recopilamos, usamos y protegemos tu información cuando interactúas con el quiz de Mi Primera Cocina.</p>
            <h2 className="font-playfair heading-md text-charcoal mt-8 mb-4">Datos que recopilamos</h2>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li>Respuestas del quiz (almacenadas localmente en tu navegador)</li>
              <li>Datos de navegación anónimos (Meta Pixel)</li>
              <li>Parámetros UTM de campañas publicitarias</li>
            </ul>
            <h2 className="font-playfair heading-md text-charcoal mt-8 mb-4">Uso de los datos</h2>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li>Personalizar tu resultado del quiz</li>
              <li>Medir efectividad de campañas publicitarias</li>
              <li>Mejorar la experiencia del usuario</li>
            </ul>
            <h2 className="font-playfair heading-md text-charcoal mt-8 mb-4">Tus derechos</h2>
            <p className="mb-4">Puedes borrar tus datos del quiz en cualquier momento limpiando los datos del sitio en tu navegador. No almacenamos información personal identificable en servidores.</p>
            <p className="mb-4">Contacto: privacidad@miprimeracocina.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Terms() {
  return (
    <div className="min-h-screen py-16 lg:py-20">
      <div className="container-page">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-playfair heading-lg text-charcoal mb-8">Términos y Condiciones</h1>
          <div className="prose prose-charcoal max-w-none font-lato body">
            <p className="mb-4">Al usar este sitio y comprar Mi Primera Cocina, aceptas estos términos.</p>
            <h2 className="font-playfair heading-md text-charcoal mt-8 mb-4">Producto</h2>
            <p className="mb-4">Mi Primera Cocina es un e-book digital en español latinoamericano con 100 recetas. Se entrega en formato PDF tras la compra.</p>
            <h2 className="font-playfair heading-md text-charcoal mt-8 mb-4">Precio y pago</h2>
            <p className="mb-4">Precio: US$ 7,90 (pago único). El procesamiento de pagos se realiza a través de Cakto.</p>
            <h2 className="font-playfair heading-md text-charcoal mt-8 mb-4">Entrega</h2>
            <p className="mb-4">Acceso digital inmediato tras confirmación de pago según los términos de la plataforma de pago.</p>
            <h2 className="font-playfair heading-md text-charcoal mt-8 mb-4">Garantía</h2>
            <p className="mb-4">La garantía de reembolso se rige por la política de la plataforma de pagos (Cakto).</p>
            <h2 className="font-playfair heading-md text-charcoal mt-8 mb-4">Propiedad intelectual</h2>
            <p className="mb-4">El contenido es propiedad de los creadores. La compra otorga licencia de uso personal, no comercial.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;