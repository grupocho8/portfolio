import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import GlassButton from '../../../components/shared/GlassButton';

const Landing2 = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <nav className="fixed top-0 left-0 w-full p-8 z-50 flex justify-between items-center backdrop-blur-md bg-black/20">
        <Link to="/" className="text-2xl font-bold tracking-tighter">AD<span className="text-zinc-600">.</span></Link>
        <GlassButton onClick={() => window.history.back()}>Regresar</GlassButton>
      </nav>

      <main className="pt-48 px-8 md:px-24">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-48"
        >
          <span className="text-zinc-500 font-mono tracking-widest uppercase mb-4 block">Luxury Hospitality</span>
          <h1 className="text-8xl md:text-[12rem] font-bold tracking-tighter leading-none mb-12">
            HOTEL<br/>SAN CARLOS
          </h1>
          <p className="text-2xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            Donde la elegancia clásica se encuentra con el confort moderno en el corazón de la ciudad.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-48">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-[600px] bg-zinc-900 rounded-3xl border border-white/5 overflow-hidden group">
              <div className="h-full w-full bg-gradient-to-b from-transparent to-black/80 p-8 flex flex-col justify-end">
                <h3 className="text-2xl font-bold mb-2">Suite Premium 0{i}</h3>
                <p className="text-zinc-400">Desde $299 / noche</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Landing2;
