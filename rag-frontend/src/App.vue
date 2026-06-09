<template>
  <div class="main-wrapper">
    <div class="aurora-strip" ref="auroraRef"></div>
    
    <div class="chat-content">
      <ChatView />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAurora } from './composables/useAurora';
import ChatView from './components/ChatView.vue';

// Referencia al div
const auroraRef = ref(null);

// Extraemos la lógica de nuestro composable
const { initAuroraAnimation } = useAurora();

onMounted(() => {
  initAuroraAnimation(auroraRef);
});
</script>

<style>
/* ... (Los mismos estilos del paso anterior) ... */
.main-wrapper {
  position: relative;
  background: #121212; /* Fondo oscuro */
  min-height: 100vh;
  overflow: hidden;
  display: flex;
}

.aurora-strip {
  position: absolute;
  top: 0;
  right: 10%; 
  width: 80px;          /* Más ancha para que se note el color */
  height: 80vh;         /* Ocupa casi toda la altura para que el rayo sea largo */
  /* El gradiente se desvanece en las puntas para un efecto de luz real */
  background: linear-gradient(to bottom, rgba(255, 94, 0, 0), #ff5e00, #ffdd00, rgba(255, 221, 0, 0));
  filter: blur(45px);   /* Difuminado extremo */
  opacity: 0.5;         /* Un poco transparente para no cegar */
  pointer-events: none; /* Fundamental: evita que el rayo bloquee tus clics en el chat */
  z-index: 0;
}

.chat-content {
  width: 100%;
  z-index: 10; /* Para que el chat quede por encima de la aurora */
}
</style>