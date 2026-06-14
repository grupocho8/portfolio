import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Code, Coffee, Cake, Soup, Eye, ExternalLink } from 'lucide-react';
import GlassCard from '../../components/shared/GlassCard';
import GlassButton from '../../components/shared/GlassButton';
import FloatingSymbols from '../../components/shared/FloatingSymbols';

const projects = [
  { 
    id: 1, 
    title: "Coffee Route 41", 
    description: "Ubicados en Estelí - Del meson 3 1/2 al este. Cel: 5725-7983. Una experiencia sensorial única.", 
    tech: ["React", "Tailwind", "Interactive UI"],
    path: "/landings/landing-2", 
    tag: "COFFEE SHOP",
    accent: "#06b6d4",
    icon: "coffee"
  },
  { 
    id: 2, 
    title: "CandyLand", 
    description: "Especialistas en repostería creativa para bodas, cumpleaños y eventos especiales en Estelí.", 
    tech: ["React", "Sweet UI", "Animation"], 
    path: "/landings/landing-3", 
    tag: "BAKERY & EVENTS",
    accent: "#ec4899",
    icon: "cake"
  },
  { 
    id: 3, 
    title: "ANTEIKU RAMEN", 
    description: "Especialistas en Ramen y productos asiáticos premium en el corazón de Estelí. Tienda de cultura japonesa.", 
    tech: ["React", "Modern Japanese", "E-commerce"], 
    path: "/landings/landing-4", 
    tag: "JAPANESE STORE",
    accent: "#ef4444",
    icon: "ramen"
  },
  { 
    id: 4, 
    title: "Totito Jr", 
    description: "Genuino sabor mexicano en Estelí. Tacos, Burritos, Quesadillas y Nachos con un estilo moderno.", 
    tech: ["React", "Street Food UI", "Interactive Menu"], 
    path: "/landings/landing-5", 
    tag: "MEXICAN FOOD",
    accent: "#fbbf24",
    icon: "hat"
  },
  { 
    id: 5, 
    title: "Clínica del Ojo Vida", 
    description: "Excelencia en salud visual. Exámenes computarizados y tratamiento oftalmológico especializado en Estelí.", 
    tech: ["React", "Medical UI", "Health-Tech"], 
    path: "/landings/landing-6", 
    tag: "HEALTH CARE",
    accent: "#3b82f6",
    icon: "eye"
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

const ProjectIcon = ({ type, color }) => {
  const iconProps = { size: 48, strokeWidth: 1.5 };
  
  const icons = {
    coffee: <Coffee {...iconProps} />,
    cake: <Cake {...iconProps} />,
    ramen: <Soup {...iconProps} />,
    eye: <Eye {...iconProps} />,
    hat: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12">
        <path d="M2 17c0-2 4-3 10-3s10 1 10 3" />
        <path d="M7 14c0-3 2-6 5-6s5 3 5 6" />
        <path d="M12 8V5" />
        <path d="M3 17h18" />
      </svg>
    )
  };

  return (
    <motion.div
      animate={{ 
        y: [0, -10, 0],
        scale: [1, 1.05, 1],
        opacity: [0.5, 1, 0.5],
        filter: [`drop-shadow(0 0 0px ${color}00)`, `drop-shadow(0 0 15px ${color}66)`, `drop-shadow(0 0 0px ${color}00)`]
      }}
      transition={{ 
        duration: 4, 
        repeat: Infinity,
        ease: "easeInOut" 
      }}
      style={{ color }}
      className="absolute top-8 right-8"
    >
      {icons[type]}
    </motion.div>
  );
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { 
      staggerChildren: 0.1,
      delayChildren: 0.3 
    }
  }
};

const itemVariants = {
  hidden: { y: 60, opacity: 0 },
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
    <div className="relative min-h-screen bg-zinc-950 text-white font-sans overflow-hidden">
      <FloatingSymbols />

      <div className="relative z-10">
        
        {/* Hero Section */}
        <motion.section 
          style={{ y: yRange, opacity: opacityRange }}
          className="h-screen flex flex-col justify-center px-8 md:px-24 relative overflow-hidden"
        >
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-cyan-400 font-mono tracking-[0.3em] mb-4 block"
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
            <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-600 to-transparent" />
          </motion.div>
        </motion.section>

        {/* Grid Section */}
        <section className="px-8 md:px-24 pb-48">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {projects.map((project) => (
              <motion.div 
                key={project.id} 
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: `0 20px 40px rgba(0,0,0,0.4), 0 0 25px ${project.accent}33`,
                  transition: { type: "spring", stiffness: 300, damping: 20 }
                }}
                className="h-full rounded-3xl"
              >
                <Link to={project.path}>
                  <GlassCard className="h-full flex flex-col min-h-[400px] justify-between p-8 relative overflow-hidden group border-white/5 !bg-black/60 hover:!bg-black/80 transition-all duration-500">
                    <ProjectIcon type={project.icon} color={project.accent} />
                    
                    <div className="relative z-10">
                      <span 
                        style={{ color: project.accent }}
                        className="text-[10px] font-mono tracking-widest block mb-4"
                      >
                        {project.tag}
                      </span>
                      <h2 className="text-4xl font-bold mb-4 tracking-tight group-hover:translate-x-2 transition-transform duration-500">
                        {project.title}
                      </h2>
                      <p className="text-sm text-zinc-400 max-w-sm leading-relaxed mb-8">
                        {project.description}
                      </p>
                    </div>

                    <div className="relative z-10">
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.tech?.map(t => (
                          <span key={t} className="px-3 py-1 rounded-full border border-white/5 bg-white/5 text-[10px] text-zinc-300">
                            {t}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex justify-between items-center group-hover:translate-x-2 transition-transform duration-500">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 group-hover:text-white transition-colors">
                          Explorar Proyecto
                        </span>
                        <ExternalLink className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" />
                      </div>
                    </div>

                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                      style={{ 
                        background: `radial-gradient(600px circle at 50% 50%, ${project.accent}15, transparent 50%)` 
                      }}
                    />
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
            
            <div className="hidden md:block h-full min-h-[400px]" />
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
              <motion.div 
                key={member.name} 
                variants={itemVariants}
                whileHover={{ y: -10, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              >
                <GlassCard className="flex flex-col items-center text-center py-12 !bg-black/60 border-white/5 hover:border-white/20 transition-all">
                  <div className="w-24 h-24 rounded-full border-2 border-white/10 mb-6 overflow-hidden flex items-center justify-center p-1 bg-gradient-to-tr from-cyan-500 to-pink-500">
                    <img 
                      src={member.avatar} 
                      alt={member.name} 
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <h3 className="text-2xl font-bold mb-6 tracking-tight">{member.name}</h3>
                  <a href={member.github} target="_blank" rel="noopener noreferrer" className="w-full px-8">
                    <GlassButton className="w-full flex items-center justify-center gap-2 text-sm py-3 border-white/10 hover:border-cyan-500/50 transition-colors">
                      <Code className="w-4 h-4" />
                      <span>GitHub Profile</span>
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
    </div>
  );
};

export default PortfolioHub;
