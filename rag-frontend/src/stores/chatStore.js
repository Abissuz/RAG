import { defineStore } from 'pinia';
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000',
});

export const useChatStore = defineStore('chat', {
  state: () => ({
    messages: [], // Array de objetos { sender: 'user'|'ai', text: '' }
    isLoading: false,
    error: null,
  }),

  actions: {
    async sendMessage(pregunta) {
      this.isLoading = true;
      this.error = null;
      
      // Agregamos el mensaje del usuario inmediatamente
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

    async uploadDocument(file) {
      this.isLoading = true;
      const formData = new FormData();
      formData.append('file', file);

      try {
        await api.post('/upload/', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        // Aquí podrías agregar un mensaje de éxito al chat
      } catch (err) {
        this.error = "Error al subir el archivo.";
      } finally {
        this.isLoading = false;
      }
    }
  }
});