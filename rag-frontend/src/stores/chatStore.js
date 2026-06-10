import { defineStore } from 'pinia';
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000',
});

export const useChatStore = defineStore('chat', {
  state: () => ({
    messages: [],
    isLoading: false,
    error: null,
    pendingFile: null,          // archivo adjunto pero no subido aún
    uploadedFileName: null,     // archivo ya procesado en el backend
  }),

  actions: {
    async sendMessage(pregunta) {
      this.isLoading = true;
      this.error = null;

      // Si hay un archivo adjunto, lo subimos primero
      if (this.pendingFile) {
        try {
          const formData = new FormData();
          formData.append('file', this.pendingFile);
          await api.post('/upload/', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
          });
          this.uploadedFileName = this.pendingFile.name;
          this.pendingFile = null; // ya se procesó
        } catch (err) {
          this.error = 'Error al subir el archivo.';
          console.error(err);
          this.isLoading = false;
          return;
        }
      }

      // Enviamos la pregunta
      this.messages.push({ sender: 'user', text: pregunta });
      try {
        const response = await api.post('/chat/', { pregunta });
        this.messages.push({ sender: 'ai', text: response.data.respuesta });
      } catch (err) {
        this.error = "No pude obtener una respuesta del servidor.";
        console.error(err);
      } finally {
        this.isLoading = false;
      }
    },

    setPendingFile(file) {
      this.pendingFile = file;
    },

    clearPendingFile() {
      this.pendingFile = null;
    },

    clearUploadedFile() {
      this.uploadedFileName = null;
    },
  },
});