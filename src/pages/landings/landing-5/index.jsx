import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import GlassButton from '../../../components/shared/GlassButton';

const Landing5 = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <nav className="fixed top-0 left-0 w-full p-8 z-50 flex justify-between items-center backdrop-blur-md bg-black/20">
        <Link to="/" className="text-2xl font-bold tracking-tighter">AD<span className="text-zinc-600">.</span></Link>
        <GlassButton onClick={() => window.history.back()}>Regresar</GlassButton>
      </nav>

      <main className="relative pt-48 px-8 md:px-24 overflow-hidden">
        {/* Background text decoration */}
        <div className="absolute -right-24 top-48 text-[20rem] font-black text-zinc-900/30 select-none pointer-events-none rotate-90">
          NIC
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative z-10"
        >
          <h1 className="text-7xl md:text-9xl font-bold tracking-tighter mb-8">
            SELECCIÓN<br/>NACIONAL
          </h1>
          <p className="text-2xl text-zinc-400 max-w-xl mb-12">
            El portal oficial del orgullo nicaragüense. Sigue cada paso de nuestros atletas hacia la gloria.
          </p>
          <div className="flex gap-4">
            <GlassButton>Próximos Juegos</GlassButton>
            <GlassButton className="bg-white text-black">Ver Resultados</GlassButton>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Landing5;
