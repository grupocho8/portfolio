import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Code, ChevronDown } from 'lucide-react'; // <-- Cambio aquí
import GlassCard from '../../components/shared/GlassCard';
import GlassButton from '../../components/shared/GlassButton';

const projects = [
  { 
    id: 1, 
    title: "HospyAries", 
    description: "Núcleo avanzado de reservaciones diseñado para la eficiencia operativa absoluta.", 
    tech: ["React", "Supabase", "Framer Motion"],
    path: "/landings/landing-1",
    tag: "SAAS / MANAGEMENT"
  },
  { 
    id: 2, 
    title: "Coffee Le Route", 
    description: "Ubicados en Estelí - Del meson 3 1/2 al este. Cel: 5725-7983", 
    tech: ["React", "Tailwind", "Interactive UI"],
    path: "/landings/landing-2", 
    tag: "COFFEE SHOP",
    image: "/src/assets/logos/WhatsApp Image 2026-06-11 at 3.32.03 PM.jpeg"
  },
  { 
    id: 3, 
    title: "CandyLand", 
    description: "Especialistas en repostería creativa para bodas, cumpleaños y eventos especiales en Estelí.", 
    tech: ["React", "Sweet UI", "Animation"], 
    path: "/landings/landing-3", 
    tag: "BAKERY & EVENTS"
  },
  { 
    id: 4, 
    title: "ANTEIKU RAMEN", 
    description: "Especialistas en Ramen y productos asiáticos premium en el corazón de Estelí. No somos restaurante, somos tu tienda de cultura japonesa.", 
    tech: ["React", "Modern Japanese", "E-commerce"], 
    path: "/landings/landing-4", 
    tag: "JAPANESE STORE",
    accent: "#BC002D"
  },
  { 
    id: 5, 
    title: "Mexican Food \"Totito Jr\"", 
    description: "Genuino sabor mexicano en Estelí. Tacos, Burritos, Quesadillas, Nachos y más con un estilo moderno y rápido.", 
    tech: ["React", "Street Food UI", "Interactive Menu"], 
    path: "/landings/landing-5", 
    tag: "MEXICAN FOOD",
    accent: "#FFD700"
  },
  { 
    id: 6, 
    title: "Clínica del Ojo Vida", 
    description: "Excelencia en salud visual. Exámenes computarizados, diagnóstico y tratamiento oftalmológico especializado en Estelí.", 
    tech: ["React", "Medical UI", "Health-Tech"], 
    path: "/landings/landing-6", 
    tag: "HEALTH CARE",
    accent: "#0057B8"
  },
];

const team = [
  { 
    name: "Heidy Luna", 
    github: "https://github.com/HeidyLuna250",
    avatar: "https://github.com/HeidyLuna250.png"
  },
  { 
    name: "Juan Calero", 
    github: "https://github.com/juancalero07",
    avatar: "https://github.com/juancalero07.png"
  },
  { 
    name: "Losvu", 
    github: "https://github.com/Losvu",
    avatar: "https://github.com/Losvu.png"
  },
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
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-white selection:text-black">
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
            const isCandy = project.title === "CandyLand";
            const isAnteiku = project.title === "ANTEIKU RAMEN";
            const isTotito = project.title.includes("Totito");
            const isClinica = project.title.includes("Clínica");
            return (
              <motion.div 
                key={project.id} 
                variants={itemVariants}
                className={`${
                  isFirst ? "lg:col-span-4 lg:row-span-2" : "lg:col-span-2"
                }`}
              >
                <Link to={project.path}>
                  <GlassCard className={`h-full flex flex-col !bg-zinc-900 ${
                    isCandy ? 'border-[#FFC1CC]/30 shadow-[0_0_20px_rgba(255,193,204,0.1)]' : 
                    isAnteiku ? 'border-[#BC002D]/40 shadow-[0_0_20px_rgba(188,0,45,0.15)] hover:border-[#BC002D]' :
                    isTotito ? 'border-[#FFD700]/40 shadow-[0_0_20px_rgba(255,215,0,0.1)] hover:border-[#FFD700]' :
                    isClinica ? 'border-[#0057B8]/40 shadow-[0_0_20px_rgba(0,87,184,0.15)] hover:border-[#0057B8]' :
                    'border-white/10'
                  } ${isFirst ? 'min-h-[600px] justify-between' : 'min-h-[350px] justify-end'} transition-colors duration-500`}>
                    <div>
                      <span className={`${
                        isCandy ? 'text-[#FFC1CC]' : 
                        isAnteiku ? 'text-[#BC002D]' : 
                        isTotito ? 'text-[#FFD700]' :
                        isClinica ? 'text-[#0057B8]' :
                        'text-zinc-500'
                      } text-[10px] font-mono tracking-widest block mb-4`}>
                        {project.tag}
                      </span>
                      <h2 className={`${isFirst ? 'text-6xl' : 'text-3xl'} font-bold mb-4 tracking-tight`}>
                        {project.title}
                      </h2>
                      {project.image && (
                        <div className="mb-6 rounded-xl overflow-hidden h-32 w-full bg-zinc-800 border border-white/5">
                          <img src={project.image} alt={project.title} className="w-full h-full object-contain p-4" onError={(e) => { e.target.src = "https://picsum.photos/400/200?coffee"; }} />
                        </div>
                      )}
                      <p className="text-sm text-zinc-400 max-w-md leading-relaxed mb-6">
                        {project.description}
                      </p>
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

      {/* Team Section */}
      <section className="px-8 md:px-24 pb-48">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">El Equipo</h2>
          <p className="text-xl text-zinc-400 max-w-2xl leading-relaxed font-light">
            Un colectivo de mentes creativas y desarrolladores de élite enfocados en forjar
            soluciones tecnológicas de alto rendimiento y estética impecable.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {team.map((member) => (
            <motion.div key={member.name} variants={itemVariants}>
              <GlassCard className="flex flex-col items-center text-center py-12 !bg-zinc-900 border-white/10">
                <div className="w-24 h-24 rounded-full border border-white/10 mb-6 overflow-hidden flex items-center justify-center">
                  <img 
                    src={member.avatar} 
                    alt={member.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-6 tracking-tight">{member.name}</h3>
                <a href={member.github} target="_blank" rel="noopener noreferrer">
                  <GlassButton className="flex items-center gap-2 text-sm px-6 py-2">
                    <Code className="w-5 h-5 text-white" />
                    <span>GitHub</span>
                  </GlassButton>
                </a>
              </GlassCard>
            </motion.div>
          ))}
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
