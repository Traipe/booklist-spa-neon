import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router' // Importa tu configuración de /src/router/index.js

// Creamos una UNICA instancia de la aplicación
const app = createApp(App)

// Le decimos a la app que USE el router ANTES de montarla
app.use(router)

// Finalmente, la montamos en el div con id "app" de tu index.html
app.mount('#app')