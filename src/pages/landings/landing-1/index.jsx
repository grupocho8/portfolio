import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import GlassButton from '../../../components/shared/GlassButton';

const HospyAries = () => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 p-8 z-50 flex justify-between items-center w-full">
        <Link to="/" className="text-2xl font-bold tracking-tighter group flex items-center gap-2 text-white">
          <motion.span 
            initial={{ rotate: 0 }}
            whileHover={{ rotate: -90 }}
            className="text-zinc-600"
          >
            ←
          </motion.span>
          VOLVER
        </Link>
        <div className="hidden md:flex gap-8 text-[10px] tracking-[0.3em] text-zinc-500 font-bold uppercase">
          <span>PROYECTO 01</span>
          <span>ESTADO: ACTIVO</span>
        </div>
      </nav>

      {/* Hero Detail */}
      <header className="relative h-screen flex items-center px-8 md:px-24 overflow-hidden">
        <motion.div 
          style={{ scale, opacity }}
          className="relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-[15vw] font-black tracking-tighter leading-none mb-4 uppercase">
              HOSPY<br/><span className="text-zinc-800">ARIES</span>
            </h1>
            <div className="flex gap-4 items-center mb-8">
              <span className="px-4 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-xs font-mono uppercase tracking-widest">
                CORE SYSTEM
              </span>
              <span className="text-zinc-500 font-mono text-xs uppercase tracking-[0.3em]">
                Advanced Booking Engine
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Hero Background Image */}
        <div className="absolute right-0 top-0 w-full h-full opacity-30 pointer-events-none">
          <img 
            src="https://loremflickr.com/800/600/hotel,reception?seed=hero" 
            alt="Hotel Hero" 
            className="w-full h-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/80 to-black" />
        </div>

        {/* Abstract shape decoration */}
        <div className="absolute right-[-10%] top-[20%] w-[50%] aspect-square border border-white/5 rounded-full animate-[spin_30s_linear_infinite]" />
      </header>

      {/* Project Overview */}
      <section className="px-8 md:px-24 py-48 grid grid-cols-1 md:grid-cols-2 gap-24 border-t border-white/5 bg-zinc-950/50">
        <div className="space-y-12">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase italic">
            Hospitality<br/><span className="text-blue-500">Architecture.</span>
          </h2>
          <p className="text-2xl text-zinc-400 leading-relaxed font-light">
            HospyAries es un sistema de gestión de alta precisión diseñado para optimizar el flujo de trabajo operativo. 
            Elimina la complejidad de los catálogos tradicionales para enfocarse puramente en la **eficiencia de ventas y reservaciones**.
          </p>
          <ul className="space-y-6 text-zinc-500 font-mono text-sm uppercase tracking-widest">
            <li className="flex items-center gap-4">
              <span className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)]" />
              Sincronización Supabase Real-time
            </li>
            <li className="flex items-center gap-4">
              <span className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)]" />
              Sales Control Dashboard v2.0
            </li>
            <li className="flex items-center gap-4">
              <span className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)]" />
              Zero-Friction Booking Engine
            </li>
          </ul>
        </div>

        <div className="relative">
          <div className="aspect-[4/5] bg-black rounded-[3rem] border border-white/10 overflow-hidden relative group shadow-2xl">
             <img 
               src="https://loremflickr.com/800/600/hotel,reception?seed=preview" 
               alt="Hospitality Preview" 
               className="w-full h-full object-cover opacity-40 group-hover:opacity-70 transition-all duration-700 grayscale hover:grayscale-0 scale-110 group-hover:scale-100"
             />
             <div className="absolute inset-12 border border-white/5 rounded-[2rem] flex items-center justify-center pointer-events-none">
                <span className="text-white font-black text-3xl tracking-[0.5em] uppercase rotate-90 opacity-10">CORE SYSTEM</span>
             </div>
          </div>
          {/* Floating stat card */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            className="absolute -bottom-12 -left-12 p-10 bg-zinc-900/90 border border-white/10 rounded-3xl backdrop-blur-2xl shadow-[0_30px_100px_rgba(0,0,0,0.5)]"
          >
            <span className="text-zinc-500 text-[10px] block mb-4 font-mono tracking-[0.3em] uppercase font-bold">Performance Metric</span>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl font-black tracking-tighter text-white">0.8</span>
              <span className="text-2xl font-bold text-blue-500">ms</span>
            </div>
            <p className="text-[10px] text-zinc-500 mt-4 font-mono uppercase tracking-widest font-bold">Cloud DB Latency</p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-8 md:px-24 py-64 text-center border-t border-white/5 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-500/5 blur-[120px] rounded-full translate-y-1/2" />
        <h3 className="text-7xl md:text-[10rem] font-black tracking-tighter mb-16 uppercase italic relative z-10">
          Scale Up<br/><span className="text-zinc-900">Today.</span>
        </h3>
        <div className="relative z-10">
          <GlassButton className="px-16 py-8 text-2xl tracking-[0.3em] uppercase font-black hover:bg-white hover:text-black transition-all">
            Solicitar Demo Técnica
          </GlassButton>
        </div>
      </section>
    </div>
  );
};

export default HospyAries;
