<template>
  <div class="chat-wrapper">
    <div class="messages-container" ref="chatBox">
      <div 
        v-for="(msg, index) in store.messages" 
        :key="index" 
        :class="['message-row', msg.sender]"
      >
        <div class="message-bubble">
          {{ msg.text }}
        </div>
      </div>
      
      <div v-if="store.isLoading" class="message-row ai">
        <div class="message-bubble loading-dots">Pensando...</div>
      </div>
    </div>

    <div class="input-area">
      <div class="input-box">
        <input 
          v-model="nuevaPregunta" 
          @keyup.enter="enviar" 
          placeholder="Escribe tu duda sobre el CV de Andre..." 
          :disabled="store.isLoading"
        />
        <button :disabled="store.isLoading || !nuevaPregunta.trim()" @click="enviar">
          Enviar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue';
import { useChatStore } from '../stores/chatStore';
import gsap from 'gsap';

const store = useChatStore();
const nuevaPregunta = ref('');
const chatBox = ref(null);

const enviar = () => {
  if (nuevaPregunta.value.trim()) {
    store.sendMessage(nuevaPregunta.value);
    nuevaPregunta.value = '';
  }
};

// Auto-scroll hacia abajo cuando hay un nuevo mensaje
watch(() => store.messages.length, async () => {
  await nextTick();
  if (chatBox.value) {
    chatBox.value.scrollTop = chatBox.value.scrollHeight;
    
    // Pequeña animación GSAP para el último mensaje
    const newMsg = chatBox.value.lastElementChild;
    if(newMsg) {
      gsap.from(newMsg, { y: 20, opacity: 0, duration: 0.4, ease: "power2.out" });
    }
  }
});
</script>

<style scoped>
.chat-wrapper {
  display: flex;
  flex-direction: column;
  height: 100vh;
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
  box-sizing: border-box;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.messages-container {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1rem;
  scrollbar-width: thin;
  scrollbar-color: #ff8c00 transparent;
}

.message-row {
  display: flex;
  width: 100%;
}

.message-row.user {
  justify-content: flex-end;
}

.message-row.ai {
  justify-content: flex-start;
}

.message-bubble {
  max-width: 75%;
  padding: 1rem 1.5rem;
  border-radius: 12px;
  font-size: 1rem;
  line-height: 1.5;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.user .message-bubble {
  background: #2a2a35;
  color: #e0e0e0;
  border-bottom-right-radius: 2px;
  border: 1px solid #3f3f4e;
}

.ai .message-bubble {
  background: linear-gradient(145deg, #cc7000, #b35f00); /* Tonos naranjas */
  color: #ffffff;
  border-bottom-left-radius: 2px;
}

.input-area {
  padding: 1rem 0;
  margin-top: auto;
}

.input-box {
  display: flex;
  background: #1e1e26;
  border-radius: 30px;
  padding: 0.5rem;
  border: 1px solid #3f3f4e;
  box-shadow: 0 4px 20px rgba(0,0,0,0.5);
}

input {
  flex: 1;
  background: transparent;
  border: none;
  color: #fff;
  padding: 0.8rem 1.5rem;
  font-size: 1rem;
  outline: none;
}

input::placeholder {
  color: #888;
}

button {
  background: linear-gradient(90deg, #ff8c00, #ffb300);
  color: #121212;
  border: none;
  border-radius: 25px;
  padding: 0.8rem 1.5rem;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s, opacity 0.2s;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

button:not(:disabled):hover {
  transform: scale(1.05);
}

/* Animación de los puntitos pensando */
.loading-dots {
  animation: pulse 1.5s infinite alternate;
}
@keyframes pulse {
  0% { opacity: 0.6; }
  100% { opacity: 1; }
}
</style>