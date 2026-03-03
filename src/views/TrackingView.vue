<template>
  <div class="space-y-8 animate__animated animate__fadeIn">
    <!-- Summary Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div 
        v-for="stat in trackingStats" 
        :key="stat.label"
        class="glass-strong rounded-3xl p-6 border border-white/5 flex items-center justify-between group hover:border-white/10 transition-all shadow-xl"
      >
        <div class="space-y-1">
          <p class="text-[9px] text-gray-500 uppercase tracking-widest font-black italic">{{ stat.label }}</p>
          <p class="text-4xl font-black text-white tracking-tighter">{{ stat.value }}</p>
        </div>
        <div :class="['w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg', stat.bg]">
          {{ stat.icon }}
        </div>
      </div>
    </div>

    <!-- Tracking Table -->
    <div class="glass-strong rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
      <div class="p-6 border-b border-white/5 bg-white/2 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 class="text-xl font-black text-white tracking-tight">Cumplimiento Diario</h3>
          <p class="text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-1">Vigilancia de reportes ASIC • Hoy</p>
        </div>
        <div class="flex items-center gap-3">
          <button class="px-4 py-2 glass rounded-xl text-[10px] font-black uppercase text-gray-400 hover:text-white transition-all">Exportar Log</button>
          <button @click="notifyAll" class="btn-primary py-2 px-6 text-[10px] font-black uppercase shadow-neon-blue/20 animate-pulse-glow">Recordatorio Masivo</button>
        </div>
      </div>
      
      <div class="overflow-x-auto custom-scrollbar">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-white/1">
              <th class="p-6 text-[9px] font-black uppercase tracking-[0.2em] text-gray-500">Personal Médico</th>
              <th class="p-6 text-[9px] font-black uppercase tracking-[0.2em] text-gray-500">Centro / ASIC</th>
              <th class="p-6 text-[9px] font-black uppercase tracking-[0.2em] text-gray-500">Estado Hoy</th>
              <th class="p-6 text-[9px] font-black uppercase tracking-[0.2em] text-gray-500">Reportes Mes</th>
              <th class="p-6 text-[9px] font-black uppercase tracking-[0.2em] text-gray-500">Última Actividad</th>
              <th class="p-6 text-[9px] font-black uppercase tracking-[0.2em] text-gray-500">Acción</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            <tr v-for="track in trackingData" :key="track.userId" class="hover:bg-white/2 transition-all group">
              <td class="p-6">
                <div class="flex items-center gap-4">
                  <div class="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xl shadow-inner">👤</div>
                  <div>
                    <p class="text-xs font-bold text-white group-hover:text-neon-blue transition-colors">{{ track.name }}</p>
                    <p class="text-[9px] text-gray-600 uppercase tracking-widest font-black">{{ track.role }}</p>
                  </div>
                </div>
              </td>
              <td class="p-6">
                <p class="text-xs text-gray-400 font-medium italic">ASIC Santiago Mariño</p>
              </td>
              <td class="p-6">
                <span :class="['px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg', track.hasReportedToday ? 'bg-neon-green/10 text-neon-green border border-neon-green/20' : 'bg-neon-pink/10 text-neon-pink border border-neon-pink/20 animate-pulse']">
                  {{ track.hasReportedToday ? '✓ Reportado' : '⚡ Pendiente' }}
                </span>
              </td>
              <td class="p-6">
                <div class="flex items-center gap-3">
                  <div class="flex-1 h-1.5 w-16 bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <div class="h-full bg-gradient-to-r from-neon-blue to-neon-purple rounded-full shadow-lg" :style="{ width: (track.totalReportsThisMonth / 30 * 100) + '%' }"></div>
                  </div>
                  <span class="text-xs font-black text-white">{{ track.totalReportsThisMonth }}</span>
                </div>
              </td>
              <td class="p-6">
                <p class="text-[10px] text-gray-500 font-medium">{{ track.lastReportDate ? formatDate(track.lastReportDate) : 'Nunca' }}</p>
              </td>
              <td class="p-6 text-right">
                <button 
                  v-if="!track.hasReportedToday"
                  @click="remind(track)"
                  class="btn-glass py-2 px-4 text-[9px] text-neon-blue border-neon-blue/20 hover:bg-neon-blue/10 hover:border-neon-blue/50 group/btn"
                >
                  <span class="group-hover/btn:scale-110 transition-transform inline-block">💬 WhatsApp</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useMainStore } from '../stores/mainStore'

const store = useMainStore()
const trackingData = computed(() => store.getDoctorReportStatuses)

const trackingStats = computed(() => {
  const total = trackingData.value.length
  const reported = trackingData.value.filter(t => t.hasReportedToday).length
  return [
    { label: 'Efectividad ASIC', value: `${Math.round((reported / total) * 100)}%`, icon: '📈', bg: 'bg-neon-blue/20 shadow-neon-blue/10' },
    { label: 'Reportes Hoy', value: reported, icon: '✓', bg: 'bg-neon-green/20 shadow-neon-green/10' },
    { label: 'Alertas Pendientes', value: total - reported, icon: '⏳', bg: 'bg-neon-pink/20 shadow-neon-pink/10' }
  ]
})

const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleString('es-VE', { 
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' 
  })
}

const remind = (track) => {
  const msg = `Hola ${track.name}, le recordamos que aún no se ha recibido el reporte correspondiente al día de hoy para ASIC Santiago Mariño. Quedamos a la espera, saludos.`
  store.contactViaWhatsApp(track.phone, msg)
}

const notifyAll = () => {
  const pending = trackingData.value.filter(t => !t.hasReportedToday).length
  if (confirm(`Se enviará una notificación interna a los ${pending} usuarios con reportes pendientes. ¿Desea continuar?`)) {
    store.addNotification('Notificaciones de recordatorio enviadas exitosamente.', 'success')
  }
}
</script>
