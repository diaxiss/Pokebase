import { createApp } from 'vue'
import GoogleSignInPlugin  from 'vue3-google-signin'
import { createPinia } from 'pinia'

import { router } from './router.ts'
import App from './App.vue'
import './style.css'

const pinia = createPinia()
const app = createApp(App)

app.use(router)

app.use(GoogleSignInPlugin, {
  clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID,
});

app.use(pinia)

app.mount('#app')