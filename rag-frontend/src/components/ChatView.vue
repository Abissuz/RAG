<template>
  <div class="chat-wrapper">
    <!-- Área de mensajes (scroll oculto) -->
    <div class="messages" ref="messagesContainer">
      <div v-for="(msg, index) in store.messages" :key="index" :class="`message ${msg.sender}`">
        {{ msg.text }}
      </div>
      <div v-if="store.isLoading" class="message ai typing">Pensando...</div>
    </div>

    <!-- Barra de entrada (con posible adjunto) -->
    <div class="input-bar">
      <!-- Chip del archivo adjunto (antes de procesar) -->
      <div v-if="store.pendingFile" class="attached-file">
        <span class="file-name">📄 {{ store.pendingFile.name }}</span>
        <button class="remove-attachment" @click="removeAttachment" title="Quitar archivo">✕</button>
      </div>

      <div class="input-row">
        <label class="file-button" title="Adjuntar PDF">
          📄
          <input type="file" accept=".pdf" @change="onFileChange" hidden />
        </label>
        <input
          v-model="pregunta"
          @keyup.enter="enviar"
          placeholder="Escribe tu pregunta..."
          class="text-input"
        />
        <button class="send-button" @click="enviar" :disabled="store.isLoading || (!pregunta.trim() && !store.pendingFile)">
          ➤
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue';
import { useChatStore } from '../stores/chatStore';

const store = useChatStore();
const pregunta = ref('');
const messagesContainer = ref(null);

function scrollToBottom() {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
    }
  });
}

watch(() => store.messages.length, () => scrollToBottom());
watch(() => store.isLoading, (newVal, oldVal) => {
  if (oldVal && !newVal) scrollToBottom();
});

async function enviar() {
  if (!pregunta.value.trim() && !store.pendingFile) return;
  await store.sendMessage(pregunta.value);
  pregunta.value = '';
  scrollToBottom();
}

function onFileChange(e) {
  const file = e.target.files[0];
  if (file) {
    store.setPendingFile(file);
    e.target.value = '';
  }
}

function removeAttachment() {
  store.clearPendingFile();
}
</script>

<style scoped>
.chat-wrapper {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  height: 100vh;
  max-width: 600px;
  margin: 0 auto;
  padding: 20px 20px 40px;  /* más espacio abajo */
  color: #e0e0e0;
  font-family: 'Segoe UI', sans-serif;
}

.messages {
  flex: 1;
  overflow-y: auto;
  padding: 10px 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.messages::-webkit-scrollbar {
  display: none;
}

.message {
  max-width: 80%;
  padding: 10px 16px;
  border-radius: 18px;
  line-height: 1.5;
  word-wrap: break-word;
}

.message.user {
  align-self: flex-end;
  background: rgba(128, 0, 255, 0.7);  /* menos transparente */
  border: 1px solid rgba(128, 0, 255, 0.9);
}

.message.ai {
  align-self: flex-start;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.typing {
  font-style: italic;
  opacity: 0.7;
}

.input-bar {
  background: rgba(20, 20, 20, 0.8);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  border: 1px solid rgba(128, 0, 255, 0.3);
  overflow: hidden;
  margin-top: 10px;
  margin-bottom: 35px;  /* espacio extra abajo */
}

.attached-file {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px 4px;
  background: rgba(128, 0, 255, 0.15);
  border-bottom: 1px solid rgba(128, 0, 255, 0.2);
}
.file-name {
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #ddd;
}
.remove-attachment {
  background: none;
  border: none;
  color: #aaa;
  font-size: 18px;
  cursor: pointer;
}
.remove-attachment:hover {
  color: #ff5555;
}

.input-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
}

.text-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: white;
  font-size: 16px;
  padding: 8px 0;
}
.text-input::placeholder {
  color: #888;
}

.file-button {
  cursor: pointer;
  font-size: 20px;
  padding: 6px;
  border-radius: 50%;
  transition: background 0.2s;
}
.file-button:hover {
  background: rgba(128, 0, 255, 0.3);
}

.send-button {
  background: rgba(128, 0, 255, 0.6);
  border: none;
  color: white;
  font-size: 20px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  transition: background 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}
.send-button:hover {
  background: rgba(128, 0, 255, 0.9);
}
.send-button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>