import { createApp } from 'vue'
import '@/style/style.scss'
import App from '@/components/App.vue'
import PrimeVue from 'primevue/config'
import Button from 'primevue/button'
import MyPreset from '@/style/primevue/theme.js'

const app = createApp(App)
app.use(PrimeVue, { theme: { preset: MyPreset } })
app.component('Button', Button)
app.mount('#app')
