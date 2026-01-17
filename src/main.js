import { createApp } from 'vue'
import App from './App.vue'
import router from './router.js'
import axios from 'axios'
import './assets/styles.css'
import ActionCableVue from 'actioncable-vue'

axios.defaults.baseURL = 'http://localhost:3000'
axios.defaults.headers.common['Content-Type'] = 'application/json'

const app = createApp(App)
app.config.globalProperties.$axios = axios

// Register ActionCable plugin after creating the app
app.use(ActionCableVue, {
  debug: true,
  debugLevel: 'error',
  connectionUrl: 'ws://localhost:3000/cable',  // URL do WebSocket
  // send JWT token as connection params for Action Cable auth
  connectionParams: function () {
    return { token: localStorage.getItem('token') }
  },
  connectImmediately: true
})

app.use(router).mount('#app')
