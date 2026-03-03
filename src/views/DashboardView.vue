<template>
  <div class="space-y-8 animate__animated animate__fadeIn">
    <!-- Welcome Card -->
    <div class="glass-strong rounded-3xl p-8 relative overflow-hidden border border-white/5 shadow-2xl">
      <div class="absolute top-0 right-0 w-80 h-80 bg-neon-blue/10 rounded-full blur-[100px] -z-10 animate-pulse-slow"></div>
      
      <div class="relative z-10 flex flex-col md:flex-row items-center gap-8">
        <div class="flex items-center gap-6">
          <div class="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-5xl shadow-inner animate-bounce-slow">
            {{ greetingIcon }}
          </div>
          <div>
            <h2 class="text-3xl font-black text-white leading-tight">
              {{ greetingText }}, <span class="text-gradient">{{ firstName }}</span>
            </h2>
            <p class="text-gray-400 mt-1 font-medium italic">{{ randomMotto }}</p>
          </div>
        </div>
        
        <div class="ml-auto flex gap-4 w-full md:w-auto">
          <router-link to="/app/reportes/nuevo" class="flex-1 md:flex-none btn-primary flex items-center justify-center gap-2">
            <span>📝</span>
            <span>Nuevo Reporte</span>
          </router-link>
          <router-link to="/app/seguimiento" v-if="canSeedTracking" class="flex-1 md:flex-none btn-glass flex items-center justify-center gap-2">
            <span>✅</span>
            <span>Seguimiento</span>
          </router-link>
        </div>
      </div>
    </div>

    <!-- Quick Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div 
        v-for="(stat, i) in stats" 
        :key="i"
        class="card-glass group overflow-hidden relative border border-white/5 hover:border-white/10 shadow-xl"
        :style="{ animationDelay: (i * 0.1) + 's' }"
      >
        <div class="absolute -right-4 -top-4 w-20 h-20 bg-gradient-to-br from-white/5 to-transparent rounded-full -z-10 group-hover:scale-150 transition-transform"></div>
        <div class="flex items-start justify-between mb-4">
          <div :class="['w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-lg', stat.bgClass]">
            {{ stat.icon }}
          </div>
          <span v-if="stat.trend" :class="['px-2.5 py-1 rounded-full text-[10px] font-black tracking-widest flex items-center gap-1 uppercase', stat.trendClass]">
            <span>{{ stat.trend.startsWith('+') ? '↑' : '↓' }}</span>
            {{ stat.trend }}
          </span>
        </div>
        <div>
          <p class="text-4xl font-black text-white mb-1 drop-shadow-glow tracking-tighter">{{ stat.value }}</p>
          <p class="text-[10px] text-gray-500 uppercase tracking-widest font-black">{{ stat.label }}</p>
        </div>
      </div>
    </div>

    <!-- Charts & Activity Row -->
    <div class="grid lg:grid-cols-3 gap-8">
      <!-- Activity Chart -->
      <div class="lg:col-span-2 glass-strong rounded-3xl p-8 border border-white/5 shadow-2xl">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h3 class="text-xl font-black text-white tracking-tight">Actividad Epidemiológica</h3>
            <p class="text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-1">Reportes mensuales • 2024</p>
          </div>
          <div class="flex gap-2">
            <button class="px-4 py-2 text-[10px] font-bold glass rounded-xl text-gray-400 hover:text-white transition-all uppercase tracking-widest">Filtros</button>
            <button class="px-4 py-2 text-[10px] font-bold bg-neon-blue/20 text-neon-blue border border-neon-blue/30 rounded-xl hover:bg-neon-blue/30 transition-all uppercase tracking-widest shadow-lg shadow-neon-blue/10">Exportar</button>
          </div>
        </div>
        
        <div class="flex items-end gap-3 h-64 mt-12 px-2">
          <div 
            v-for="(item, i) in chartData" 
            :key="i"
            class="flex-1 flex flex-col items-center gap-3 group"
          >
            <div class="relative w-full h-full flex items-end justify-center">
              <div 
                :class="['w-full max-w-[40px] rounded-t-xl transition-all duration-1000 group-hover:brightness-125 cursor-help shadow-lg', item.color]"
                :style="{ height: `${(item.value / maxVal) * 100}%` }"
              >
                <!-- Tooltip -->
                <div class="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 glass-strong rounded-lg text-[10px] font-black whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100 z-20 pointer-events-none border border-white/10 shadow-2xl">
                  {{ item.value }} reportes
                </div>
              </div>
            </div>
            <span class="text-[10px] font-black text-gray-600 group-hover:text-neon-blue transition-colors uppercase tracking-[0.2em]">{{ item.label }}</span>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="glass-strong rounded-3xl p-8 border border-white/5 shadow-2xl min-h-[400px] flex flex-col">
        <h3 class="text-xl font-black text-white tracking-tight mb-6 flex items-center gap-3">
          <span>🔔</span>
          <span>Actividad Reciente</span>
        </h3>
        <div class="space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-2">
          <div 
            v-for="(act, i) in activities" 
            :key="i"
            class="flex items-start gap-4 p-4 glass rounded-2xl hover:bg-white/10 transition-all border border-transparent hover:border-white/5 group"
          >
            <div :class="['w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-xl shadow-lg', act.iconBg]">
              {{ act.icon }}
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-xs font-bold text-white truncate group-hover:text-neon-blue transition-colors">{{ act.title }}</p>
              <p class="text-[9px] text-gray-500 uppercase tracking-widest font-black mt-1">{{ act.time }}</p>
            </div>
          </div>
        </div>
        <button class="w-full mt-6 py-3 text-[10px] font-black text-neon-blue hover:text-white uppercase tracking-[0.3em] transition-all border-t border-white/5">
          Ver Historial Completo →
        </button>
      </div>
    </div>

    <!-- Health Impact Grid -->
    <div class="glass-strong rounded-3xl p-8 border border-white/5 shadow-2xl relative overflow-hidden">
      <div class="absolute -bottom-20 -left-20 w-80 h-80 bg-neon-purple/5 rounded-full blur-[100px] -z-10 animate-pulse-slow"></div>
      <h3 class="text-xl font-black text-white tracking-tight mb-8">Reportes por Categoría</h3>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        <div 
          v-for="(type, key) in reportTypes" 
          :key="key"
          class="glass rounded-2xl p-6 text-center border border-white/5 hover:border-neon-blue/20 transition-all cursor-pointer group hover:-translate-y-1 shadow-md hover:shadow-neon-blue/5"
        >
          <div :class="['w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 shadow-lg', type.bgClass]">
            <span class="text-3xl drop-shadow-glow">{{ type.icon }}</span>
          </div>
          <p class="text-4xl font-black text-white mb-1 tracking-tighter">{{ type.count }}</p>
          <p class="text-[9px] text-gray-500 uppercase tracking-[0.2em] font-black leading-tight">{{ type.name }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useMainStore } from '../stores/mainStore'

const store = useMainStore()
const stats = computed(() => store.getDashboardStats)
const currentUser = computed(() => store.currentUser)

const firstName = computed(() => currentUser.value?.name.split(' ')[0] || 'Usuario')
const canSeedTracking = computed(() => currentUser.value?.role === 'administrador' || currentUser.value?.role === 'coordinador')

const greetingText = computed(() => {
  const h = new Date().getHours()
  if (h < 12) return 'Buenos días'
  if (h < 18) return 'Buenas tardes'
  return 'Buenas noches'
})

const greetingIcon = computed(() => {
  const h = new Date().getHours()
  if (h < 12) return '☀️'
  if (h < 18) return '🌤️'
  return '🌙'
})

const mottos = [
  'Gente Que Resuelve.',
  'Compromiso con la salud pública.',
  'La eficiencia salva vidas.',
  'Unidos por Santiago Mariño.',
  'Innovación médica al servicio del pueblo.'
]
const randomMotto = computed(() => mottos[Math.floor(Math.random() * mottos.length)])

const chartData = computed(() => {
  const colors = [
    'bg-gradient-to-t from-neon-blue to-neon-blue/40 shadow-neon-blue/20',
    'bg-gradient-to-t from-neon-purple to-neon-purple/40 shadow-neon-purple/20',
    'bg-gradient-to-t from-neon-pink to-neon-pink/40 shadow-neon-pink/20',
    'bg-gradient-to-t from-neon-green to-neon-green/40 shadow-neon-green/20'
  ]
  return stats.value.reportsByMonth.map((m, i) => ({
    label: m.month,
    value: m.count,
    color: colors[i % colors.length]
  }))
})

const maxVal = computed(() => Math.max(...chartData.value.map(d => d.value), 1))

const activities = [
  { icon: '📋', title: 'Nuevo reporte de morbilidad detectado', time: 'Hace 5 minutos', iconBg: 'bg-neon-blue/20 shadow-neon-blue/10' },
  { icon: '👤', title: 'Dr. Rodríguez actualizó su perfil', time: 'Hace 15 minutos', iconBg: 'bg-neon-green/20 shadow-neon-green/10' },
  { icon: '🚨', title: 'Nueva alerta epidemiológica urgente', time: 'Hace 1 hora', iconBg: 'bg-neon-pink/20 shadow-neon-pink/10' },
  { icon: '📊', title: 'Consolidado semanal exportado', time: 'Hace 3 horas', iconBg: 'bg-neon-purple/20 shadow-neon-purple/10' },
  { icon: '👥', title: 'Nuevo integrante registrado', time: 'Ayer, 04:20 PM', iconBg: 'bg-neon-cyan/20 shadow-neon-cyan/10' }
]

const reportTypes = computed(() => {
  const t = stats.value.reportsByType
  return [
    { name: 'Morbilidad Gral', count: t.morbi_mortalidad, icon: '📋', bgClass: 'bg-neon-blue/20 shadow-neon-blue/10' },
    { name: 'Emergencia', count: t.notificacion_inmediata, icon: '🚨', bgClass: 'bg-neon-pink/20 shadow-neon-pink/10' },
    { name: 'Especializada', count: t.morbilidad_cdi, icon: '🏥', bgClass: 'bg-neon-green/20 shadow-neon-green/10' },
    { name: 'Mortalidad', count: t.mortalidad_cdi, icon: '📉', bgClass: 'bg-neon-purple/20 shadow-neon-purple/10' },
    { name: 'Comunal', count: t.accion_comunal, icon: '🤝', bgClass: 'bg-neon-yellow/20 shadow-neon-yellow/10' }
  ]
})
</script>

<style scoped>
@reference "tailwindcss";

.drop-shadow-glow {
  filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.4));
}

@keyframes bounce-slow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
.animate-bounce-slow {
  animation: bounce-slow 4s ease-in-out infinite;
}
</style>
