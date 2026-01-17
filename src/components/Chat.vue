<template>
  <div class="chat">
    <h2>Mensagens</h2>
    <button @click="logout">Logout</button>
    <div class="messages">
      <div v-for="msg in messages" :key="msg.id" class="message">
        <strong>{{ msg.sender.email }} para {{ msg.receiver.email }}:</strong> {{ msg.content }}
        <small>({{ new Date(msg.created_at).toLocaleString() }})</small>
      </div>
    </div>
    <div class="send">
      <input v-model="receiverEmail" type="email" placeholder="Email do destinatário" required />
      <input v-model="newMessage" placeholder="Mensagem" required />
      <button @click="sendMessage">Enviar</button>
    </div>
    <p v-if="error">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const messages = ref([]);
const newMessage = ref('');
const receiverEmail = ref('');
const error = ref('');
const router = useRouter();

const fetchMessages = async () => {
  try {
    const response = await axios.get('/messages', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    messages.value = response.data;
  } catch (err) {
    error.value = 'Erro ao carregar mensagens';
  }
};

const sendMessage = async () => {
  if (!newMessage.value || !receiverEmail.value) return;
  try {
    await axios.post('/messages', {
      message: {
        receiver_email: receiverEmail.value,
        content: newMessage.value,
      }
    }, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    newMessage.value = '';
    receiverEmail.value = '';
    fetchMessages(); // Refresh messages
  } catch (err) {
    error.value = 'Erro ao enviar mensagem';
  }
};

const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  router.push('/');
};

onMounted(() => {
  if (!localStorage.getItem('token')) {
    router.push('/');
  } else {
    fetchMessages();
    setInterval(fetchMessages, 5000); // Poll every 5 seconds for new messages
  }
});
</script>

<style scoped>
.chat {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}
.messages {
  height: 300px;
  overflow-y: auto;
  border: 1px solid #ccc;
  padding: 10px;
  margin-bottom: 20px;
}
.message {
  margin-bottom: 10px;
  text-align: left;
}
.send {
  display: flex;
  gap: 10px;
}
input {
  flex: 1;
  padding: 8px;
}
button {
  padding: 8px;
}
</style>