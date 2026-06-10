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
      <nav className="fixed top-0 left-0 w-full p-8 z-50 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-tighter group flex items-center gap-2">
          <motion.span 
            initial={{ rotate: 0 }}
            whileHover={{ rotate: -90 }}
            className="text-zinc-600"
          >
            ←
          </motion.span>
          VOLVER
        </Link>
        <div className="hidden md:flex gap-8 text-[10px] tracking-[0.3em] text-zinc-500">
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
            <h1 className="text-[15vw] font-black tracking-tighter leading-none mb-4">
              HOSPY<br/><span className="text-zinc-900">ARIES</span>
            </h1>
            <div className="flex gap-4 items-center mb-8">
              <span className="px-4 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-xs font-mono">
                REACT + SUPABASE
              </span>
              <span className="text-zinc-500 font-mono text-xs uppercase tracking-widest">
                Gestión Operativa
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Abstract shape decoration */}
        <div className="absolute right-[-10%] top-[20%] w-[50%] aspect-square border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
      </header>

      {/* Project Overview */}
      <section className="px-8 md:px-24 py-48 grid grid-cols-1 md:grid-cols-2 gap-24 border-t border-white/5">
        <div className="space-y-12">
          <h2 className="text-5xl font-bold tracking-tight">Arquitectura de Reservas.</h2>
          <p className="text-2xl text-zinc-400 leading-relaxed font-light">
            HospyAries es un sistema de gestión de alta precisión diseñado para optimizar el flujo de trabajo operativo. 
            Elimina la complejidad de los catálogos tradicionales para enfocarse puramente en la **eficiencia de ventas y reservaciones**.
          </p>
          <ul className="space-y-4 text-zinc-500 font-mono text-sm">
            <li className="flex items-center gap-4">
              <span className="w-2 h-2 bg-blue-500 rounded-full" />
              Sincronización en tiempo real con Supabase.
            </li>
            <li className="flex items-center gap-4">
              <span className="w-2 h-2 bg-blue-500 rounded-full" />
              Dashboard de control de ventas centralizado.
            </li>
            <li className="flex items-center gap-4">
              <span className="w-2 h-2 bg-blue-500 rounded-full" />
              Motor de reservaciones sin fricción.
            </li>
          </ul>
        </div>

        <div className="relative">
          <div className="aspect-[4/5] bg-zinc-950 rounded-[3rem] border border-white/10 overflow-hidden relative group">
             <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 to-black" />
             <div className="absolute inset-12 border border-white/5 rounded-[2rem] flex items-center justify-center">
                <span className="text-zinc-800 font-bold text-2xl tracking-widest uppercase rotate-90">Preview // UI</span>
             </div>
          </div>
          {/* Floating stat card */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            className="absolute -bottom-12 -left-12 p-8 bg-zinc-900 border border-white/10 rounded-2xl backdrop-blur-xl"
          >
            <span className="text-zinc-500 text-[10px] block mb-2 font-mono">RENDIMIENTO</span>
            <span className="text-4xl font-bold tracking-tighter">0.8ms</span>
            <p className="text-[10px] text-blue-400 mt-2 font-mono">LATENCIA DE DB</p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-8 md:px-24 py-48 text-center border-t border-white/5">
        <h3 className="text-7xl md:text-9xl font-bold tracking-tighter mb-12">¿LISTO PARA ESCALAR?</h3>
        <GlassButton className="px-12 py-6 text-xl">Solicitar Demo Técnica</GlassButton>
      </section>
    </div>
  );
};

export default HospyAries;
