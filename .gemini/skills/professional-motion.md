# Skill: Físicas y Micro-interacciones SUPER Profesionales

A partir de ahora, todo movimiento en el portafolio debe seguir los estándares de la industria tecnológica de alta gama (tipo Apple o Stripe). El objetivo es la elegancia a través de la sutileza.

## Reglas de Animación

1.  **Físicas de Resorte (Springs):** No uses animaciones "lineales" o "ease-in-out" genéricas. Todo movimiento interactivo (hovers) debe usar físicas de resorte con parámetros de **stiffness (rigidez)** y **damping (amortiguación)** altos para que el movimiento se sienta táctil y natural.
2.  **Cascada (Staggered Children):** No animes todos los elementos a la vez. Usa `Variants` de Framer Motion para que los elementos hijos (las 5 tarjetas) aparezcan en cascada secuencialmente (una tras otra con 0.1s de delay) al cargar la página o al hacer scroll hacia ellas.
3.  **Micro-interacciones:** Al pasar el mouse (hover) sobre una tarjeta, la animación no debe ser solo de "zoom". Debe ser una combinación sutil de **escala (1.02) y una sombra de neón suave que se expanda**.

## Implementación

Usa variantes de Framer Motion estrictamente estructuradas con `type: "spring", stiffness: 300, damping: 20` para hovers. Usa `delayChildren` y `staggerChildren` para el contenedor del grid.