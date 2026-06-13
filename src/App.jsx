import { Routes, Route } from 'react-router-dom';

// Importamos el Hub Principal
import PortfolioHub from './pages/portfolio/PortfolioHub';

// Importamos las 6 Landings
import Landing1 from './pages/landings/landing-1/index';
import Landing2 from './pages/landings/landing-2/index';
import Landing3 from './pages/landings/landing-3/index';
import Landing4 from './pages/landings/landing-4/index';
import Landing5 from './pages/landings/landing-5/index';
import Landing6 from './pages/landings/landing-6/index';

function App() {
  return (
    <div className="bg-zinc-950 min-h-screen text-white font-sans antialiased">
      <Routes>
        {/* Ruta raíz: El portafolio de AlphaDevs */}
        <Route path="/" element={<PortfolioHub />} />

        {/* Rutas individuales para cada negocio */}
        <Route path="/landings/landing-1" element={<Landing1 />} />
        <Route path="/landings/landing-2" element={<Landing2 />} />
        <Route path="/landings/landing-3" element={<Landing3 />} />
        <Route path="/landings/landing-4" element={<Landing4 />} />
        <Route path="/landings/landing-5" element={<Landing5 />} />
        <Route path="/landings/landing-6" element={<Landing6 />} />
      </Routes>
    </div>
  );
}

export default App;