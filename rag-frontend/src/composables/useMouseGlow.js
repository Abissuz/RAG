import { onMounted, onUnmounted, ref } from 'vue';

export function useMouseGlow() {
  const glowRef = ref(null);
  const pos = ref({ x: 0.5, y: 0.5 }); // posición normalizada (0 a 1)

  function handleMouseMove(e) {
    if (!glowRef.value) return;
    const rect = glowRef.value.getBoundingClientRect();
    pos.value = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    };
  }

  onMounted(() => {
    window.addEventListener('mousemove', handleMouseMove);
  });

  onUnmounted(() => {
    window.removeEventListener('mousemove', handleMouseMove);
  });

  return {
    glowRef,
    pos,
  };
}