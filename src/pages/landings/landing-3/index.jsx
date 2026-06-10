import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import GlassButton from '../../../components/shared/GlassButton';

const Landing3 = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <nav className="fixed top-0 left-0 w-full p-8 z-50 flex justify-between items-center backdrop-blur-md bg-black/20">
        <Link to="/" className="text-2xl font-bold tracking-tighter">AD<span className="text-zinc-600">.</span></Link>
        <GlassButton onClick={() => window.history.back()}>Regresar</GlassButton>
      </nav>

      <main className="pt-48 px-8 md:px-24">
        <div className="flex flex-col md:flex-row items-center gap-24 mb-48">
          <div className="flex-1">
            <motion.h1 
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="text-7xl md:text-9xl font-bold tracking-tighter mb-8"
            >
              CHILTEPE
            </motion.h1>
            <p className="text-2xl text-zinc-400 mb-12 leading-relaxed">
              Autenticidad mexicana elevada a su máxima expresión. Sabores tradicionales en un entorno contemporáneo.
            </p>
            <GlassButton className="bg-white text-black hover:bg-zinc-200">Reservar Mesa</GlassButton>
          </div>
          <div className="flex-1 w-full aspect-square bg-zinc-900 rounded-full border border-white/10 flex items-center justify-center relative">
            <div className="absolute inset-0 animate-pulse bg-white/5 rounded-full" />
            <span className="text-4xl font-bold opacity-20">PLATILLO INSIGNIA</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Landing3;
