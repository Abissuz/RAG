import { ref, onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';

export function useAurora(layerRefs) {
  // layerRefs es un array de referencias a los divs de las capas (mínimo 2, ideal 3)
  let timelines = [];
  let typingTimeline = null; // para la animación al escribir

  // Colores que irán rotando (puedes personalizarlos)
  const colors = [
    'rgba(0, 255, 200, 0.4)',  // cyan
    'rgba(180, 0, 255, 0.3)',  // púrpura
    'rgba(0, 180, 255, 0.3)',  // azul
  ];

  function startContinuousAnimation() {
    if (!layerRefs.value) return;
    timelines = layerRefs.value.map((layer, index) => {
      if (!layer) return null;
      const tl = gsap.timeline({ repeat: -1, yoyo: true });
      tl.to(layer, {
        x: gsap.utils.random(-30, 30),
        y: gsap.utils.random(-30, 30),
        scale: gsap.utils.random(0.9, 1.1),
        opacity: gsap.utils.random(0.5, 0.8),
        duration: gsap.utils.random(3, 6),
        ease: 'sine.inOut',
      });
      // Cambio de color suave
      tl.to(layer, {
        backgroundColor: colors[(index + 1) % colors.length],
        duration: 4,
        ease: 'none',
      }, 0); // empieza al mismo tiempo

      return tl;
    }).filter(Boolean);
  }

  // Efecto de pulso al escribir
  function triggerTypingEffect() {
    // Si ya hay una animación de tipeo en curso, la reiniciamos
    if (typingTimeline) {
      typingTimeline.restart();
      return;
    }
    typingTimeline = gsap.timeline({
      onComplete: () => { typingTimeline = null; }
    });
    layerRefs.value.forEach((layer) => {
      if (!layer) return;
      typingTimeline.to(layer, {
        scale: 1.2,
        duration: 0.2,
        ease: 'power2.out',
      }, 0);
      typingTimeline.to(layer, {
        scale: 1.0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)',
      }, 0.2);
    });
  }

  onMounted(() => {
    if (layerRefs.value && layerRefs.value.length) {
      startContinuousAnimation();
    }
  });

  onBeforeUnmount(() => {
    timelines.forEach(tl => tl.kill());
    if (typingTimeline) typingTimeline.kill();
  });

  return {
    triggerTypingEffect,
  };
}