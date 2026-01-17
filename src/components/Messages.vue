<template>
  <div class="chat-root">
    <header class="chat-header">
      <div>
        <strong>{{ currentUser?.email || 'Usuário' }}</strong>
        <div class="small-link">Online</div>
        <p class="small-link" style="margin-top:6px">Seu ID: {{ currentUser?.id }}</p>
      </div>
      <div>
        <button class="btn ghost" @click="logout">Sair</button>
      </div>
    </header>

    <div class="chat-body" ref="list">
      <div v-for="msg in messages" :key="msg.id" :class="['bubble', msg.is_sent ? 'sent' : 'received']">
        <div class="bubble-sender"><strong>User {{ msg.sender?.id || (msg.is_sent ? 'You' : 'Unknown') }}</strong>
          <span class="small-link" style="margin-left:8px">{{ msg.sender?.email || '' }}</span>
        </div>
        <div class="bubble-content">{{ msg.content }}</div>
        <div class="bubble-meta">{{ formatDate(msg.created_at) }}</div>
      </div>
    </div>

    <footer class="chat-input">
      <input class="input" v-model="receiverEmail" placeholder="Email do destinatário (ex: friend@example.com)" />
      <div style="display:flex;gap:8px;margin-top:8px">
        <input class="input" v-model="content" placeholder="Escreva uma mensagem..." @keyup.enter="sendMessage" />
        <button class="btn" @click="sendMessage">Enviar</button>
      </div>
      <p v-if="error" style="color:#ff8b8b;margin-top:8px">{{ error }}</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'Messages',
  data() {
    return {
      messages: [],
      receiverEmail: '',
      content: '',
      // receiverEmail/content moved to composer
      error: '',
      pollId: null,
      currentUser: null,
      subscriptionRef: null
    }
  },
  mounted() {
    this.currentUser = JSON.parse(localStorage.getItem('user') || 'null')
    this.loadMessages()
    // keep polling as fallback
    this.pollId = setInterval(this.loadMessages, 2500)

    // subscribe to Action Cable channel for real-time updates (if plugin available)
    if (this.$cable && this.$cable.subscribe) {
      try {
        const subUserId = this.currentUser?.id || JSON.parse(localStorage.getItem('user') || '{}').id || localStorage.getItem('userId')
        if (!subUserId) {
          console.warn('No user id found for ActionCable subscription')
        } else {
          const ref = { channel: 'MessageChannel', user_id: subUserId, token: localStorage.getItem('token') }
          this.subscriptionRef = ref
          this.$cable.subscribe(ref)
        }
      } catch (e) {
        console.warn('ActionCable subscribe failed', e)
      }
    } else {
      console.warn('ActionCable not available (this.$cable is undefined)')
    }
  },
  
  // actioncable-vue channels handlers
  channels: {
    MessageChannel: {
      received(data) {
        try {
          // normalize incoming message and push to messages
          const senderObj = data.sender || { id: data.sender_id, email: data.sender_email }
          const msg = {
            id: data.id || Date.now(),
            content: data.content,
            created_at: data.created_at || new Date().toISOString(),
            is_sent: senderObj && senderObj.id === (this.currentUser && this.currentUser.id),
            sender: senderObj
          }
          this.messages.push(msg)
          this.$nextTick(() => this.scrollToBottom())
        } catch (e) {
          console.error('Error handling incoming message', e)
        }
      }
    }
  },
  beforeUnmount() {
    if (this.pollId) clearInterval(this.pollId)
    // unsubscribe from Action Cable channel when leaving
    try {
      if (this.subscriptionRef && this.$cable && this.$cable.unsubscribe) {
        this.$cable.unsubscribe(this.subscriptionRef)
      }
    } catch (e) {
      console.warn('ActionCable unsubscribe failed', e)
    }
  },
  methods: {
    formatDate(ts) {
      try { return new Date(ts).toLocaleTimeString() } catch (e) { return '' }
    },
    async loadMessages() {
      try {
        const userId = this.currentUser?.id || JSON.parse(localStorage.getItem('user') || '{}').id || localStorage.getItem('userId')
        if (!userId) {
          this.error = 'Usuário não autenticado para carregar mensagens'
          return
        }
        const response = await this.$axios.get(`/messages/${userId}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        })
        const data = response.data || []
        this.messages = data.map(m => ({
          id: m.id,
          content: m.content,
          created_at: m.created_at,
          sender: m.sender || { id: m.sender_id, email: m.sender_email },
          is_sent: (m.sender && m.sender.id === (this.currentUser && this.currentUser.id)) || (m.sender_id && m.sender_id === (this.currentUser && this.currentUser.id))
        }))
        this.$nextTick(() => this.scrollToBottom())
      } catch (err) {
        console.error(err)
        this.error = 'Erro ao carregar mensagens'
      }
    },
    scrollToBottom() {
      const el = this.$refs.list
      if (el) {
        el.scrollTop = el.scrollHeight
      }
    },
    async sendMessage() {
      if (!this.receiverEmail || !this.content) { this.error = 'Destinatário e mensagem são obrigatórios'; return }
      try {
        await this.$axios.post('/messages', {
          message: {
            receiver_email: this.receiverEmail,
            content: this.content
          }
        }, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
        this.content = ''
        this.error = ''
        await this.loadMessages()
      } catch (err) {
        this.error = 'Erro ao enviar mensagem'
      }
    },
    logout() {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      this.$router.push('/')
    }
  }
}
</script>

<style scoped>
.chat-root{display:flex;flex-direction:column;height:640px;width:100%;max-width:980px;border-radius:12px;overflow:hidden;background:linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.04));box-shadow:0 20px 40px rgba(2,2,8,0.6)}
.chat-header{display:flex;align-items:center;justify-content:space-between;padding:18px 22px;border-bottom:1px solid rgba(255,255,255,0.03)}
.chat-body{flex:1;overflow:auto;padding:18px;display:flex;flex-direction:column;gap:12px;background:linear-gradient(180deg, rgba(0,0,0,0.02), rgba(0,0,0,0.03))}
.bubble{max-width:72%;padding:10px 14px;border-radius:14px;position:relative}
.bubble.sent{align-self:flex-end;background:linear-gradient(180deg,var(--accent),var(--accent-dark));color:#fff;border-bottom-right-radius:4px}
.bubble.received{align-self:flex-start;background:rgba(255,255,255,0.04);color:#e7e1ea;border-bottom-left-radius:4px}
.bubble-meta{font-size:11px;color:rgba(255,255,255,0.5);margin-top:6px}
.bubble-sender{font-size:12px;color:rgba(255,255,255,0.75);margin-bottom:6px}
.chat-input{padding:14px;border-top:1px solid rgba(255,255,255,0.03);background:transparent}
@media (max-width:880px){.chat-root{height:100%;width:100%;border-radius:6px}}
</style>
