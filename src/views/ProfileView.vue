<template>
  <div class="max-w-5xl mx-auto space-y-8 animate__animated animate__fadeIn">
    <div class="grid lg:grid-cols-3 gap-8">
      <!-- Profile Sidebar -->
      <div class="space-y-6">
        <div class="glass-strong rounded-3xl p-8 border border-white/5 text-center relative overflow-hidden shadow-2xl">
          <div class="absolute -top-10 -left-10 w-40 h-40 bg-neon-purple/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
          
          <div class="relative inline-block mb-6">
            <div class="w-32 h-32 rounded-3xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink p-[2px] shadow-2xl animate-pulse-glow">
              <div class="w-full h-full rounded-2xl bg-dark-900 flex items-center justify-center text-6xl shadow-inner">
                {{ user?.avatar }}
              </div>
            </div>
            <button class="absolute -bottom-2 -right-2 w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/20 rounded-xl flex items-center justify-center transition-all shadow-lg shadow-black/40">
              📸
            </button>
          </div>
          
          <h3 class="text-2xl font-black text-white tracking-tight">{{ user?.name }}</h3>
          <p class="text-[10px] text-neon-blue font-black uppercase tracking-[0.3em] mt-2 italic">{{ user?.role }}</p>
          
          <div class="mt-8 pt-8 border-t border-white/5 space-y-4">
            <div class="flex items-center justify-between p-3 glass rounded-2xl border border-white/5">
              <span class="text-[9px] text-gray-500 uppercase font-black tracking-widest">Estado</span>
              <span class="px-2 py-0.5 rounded bg-neon-green/20 text-neon-green text-[9px] font-black uppercase tracking-widest border border-neon-green/30 shadow-lg shadow-neon-green/5">Activo</span>
            </div>
            <div class="flex items-center justify-between p-3 glass rounded-2xl border border-white/5 text-left">
              <span class="text-[9px] text-gray-500 uppercase font-black tracking-widest">Miembro desde</span>
              <span class="text-[10px] text-gray-300 font-bold uppercase">{{ formatShortDate(user?.createdAt) }}</span>
            </div>
          </div>
        </div>

        <div class="glass rounded-3xl p-6 border border-white/5 space-y-4 shadow-xl">
          <h4 class="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Atajos de Usuario</h4>
          <button class="w-full flex items-center gap-3 p-3 glass rounded-xl border border-white/5 hover:border-white/20 transition-all text-sm group">
            <span class="text-lg">📊</span>
            <span class="text-gray-300 group-hover:text-white">Mis Estadísticas</span>
          </button>
          <button @click="logout" class="w-full flex items-center gap-3 p-3 glass rounded-xl border border-neon-pink/10 hover:bg-neon-pink text-sm group text-neon-pink hover:text-white transition-all shadow-neon-pink/5">
            <span class="text-lg transition-transform group-hover:-translate-x-1">🚪</span>
            <span class="font-bold">Cerrar Sesión</span>
          </button>
        </div>
      </div>

      <!-- Information Main -->
      <div class="lg:col-span-2 space-y-8">
        <!-- Identity Section -->
        <div class="glass-strong rounded-3xl p-8 border border-white/5 shadow-2xl relative overflow-hidden">
          <h3 class="text-xl font-black text-white tracking-tight mb-8 border-b border-white/5 pb-4 flex items-center gap-3">
            <span>👤</span>
            <span>Datos de Identidad</span>
          </h3>
          <div class="grid md:grid-cols-2 gap-6">
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Nombre Completo</label>
              <input v-model="form.name" type="text" class="input-glass">
            </div>
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Especialidad Médica</label>
              <input v-model="form.specialty" type="text" class="input-glass">
            </div>
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Correo Electrónico</label>
              <input v-model="form.email" type="email" class="input-glass opacity-60" disabled>
            </div>
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Teléfono (WhatsApp)</label>
              <input v-model="form.phone" type="text" class="input-glass">
            </div>
            <div class="md:col-span-2 space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Centro de Salud Asignado</label>
              <input v-model="form.center" type="text" class="input-glass">
            </div>
          </div>
          <div class="mt-8 flex justify-end">
            <button @click="updateProfile" class="btn-primary py-3 px-10 shadow-neon-blue/30">Guardar Cambios</button>
          </div>
        </div>

        <!-- Password Change -->
        <div class="glass-strong rounded-3xl p-8 border border-white/5 shadow-2xl text-left bg-white/2">
          <h3 class="text-xl font-black text-white tracking-tight mb-8 border-b border-white/5 pb-4 flex items-center gap-3">
            <span>🔒</span>
            <span>Seguridad de Acceso</span>
          </h3>
          <div class="grid md:grid-cols-2 gap-6">
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Contraseña Actual</label>
              <input type="password" placeholder="••••••••" class="input-glass">
            </div>
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Nueva Contraseña</label>
              <input type="password" placeholder="••••••••" class="input-glass">
            </div>
          </div>
          <div class="mt-8 flex items-center justify-between">
            <p class="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Último cambio: Hace 3 meses</p>
            <button class="btn-glass py-2 px-8 text-xs text-neon-purple border-neon-purple/20 hover:bg-neon-purple/10 hover:text-white transition-all shadow-neon-purple/5">Actualizar Clave</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useMainStore } from '../stores/mainStore'

const router = useRouter()
const store = useMainStore()
const user = computed(() => store.currentUser)

const form = reactive({
  name: user.value?.name || '',
  specialty: user.value?.specialty || '',
  email: user.value?.email || '',
  phone: user.value?.phone || '',
  center: user.value?.center || ''
})

const formatShortDate = (dateStr) => {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('es-VE', { month: 'long', year: 'numeric' })
}

const updateProfile = () => {
  store.updateUser(user.value.id, { ...form })
  store.addNotification('Perfil actualizado correctamente.', 'success')
}

const logout = () => {
  store.logout()
  router.push('/login')
}
</script>
