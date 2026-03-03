<template>
  <div class="min-h-screen flex items-center justify-center relative overflow-hidden p-4 bg-dark-900">
    <!-- Background Effects -->
    <div class="absolute inset-0 bg-dark-900">
      <div class="absolute inset-0 opacity-10" style="background-image: linear-gradient(rgba(0, 243, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 243, 255, 0.1) 1px, transparent 1px); background-size: 60px 60px;"></div>
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] animate-pulse-slow"></div>
      <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-neon-purple/10 rounded-full blur-[100px] animate-pulse-slow" style="animation-delay: 1s"></div>
    </div>

    <div class="relative w-full max-w-md animate__animated animate__fadeIn">
      <div class="absolute inset-0 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 rounded-3xl blur-xl"></div>
      
      <div class="relative glass-strong rounded-3xl p-8 border border-white/20 shadow-2xl">
        <!-- Back Button -->
        <router-link to="/" class="absolute top-6 left-6 p-2 rounded-lg hover:bg-white/10 transition-colors text-gray-400">
          <span class="text-xl">←</span>
        </router-link>

        <div class="text-center mb-10">
          <div class="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink p-[2px] mb-6 animate-pulse-glow">
            <div class="w-full h-full rounded-2xl bg-dark-900 flex items-center justify-center">
              <span class="text-4xl text-white">🏥</span>
            </div>
          </div>
          <h1 class="font-display font-black text-3xl text-gradient">MediReport Pro</h1>
          <p class="text-gray-400 text-sm mt-3 uppercase tracking-widest font-semibold">Acceso Autorizado</p>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-6">
          <div class="space-y-2">
            <label class="block text-sm font-medium text-gray-400 ml-1">Correo Electrónico</label>
            <div class="relative">
              <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">✉️</span>
              <input 
                v-model="email" 
                type="email" 
                placeholder="admin@mariño.gob.ve" 
                class="input-glass pl-12" 
                required
              >
            </div>
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium text-gray-400 ml-1">Contraseña</label>
            <div class="relative">
              <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">🔒</span>
              <input 
                v-model="password" 
                :type="showPassword ? 'text' : 'password'" 
                placeholder="••••••••" 
                class="input-glass pl-12 pr-12" 
                required
              >
              <button 
                type="button" 
                @click="showPassword = !showPassword"
                class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                <span>{{ showPassword ? '🙈' : '👁️' }}</span>
              </button>
            </div>
          </div>

          <div v-if="error" class="p-4 rounded-xl bg-neon-pink/10 border border-neon-pink/30 text-neon-pink text-xs text-center font-medium animate__animated animate__shakeX">
            {{ error }}
          </div>

          <button 
            type="submit" 
            :disabled="loading"
            class="w-full btn-primary flex items-center justify-center gap-2 group"
          >
            <span v-if="loading" class="animate-spin text-xl">⏳</span>
            <span class="text-lg">{{ loading ? 'Autenticando...' : 'Entrar al Sistema' }}</span>
            <span v-if="!loading" class="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </form>

        <!-- Demo Credentials -->
        <div class="mt-8 pt-8 border-t border-white/10">
          <p class="text-[10px] text-gray-500 text-center mb-4 uppercase tracking-widest font-bold">Credenciales Sugeridas</p>
          <div class="grid grid-cols-1 gap-2">
            <button 
              v-for="role in demoRoles" 
              :key="role.email"
              @click="setCredentials(role.email, 'admin123')"
              class="flex items-center justify-between p-3 glass rounded-xl hover:bg-white/10 transition-all border border-white/5 hover:border-white/20 text-xs text-left"
            >
              <div class="flex items-center gap-3">
                <span class="text-lg">{{ role.icon }}</span>
                <div>
                  <p class="text-white font-bold">{{ role.name }}</p>
                  <p class="text-gray-500">{{ role.email }}</p>
                </div>
              </div>
              <span class="text-neon-blue font-mono font-bold">{{ role.label }}</span>
            </button>
          </div>
        </div>

        <p class="text-center text-gray-600 text-[10px] mt-8 uppercase tracking-widest font-bold">
          © 2024 Alcaldía de Santiago Mariño
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useMainStore } from '../stores/mainStore'

const router = useRouter()
const store = useMainStore()

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)
const error = ref('')

const demoRoles = [
  { name: 'Administrador', email: 'admin@mariño.gob.ve', icon: '⚡', label: 'ROOT' },
  { name: 'Coordinador', email: 'maria.gonzalez@hospital.com', icon: '👩‍⚕️', label: 'COORD' },
  { name: 'Personal Médico', email: 'carlos.rodriguez@cdi.com', icon: '👨‍⚕️', label: 'STAFF' }
]

const setCredentials = (e, p) => {
  email.value = e
  password.value = p
}

const handleLogin = async () => {
  error.value = ''
  loading.value = true
  
  // Simulate network delay
  await new Promise(r => setTimeout(r, 1200))

  if (store.login(email.value, password.value)) {
    store.addNotification(`${store.currentUser.name}, bienvenido al sistema.`, 'success')
    router.push('/app/dashboard')
  } else {
    error.value = 'Credenciales no válidas. Verifique su correo y contraseña.'
  }
  loading.value = false
}
</script>
