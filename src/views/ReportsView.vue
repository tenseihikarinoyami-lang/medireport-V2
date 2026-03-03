<template>
  <div class="space-y-8 animate__animated animate__fadeIn">
    <!-- Header/Filter Bar -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div class="flex items-center gap-4">
        <div class="glass rounded-xl px-4 py-2.5 flex items-center gap-3 border border-white/5 focus-within:border-neon-blue/30 transition-all">
          <span class="text-gray-500">🔍</span>
          <input 
            v-model="search" 
            type="text" 
            placeholder="Filtrar por título, centro o autor..." 
            class="bg-transparent border-none outline-none text-xs w-48 md:w-64 text-white placeholder:text-gray-600"
          >
        </div>
        
        <select v-model="filterType" class="glass rounded-xl px-4 py-2.5 text-[10px] font-black uppercase tracking-widest outline-none border border-white/5 focus:border-neon-blue/30 transition-all cursor-pointer">
          <option value="">Todas las Categorías</option>
          <option value="morbi_mortalidad">Morbi-Mortalidad</option>
          <option value="notificacion_inmediata">Notificación Inm.</option>
          <option value="morbilidad_cdi">CDI Morbilidad</option>
          <option value="mortalidad_cdi">CDI Mortalidad</option>
          <option value="accion_comunal">Acción Comunal</option>
        </select>
      </div>

      <router-link to="/app/reportes/nuevo" class="btn-primary flex items-center gap-2 text-xs py-2.5 px-6">
        <span class="text-lg">+</span>
        <span>Crear Reporte</span>
      </router-link>
    </div>

    <!-- Reports Table -->
    <div class="glass-strong rounded-3xl border border-white/5 overflow-hidden shadow-2xl relative">
      <div class="overflow-x-auto custom-scrollbar">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-white/5 bg-white/2">
              <th class="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Categoría</th>
              <th class="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Título del Documento</th>
              <th class="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Centro de Salud</th>
              <th class="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Responsable</th>
              <th class="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Fecha</th>
              <th class="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Estado</th>
              <th class="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Acciones</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            <tr 
              v-for="rep in filteredReports" 
              :key="rep.id"
              class="hover:bg-white/2 transition-colors group"
            >
              <td class="p-6">
                <span :class="['inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm', getTypeClasses(rep.type)]">
                  <span>{{ getTypeIcon(rep.type) }}</span>
                  <span>{{ getTypeName(rep.type) }}</span>
                </span>
              </td>
              <td class="p-6">
                <p class="text-xs font-bold text-white group-hover:text-neon-blue transition-colors">{{ rep.title }}</p>
                <p class="text-[9px] text-gray-600 mt-0.5 uppercase tracking-widest font-bold">ID: {{ rep.id }}</p>
              </td>
              <td class="p-6 text-xs text-gray-400 font-medium">{{ rep.center }}</td>
              <td class="p-6 text-xs text-gray-400 font-medium">{{ rep.createdByName }}</td>
              <td class="p-6 text-xs text-gray-500 font-medium">{{ formatDate(rep.createdAt) }}</td>
              <td class="p-6">
                <span :class="['px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest', getStatusClasses(rep.status)]">
                  {{ rep.status }}
                </span>
              </td>
              <td class="p-6">
                <div class="flex items-center gap-2 opacity-60 group-hover:opacity-100 transition-all">
                  <button @click="view(rep)" class="p-2 glass rounded-lg hover:bg-neon-blue/20 hover:text-neon-blue transition-all" title="Ver Detalle">👁️</button>
                  <button @click="edit(rep)" class="p-2 glass rounded-lg hover:bg-neon-green/20 hover:text-neon-green transition-all" title="Editar">✏️</button>
                  <button @click="exportRep(rep)" class="p-2 glass rounded-lg hover:bg-neon-purple/20 hover:text-neon-purple transition-all" title="Exportar PDF">📥</button>
                  <button v-if="canDelete(rep)" @click="remove(rep)" class="p-2 glass rounded-lg hover:bg-neon-pink/20 hover:text-neon-pink transition-all" title="Eliminar">🗑️</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <div v-if="filteredReports.length === 0" class="p-20 text-center animate__animated animate__fadeIn">
        <div class="w-24 h-24 mx-auto rounded-3xl bg-white/5 flex items-center justify-center text-5xl mb-6 shadow-inner">
          📋
        </div>
        <h3 class="text-xl font-black text-white tracking-tight mb-2">Sin registros encontrados</h3>
        <p class="text-gray-500 text-sm italic mb-8 uppercase tracking-widest font-bold">No hay reportes que coincidan con los criterios</p>
        <router-link to="/app/reportes/nuevo" class="btn-primary">Registrar Primer Reporte</router-link>
      </div>
    </div>

    <!-- Pagination Footer -->
    <div v-if="filteredReports.length > 0" class="flex flex-col md:flex-row items-center justify-between gap-4 px-2">
      <p class="text-[10px] text-gray-600 uppercase tracking-widest font-black">
        Mostrando <span class="text-neon-blue">{{ filteredReports.length }}</span> de <span class="text-white">{{ reports.length }}</span> registros
      </p>
      <div class="flex items-center gap-2">
        <button class="px-4 py-2 text-[10px] font-black glass rounded-xl text-gray-600 hover:text-white transition-all uppercase tracking-widest cursor-not-allowed">Anterior</button>
        <button class="w-10 h-10 flex items-center justify-center text-[10px] font-black bg-neon-blue/20 text-neon-blue border border-neon-blue/30 rounded-xl shadow-lg shadow-neon-blue/10">1</button>
        <button class="px-4 py-2 text-[10px] font-black glass rounded-xl text-gray-400 hover:text-white transition-all uppercase tracking-widest hover:border-white/20">Siguiente</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useMainStore } from '../stores/mainStore'

const store = useMainStore()
const reports = computed(() => store.reports)
const currentUser = computed(() => store.currentUser)

const search = ref('')
const filterType = ref('')

const filteredReports = computed(() => {
  let list = reports.value
  
  if (search.value) {
    const s = search.value.toLowerCase()
    list = list.filter(r => 
      r.title.toLowerCase().includes(s) || 
      r.center.toLowerCase().includes(s) || 
      r.createdByName.toLowerCase().includes(s)
    )
  }
  
  if (filterType.value) {
    list = list.filter(r => r.type === filterType.value)
  }
  
  return [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
})

const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('es-VE', { 
    day: '2-digit', 
    month: 'short', 
    year: 'numeric' 
  })
}

const getTypeName = (type) => ({
  morbi_mortalidad: 'Morbi-Mortalidad',
  notificacion_inmediata: 'Notificación',
  morbilidad_cdi: 'CDI Morbilidad',
  mortalidad_cdi: 'CDI Mortalidad',
  accion_comunal: 'Acción Comunal'
})[type] || type

const getTypeIcon = (type) => ({
  morbi_mortalidad: '📋',
  notificacion_inmediata: '🚨',
  morbilidad_cdi: '🏥',
  mortalidad_cdi: '📉',
  accion_comunal: '🤝'
})[type] || '📄'

const getTypeClasses = (type) => ({
  morbi_mortalidad: 'bg-neon-blue/10 text-neon-blue border border-neon-blue/20 shadow-neon-blue/5',
  notificacion_inmediata: 'bg-neon-pink/10 text-neon-pink border border-neon-pink/20 shadow-neon-pink/5',
  morbilidad_cdi: 'bg-neon-green/10 text-neon-green border border-neon-green/20 shadow-neon-green/5',
  mortalidad_cdi: 'bg-neon-purple/10 text-neon-purple border border-neon-purple/20 shadow-neon-purple/5',
  accion_comunal: 'bg-neon-yellow/10 text-neon-yellow border border-neon-yellow/20 shadow-neon-yellow/5'
})[type] || 'bg-gray-500/10 text-gray-400 border border-gray-500/20'

const getStatusClasses = (status) => ({
  pendiente: 'bg-neon-yellow/10 text-neon-yellow border border-neon-yellow/20 shadow-neon-yellow/5',
  completado: 'bg-neon-green/10 text-neon-green border border-neon-green/20 shadow-neon-green/5',
  revisado: 'bg-neon-blue/10 text-neon-blue border border-neon-blue/20 shadow-neon-blue/5'
})[status] || 'bg-gray-500/10 text-gray-400 border border-gray-500/20'

const canDelete = (rep) => {
  return currentUser.value?.role === 'administrador' || rep.createdByUserId === currentUser.value?.id
}

const view = (rep) => store.addNotification(`Visualizando detalle: ${rep.title}`, 'info')
const edit = (rep) => store.addNotification(`Modo edición para: ${rep.title}`, 'info')
const exportRep = (rep) => store.addNotification(`Generando exportación del reporte ID: ${rep.id}`, 'success')
const remove = (rep) => {
  if (confirm(`¿Está seguro de eliminar permanentemente este reporte?\n"${rep.title}"`)) {
    store.deleteReport(rep.id)
  }
}
</script>
