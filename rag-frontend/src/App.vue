<template>
  <div ref="glowRef" class="app-background" :style="backgroundStyle">
    <!-- Cubo 3D girando -->
    <div class="cube-container">
      <div class="cube">
        <div class="face front"></div>
        <div class="face back"></div>
        <div class="face right"></div>
        <div class="face left"></div>
        <div class="face top"></div>
        <div class="face bottom"></div>
      </div>
    </div>

    <!-- Zona de contenido -->
    <ChatView />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import ChatView from './components/ChatView.vue';
import { useMouseGlow } from './composables/useMouseGlow.js';

const { glowRef, pos } = useMouseGlow();

const backgroundStyle = computed(() => ({
  background: `radial-gradient(circle at ${pos.value.x * 100}% ${pos.value.y * 100}%, rgba(128, 0, 255, 0.15), transparent 50%),
               radial-gradient(circle at ${(1 - pos.value.x) * 100}% ${(1 - pos.value.y) * 100}%, rgba(255, 0, 255, 0.1), transparent 50%),
               #0d0d0d`,
}));
</script>

<style scoped>
.app-background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: #0d0d0d;
  overflow: hidden;
  z-index: 0;
  transition: background 0.3s ease;
}

/* Cubo 3D */
.cube-container {
  perspective: 800px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100px;
  height: 100px;
  z-index: 1;
}

.cube {
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  animation: spin 12s infinite linear;
}

.face {
  position: absolute;
  width: 100px;
  height: 100px;
  background: rgba(128, 0, 255, 0.4);
  border: 2px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 0 20px rgba(128, 0, 255, 0.5);
  border-radius: 10px;
  backdrop-filter: blur(5px);
}

.front  { transform: translateZ(50px); }
.back   { transform: rotateY(180deg) translateZ(50px); }
.right  { transform: rotateY(90deg) translateZ(50px); }
.left   { transform: rotateY(-90deg) translateZ(50px); }
.top    { transform: rotateX(90deg) translateZ(50px); }
.bottom { transform: rotateX(-90deg) translateZ(50px); }

@keyframes spin {
  from { transform: rotateX(0deg) rotateY(0deg); }
  to   { transform: rotateX(360deg) rotateY(360deg); }
}
</style>