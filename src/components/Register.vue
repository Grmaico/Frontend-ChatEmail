<template>
  <div class="app-center">
    <div class="auth-card">
      <div class="auth-panel">
        <h1 class="auth-title">Criar uma conta</h1>
        <p class="auth-sub">Já tem uma conta? <router-link to="/" class="small-link">Faça login</router-link></p>

        <div class="form">
          <input class="input" v-model="email" type="email" placeholder="Email" />
          <input class="input" v-model="password" type="password" placeholder="Senha" style="margin-top:12px;" />
          <input class="input" v-model="passwordConfirmation" type="password" placeholder="Confirmar Senha" style="margin-top:12px;" />

          <button class="btn" @click="register" style="margin-top:16px">Registrar</button>

          <p v-if="error" style="color:#ff8b8b;margin-top:12px">{{ error }}</p>
          <p v-if="success" style="color:#b4f7c1;margin-top:12px">{{ success }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

export default {
  name: 'Register',
  setup() {
    const email = ref('')
    const password = ref('')
    const passwordConfirmation = ref('')
    const error = ref('')
    const success = ref('')
    const router = useRouter()

    const register = async () => {
      if (password.value !== passwordConfirmation.value) {
        error.value = 'Senhas não coincidem'
        return
      }
      try {
        const response = await axios.post('/register', {
          user: {
            email: email.value,
            password: password.value,
            password_confirmation: passwordConfirmation.value
          }
        })
        success.value = response.data.message || 'Registrado com sucesso'
        setTimeout(() => router.push('/'), 1400)
      } catch (err) {
        error.value = err.response?.data?.errors?.join(', ') || 'Erro ao registrar'
      }
    }

    return { email, password, passwordConfirmation, error, success, register }
  }
}
</script>