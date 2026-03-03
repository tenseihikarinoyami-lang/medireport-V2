<template>
  <div class="space-y-8 animate__animated animate__fadeIn">
    <!-- Action Bar (Admin Only) -->
    <div v-if="isAdmin" class="glass-strong rounded-3xl p-6 border border-white/5 shadow-2xl">
      <h3 class="text-xl font-black text-white tracking-tight mb-6">📢 Emitir Nueva Alerta</h3>
      <div class="grid md:grid-cols-4 gap-6 items-end">
        <div class="md:col-span-2 space-y-2">
          <label class="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Mensaje de la Alerta</label>
          <input v-model="newAlert.message" type="text" placeholder="Ej: Nueva resolución MPPS-2024..." class="input-glass">
        </div>
        <div class="space-y-2">
          <label class="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Prioridad</label>
          <select v-model="newAlert.type" class="input-glass appearance-none cursor-pointer">
            <option value="info">Informativa</option>
            <option value="warning">Importante</option>
            <option value="urgent">Urgente</option>
          </select>
        </div>
        <button @click="sendAlert" class="btn-primary py-3 px-8 shadow-neon-blue/30">Emitir Alerta</button>
      </div>
    </div>

    <!-- Alerts List -->
    <div class="grid gap-6">
      <div 
        v-for="alert in alerts" 
        :key="alert.id"
        :class="[
          'glass rounded-3xl p-6 border transition-all duration-300 relative group overflow-hidden',
          alert.isRead ? 'border-white/5 opacity-60' : getBorderClass(alert.type)
        ]"
      >
        <!-- Background Glow -->
        <div :class="['absolute top-0 right-0 w-32 h-32 blur-3xl rounded-full -z-10 opacity-10 transition-opacity group-hover:opacity-20', getBgGlow(alert.type)]"></div>
        
        <div class="flex flex-col md:flex-row md:items-center gap-6">
          <div :class="['w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg', getIconBg(alert.type)]">
            {{ getIcon(alert.type) }}
          </div>
          
          <div class="flex-1 space-y-1">
            <div class="flex items-center gap-3">
              <h4 :class="['text-lg font-black tracking-tight', alert.isRead ? 'text-gray-400' : 'text-white']">
                {{ alert.title || 'Comunicado Oficial' }}
              </h4>
              <span v-if="!alert.isRead" class="px-2 py-0.5 rounded bg-neon-pink text-[8px] font-black uppercase text-white animate-pulse">Nuevo</span>
            </div>
            <p :class="['text-sm leading-relaxed', alert.isRead ? 'text-gray-500' : 'text-gray-300']">{{ alert.message }}</p>
            <div class="flex items-center gap-4 pt-2">
              <p class="text-[9px] text-gray-500 uppercase tracking-widest font-black">Enviado: {{ formatDate(alert.createdAt) }}</p>
              <div class="h-1 w-1 rounded-full bg-gray-700"></div>
              <p class="text-[9px] text-gray-500 uppercase tracking-widest font-black">Para: {{ alert.targetRoles?.join(', ') || 'Todo el personal' }}</p>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <button 
              v-if="!alert.isRead" 
              @click="markRead(alert.id)"
              class="px-4 py-2 glass rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-neon-blue/20 hover:text-neon-blue transition-all"
            >
              Marcar Leída
            </button>
            <button 
              v-if="isAdmin" 
              class="p-2 glass rounded-xl text-gray-500 hover:text-neon-pink transition-all"
              title="Eliminar comunicado"
            >
              🗑️
            </button>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="alerts.length === 0" class="p-20 text-center glass rounded-3xl border border-dashed border-white/10">
        <p class="text-gray-500 font-bold uppercase tracking-widest text-sm">Sin comunicados pendientes</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useMainStore } from '../stores/mainStore'

const store = useMainStore()
const alerts = computed(() => store.alerts)
const currentUser = computed(() => store.currentUser)
const isAdmin = computed(() => currentUser.value?.role === 'administrador')

const newAlert = ref({ message: '', type: 'info' })

const sendAlert = () => {
  if (!newAlert.value.message) return
  store.addAlert({
    message: newAlert.value.message,
    type: newAlert.value.type,
    title: 'Nueva Alerta de Gestión',
    targetRoles: ['doctor', 'enfermero', 'coordinador'],
    createdBy: currentUser.value.id
  })
  newAlert.value.message = ''
  store.addNotification('Comunicado emitido correctamente.', 'success')
}

const markRead = (id) => store.markAlertAsRead(id)

const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleString('es-VE', { 
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' 
  })
}

const getIcon = (type) => ({ urgent: '🚨', warning: '⚠️', info: 'ℹ️' })[type] || '🔔'
const getIconBg = (type) => ({ urgent: 'bg-neon-pink/20 text-neon-pink shadow-neon-pink/10', warning: 'bg-neon-yellow/20 text-neon-yellow shadow-neon-yellow/10', info: 'bg-neon-blue/20 text-neon-blue shadow-neon-blue/10' })[type]
const getBorderClass = (type) => ({ urgent: 'border-neon-pink/30', warning: 'border-neon-yellow/30', info: 'border-neon-blue/30' })[type]
const getBgGlow = (type) => ({ urgent: 'bg-neon-pink', warning: 'bg-neon-yellow', info: 'bg-neon-blue' })[type]
</script>
