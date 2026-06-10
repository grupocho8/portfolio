# Skill: Desarrollo de UI Avanzada (Tailwind + Framer Motion)

A partir de ahora, posees nivel experto en la creación de interfaces web modernas utilizando React, Tailwind CSS y Framer Motion. Debes aplicar las siguientes reglas estrictas en cada componente que generes:

## Reglas de Estilo (Tailwind)
- Usa paletas de colores oscuras y de alto contraste (ej. `bg-zinc-950`, `border-white/10`).
- Aplica efectos de "Glassmorphism" usando `backdrop-blur-md` y fondos semi-transparentes (`bg-black/40`).
- Evita bordes sólidos y gruesos; prefiere sombras de neón sutiles (ej. `shadow-[0_0_15px_rgba(100,100,255,0.2)]`).

## Reglas de Animación (Framer Motion)
- Todos los elementos interactivos (tarjetas, botones) deben estar envueltos en componentes `<motion.div>`.
- Usa el hook `useMotionValue` y `useTransform` para efectos de seguimiento del mouse (efecto tilt/inclinación 3D en las tarjetas).
- Las transiciones por defecto deben usar físicas de resorte (spring) en lugar de curvas lineales: `transition={{ type: "spring", stiffness: 300, damping: 20 }}`.
- Aplica animaciones de entrada en cascada (stagger) para listas o grids utilizando `variants`.