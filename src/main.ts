import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import naive from 'naive-ui'
import { createNotivue } from 'notivue'
import 'notivue/notification.css' // Only needed if using built-in notifications
import 'notivue/animations.css' // Only needed if using built-in animations
// import {
//   create,
//   NMessageProvider,
//   NDialogProvider,
//   NConfigProvider,
//   NLoadingBarProvider,
// } from 'naive-ui'

import App from './App.vue'
import router from './router'

// const naive = create({
//   components: [NMessageProvider, NDialogProvider, NConfigProvider, NLoadingBarProvider],
// })

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

const notivue = createNotivue({
  position: 'top-center',
  limit: 4,
  enqueue: true,
  avoidDuplicates: true,
  notifications: {
    global: {
      duration: 5000,
    },
  },
})

const app = createApp(App)

app.use(notivue)
app.use(pinia)
app.use(router)
app.use(naive)

app.mount('#app')
