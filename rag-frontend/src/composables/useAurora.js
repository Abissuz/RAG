import gsap from 'gsap';

export function useAurora() {
  const initAuroraAnimation = (elementRef) => {
    if (!elementRef.value) return;

    // Animación que atraviesa toda la pantalla
    gsap.fromTo(elementRef.value, 
      { y: "-80vh" }, // Empieza escondida por arriba
      {
        y: "120vh",   // Baja hasta salir completamente por abajo
        duration: 12, // Más lento para que el efecto de luz sea elegante
        repeat: -1,
        yoyo: true,   // Vuelve a subir suavemente
        ease: "sine.inOut" 
      }
    );
  };

  return { initAuroraAnimation };
}