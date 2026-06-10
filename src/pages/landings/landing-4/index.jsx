import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import GlassButton from '../../../components/shared/GlassButton';

const Landing4 = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <nav className="fixed top-0 left-0 w-full p-8 z-50 flex justify-between items-center backdrop-blur-md bg-black/20">
        <Link to="/" className="text-2xl font-bold tracking-tighter">AD<span className="text-zinc-600">.</span></Link>
        <GlassButton onClick={() => window.history.back()}>Regresar</GlassButton>
      </nav>

      <main className="pt-48 px-8 md:px-24">
        <section className="max-w-4xl">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-7xl md:text-[10rem] font-bold tracking-tighter mb-12"
          >
            DOÑA<br/>CARMEN
          </motion.h1>
          <div className="h-1 w-24 bg-white mb-12" />
          <p className="text-3xl text-zinc-400 mb-24 leading-tight italic">
            "La cocina de hogar, reimaginada para el mundo moderno."
          </p>
          
          <div className="grid grid-cols-2 gap-4">
             <div className="h-64 bg-zinc-900 rounded-2xl" />
             <div className="h-64 bg-zinc-900 rounded-2xl" />
             <div className="h-64 bg-zinc-900 rounded-2xl col-span-2" />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Landing4;
