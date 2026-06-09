<template>
  <div class="upload-container">
    <input type="file" @change="onFileChange" accept=".pdf" />
    <button @click="upload" :disabled="!file || store.isLoading">
      {{ store.isLoading ? 'Procesando...' : 'Subir CV' }}
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useChatStore } from '../stores/chatStore';

const store = useChatStore();
const file = ref(null);

const onFileChange = (e) => {
  file.value = e.target.files[0];
};

const upload = async () => {
  if (file.value) {
    await store.uploadDocument(file.value);
    alert('¡PDF procesado con éxito!');
  }
};
</script>

<style scoped>
.upload-container { margin: 20px 0; border: 1px solid #ccc; padding: 10px; }
</style>