import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const symbols = ['{', '}', '<', '>', '/', '[', ']', '*', '#', '&'];

export default function FloatingSymbols() {
  const [elements, setElements] = useState([]);

  useEffect(() => {
    // Generamos 40 símbolos aleatorios distribuidos por la pantalla
    const newElements = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      char: symbols[Math.floor(Math.random() * symbols.length)],
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: 15 + Math.random() * 20, // Movimiento muy lento (15 a 35 segundos)
      delay: Math.random() * -20, // Delay negativo para que ya estén moviéndose al cargar
      color: Math.random() > 0.5 ? 'text-cyan-400' : 'text-fuchsia-400'
    }));
    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-zinc-950">
      {elements.map((el) => (
        <motion.div
          key={el.id}
          className={`absolute text-2xl md:text-4xl font-mono font-bold opacity-0 ${el.color}`}
          style={{ left: `${el.left}%`, top: `${el.top}%` }}
          animate={{
            y: [0, -150, 0],
            x: [0, Math.random() * 100 - 50, 0],
            opacity: [0.05, 0.25, 0.05], // Súper sutil para no molestar la lectura
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: el.duration,
            repeat: Infinity,
            delay: el.delay,
            ease: "linear"
          }}
        >
          {el.char}
        </motion.div>
      ))}
    </div>
  );
}