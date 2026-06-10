import { motion } from 'framer-motion';

const GlassCard = ({ children, className = "", onClick }) => {
  return (
    <motion.div
      whileHover={{ 
        scale: 1.02,
        rotateX: -5,
        rotateY: 5,
        boxShadow: "0 0 25px rgba(255, 255, 255, 0.1)"
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={onClick}
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 backdrop-blur-md p-8 cursor-pointer group ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Subtle glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default GlassCard;
