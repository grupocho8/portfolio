import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import GlassCard from '../../components/shared/GlassCard';

const projects = [
  { 
    id: 1, 
    title: "HospyAries", 
    description: "Sistema de gestión de reservaciones y control de ventas optimizado.", 
    tech: ["React", "Supabase", "Framer Motion"],
    path: "/landings/landing-1",
    tag: "SAAS / MANAGEMENT"
  },
  { id: 2, title: "Hotel San Carlos", description: "Experiencia de hospitalidad premium.", path: "/landings/landing-2", tag: "LUXURY" },
  { id: 3, title: "Restaurante Chiltepe", description: "Sabores auténticos, interfaz moderna.", path: "/landings/landing-3", tag: "FOOD & DRINK" },
  { id: 4, title: "Doña Carmen", description: "Tradición culinaria reimaginada.", path: "/landings/landing-4", tag: "TRADITION" },
  { id: 5, title: "Selección Nacional", description: "El portal del orgullo nicaragüense.", path: "/landings/landing-5", tag: "SPORTS" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 }
  }
};

const itemVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { type: "spring", stiffness: 100, damping: 20 }
  }
};

const PortfolioHub = () => {
  const { scrollYProgress } = useScroll();
  const yRange = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
  const opacityRange = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      {/* Hero Section */}
      <motion.section 
        style={{ y: yRange, opacity: opacityRange }}
        className="h-screen flex flex-col justify-center px-8 md:px-24 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
        </div>

        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-zinc-500 font-mono tracking-[0.3em] mb-4 block"
        >
          ALPHADEVS // STUDIO
        </motion.span>
        
        <h1 className="text-[12vw] font-bold tracking-tighter leading-[0.8] mb-8">
          DIGITAL<br />
          <span className="text-zinc-800">CRAFT.</span>
        </h1>
        
        <p className="text-xl md:text-3xl text-zinc-400 max-w-3xl leading-relaxed font-light">
          Diseñamos y construimos interfaces de alta gama que definen el futuro de la web. 
          Minimalismo absoluto, rendimiento extremo.
        </p>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest text-zinc-600">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-zinc-600 to-transparent" />
        </motion.div>
      </motion.section>

      {/* Grid Section */}
      <section className="px-8 md:px-24 pb-48">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6"
        >
          {projects.map((project, index) => {
            const isFirst = index === 0;
            return (
              <motion.div 
                key={project.id} 
                variants={itemVariants}
                className={`${
                  isFirst ? "lg:col-span-4 lg:row-span-2" : "lg:col-span-2"
                }`}
              >
                <Link to={project.path}>
                  <GlassCard className={`h-full flex flex-col ${isFirst ? 'min-h-[600px] justify-between' : 'min-h-[350px] justify-end'}`}>
                    <div>
                      <span className="text-zinc-500 text-[10px] font-mono tracking-widest block mb-4">
                        {project.tag}
                      </span>
                      <h2 className={`${isFirst ? 'text-6xl' : 'text-3xl'} font-bold mb-4 tracking-tight`}>
                        {project.title}
                      </h2>
                      {isFirst && (
                        <p className="text-xl text-zinc-400 max-w-md leading-relaxed mb-6">
                          {project.description}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.tech?.map(t => (
                          <span key={t} className="px-3 py-1 rounded-full border border-white/5 bg-white/5 text-[10px] text-zinc-300">
                            {t}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex justify-between items-center group-hover:translate-x-2 transition-transform duration-500">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 group-hover:text-white transition-colors">
                          Explorar Caso
                        </span>
                        <svg className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </div>
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Footer minimal */}
      <footer className="px-8 md:px-24 py-12 border-t border-white/5 flex justify-between items-center text-zinc-600 text-[10px] tracking-widest font-mono">
        <span>© 2026 ALPHADEVS</span>
        <span>NICARAGUA // GLOBAL</span>
      </footer>
    </div>
  );
};

export default PortfolioHub;
