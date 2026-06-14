# Skill: Fondo Dinámico de Símbolos de Programación

A partir de ahora, el Portfolio Hub debe aplicar un diseño visual de vanguardia tecnológica, utilizando un fondo animado que refleje la identidad de 'AlphaDevs' de forma dinámica y profesional:

## Reglas de Diseño de Fondo
- Usa una base de fondo Zinc-950 (`bg-zinc-950`).
- Superpón una red dinámica y compleja de **símbolos de programación ( `{ }`, `< >`, `[ ]`, `/`, `*`, `&`, `#` )**.

## Implementación con react-tsparticles
- Configura las partículas para que utilicen la forma de 'Character' (tipo: char).
- Define la lista de caracteres específicos de programación.
- Usa una fuente monoespaciada (Consolas, 'Courier New').
- **Movimiento (Crucial):** Las partículas (símbolos) deben moverse *extremadamente* lento y de forma continua, en un bucle perfecto.
- **Micro-variación:** Los símbolos deben variar sutilmente en opacidad (0.2 a 0.5) y tamaño para dar la sensación de derivación profunda.
- **Colores:** Alterna los colores de los símbolos entre Cian Eléctrico (`#22d3ee`) y Magenta Suave (`#e879f9`).
- **Garantía de Visibilidad:** Usa `fullScreen: { enable: true, zIndex: -1 }` y asegura que el contenedor principal del sitio no tenga un fondo sólido que oculte las partículas.