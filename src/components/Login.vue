<template>
  <div class="app-center">
    <div class="auth-card">
      <div class="auth-panel">
        <h1 class="auth-title">Entre na sua conta</h1>
        <p class="auth-sub">Insira seu email e senha para entrar</p>

        <form @submit.prevent="login">
          <input class="input" v-model="email" type="email" placeholder="Email" required />
          <input class="input" v-model="password" type="password" placeholder="Senha" required style="margin-top:12px;" />

          

          <button class="btn" type="submit" style="margin-top:14px">Entrar</button>
        </form>

        <div class="form-footer" style="margin-top:18px">
          <p class="small-link">Ou registre-se</p>
          <div style="margin-top:10px;">
            <button class="btn ghost" @click="goToRegister">Registrar</button>
          </div>
        </div>

        <p v-if="error" style="color:#ff8b8b;margin-top:12px">{{ error }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

axios.defaults.baseURL = 'http://localhost:3000'
axios.defaults.headers.common['Content-Type'] = 'application/json'

export default {
  name: 'Login',
  data() {
    return {
      email: '',
      password: '',
      error: ''
    }
  },
  methods: {
    async login() {
      try {
        const response = await axios.post('/login', {
          email: this.email,
          password: this.password
        })
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.user))
        // also store userId separately for convenience
        try { localStorage.setItem('userId', String(response.data.user.id)) } catch(e){}
        this.$router.push('/chat')
      } catch (err) {
        this.error = 'Email ou senha inválidos'
        console.error(err)
      }
    },
    goToRegister() {
      this.$router.push('/register')
    }
  }
}
</script>
