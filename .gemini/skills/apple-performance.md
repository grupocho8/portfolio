# Skill: Optimización de Renderizado a Alta Frecuencia

- Utiliza técnicas de aceleración por hardware en CSS. Anima exclusivamente las propiedades `transform` y `opacity`.
- Añade `will-change: transform` a los elementos que tendrán animaciones complejas antes de que la animación ocurra.
- Nunca animes propiedades que causen reflujo en el navegador (como `width`, `height`, `margin` o `top`).
- Los componentes de React deben estar optimizados para evitar re-renderizados innecesarios durante las transiciones visuales.