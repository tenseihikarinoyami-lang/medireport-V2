<template>
  <div class="space-y-8 animate__animated animate__fadeIn">
    <!-- Stats Row -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div v-for="stat in userStats" :key="stat.label" class="glass-strong rounded-3xl p-6 border border-white/5 flex items-center gap-6 group hover:border-white/10 transition-all">
        <div :class="['w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform', stat.bg]">
          {{ stat.icon }}
        </div>
        <div>
          <p class="text-4xl font-black text-white tracking-tighter">{{ stat.value }}</p>
          <p class="text-[10px] text-gray-500 uppercase tracking-widest font-black italic">{{ stat.label }}</p>
        </div>
      </div>
    </div>

    <!-- Controls & Actions -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div class="flex items-center gap-4">
        <div class="glass rounded-xl px-4 py-3 flex items-center gap-3 border border-white/5 shadow-inner w-full md:w-80">
          <span class="text-gray-500">🔍</span>
          <input v-model="search" type="text" placeholder="Buscar personal médico..." class="bg-transparent border-none outline-none text-xs w-full text-white placeholder:text-gray-600">
        </div>
        <select v-model="filterRole" class="glass rounded-xl px-4 py-3 text-[10px] font-black uppercase tracking-widest outline-none border border-white/5 focus:border-neon-blue/30 transition-all cursor-pointer">
          <option value="">Todos los Roles</option>
          <option value="doctor">Médicos</option>
          <option value="enfermero">Enfermería</option>
          <option value="coordinador">Coordinación</option>
          <option value="administrador">Administración</option>
        </select>
      </div>
      
      <button @click="showAddModal = true" class="btn-primary flex items-center gap-2 text-xs py-3 px-8 shadow-neon-blue/30">
        <span class="text-xl">+</span>
        <span>Añadir Personal</span>
      </button>
    </div>

    <!-- Users Grid -->
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <div 
        v-for="user in filteredUsers" 
        :key="user.id"
        class="glass rounded-3xl p-6 border border-white/5 hover:border-white/15 transition-all group relative overflow-hidden flex flex-col h-full shadow-xl"
      >
        <!-- Role Badge -->
        <span :class="['absolute top-4 right-4 px-2.5 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest shadow-lg', getRoleBadge(user.role)]">
          {{ user.role }}
        </span>

        <div class="flex flex-col items-center text-center mb-6 pt-4">
          <div :class="['w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-4 shadow-inner group-hover:rotate-6 transition-transform', getUserBg(user.role)]">
            {{ user.avatar || '👤' }}
          </div>
          <h4 class="text-lg font-black text-white tracking-tight leading-tight px-2">{{ user.name }}</h4>
          <p class="text-[10px] text-neon-blue font-bold uppercase tracking-widest mt-1">{{ user.specialty }}</p>
        </div>

        <div class="space-y-3 flex-1">
          <div class="flex items-center gap-3 p-2 bg-white/3 rounded-xl border border-white/5">
            <span class="text-xs">🏥</span>
            <p class="text-[10px] text-gray-400 font-medium truncate shrink">{{ user.center }}</p>
          </div>
          <div class="flex items-center gap-3 p-2 bg-white/3 rounded-xl border border-white/5">
            <span class="text-xs">✉️</span>
            <p class="text-[10px] text-gray-400 font-medium truncate shrink">{{ user.email }}</p>
          </div>
        </div>

        <div class="mt-6 flex items-center gap-2">
          <button @click="contact(user)" class="flex-1 btn-glass text-[9px] py-2.5 px-2 hover:bg-neon-green/10 hover:text-neon-green hover:border-neon-green/30">WhatsApp</button>
          <div class="flex gap-2">
            <button class="p-2.5 glass rounded-xl hover:bg-white/10 text-gray-500 hover:text-white transition-all shadow-sm">✏️</button>
            <button @click="removeUser(user)" class="p-2.5 glass rounded-xl hover:bg-neon-pink/20 text-gray-500 hover:text-neon-pink transition-all shadow-sm">🗑️</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="filteredUsers.length === 0" class="p-20 text-center glass-strong rounded-3xl border border-white/5">
      <div class="text-5xl mb-6">🔍</div>
      <h3 class="text-xl font-black text-white tracking-tight">Personal no encontrado</h3>
      <p class="text-gray-500 text-sm mt-2 uppercase tracking-widest font-bold">Intenta con otra búsqueda o filtros</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useMainStore } from '../stores/mainStore'

const store = useMainStore()
const users = computed(() => store.users)

const search = ref('')
const filterRole = ref('')
const showAddModal = ref(false)

const filteredUsers = computed(() => {
  let list = users.value
  if (search.value) {
    const s = search.value.toLowerCase()
    list = list.filter(u => u.name.toLowerCase().includes(s) || u.email.toLowerCase().includes(s) || u.center.toLowerCase().includes(s))
  }
  if (filterRole.value) {
    list = list.filter(u => u.role === filterRole.value)
  }
  return list
})

const userStats = computed(() => [
  { label: 'Total Personal', value: users.value.length, icon: '👥', bg: 'bg-neon-blue/20 shadow-neon-blue/10' },
  { label: 'Cuerpo Médico', value: users.value.filter(u => u.role === 'doctor').length, icon: '👨‍⚕️', bg: 'bg-neon-green/20 shadow-neon-green/10' },
  { label: 'Enfermería Gral', value: users.value.filter(u => u.role === 'enfermero').length, icon: '👩‍⚕️', bg: 'bg-neon-purple/20 shadow-neon-purple/10' }
])

const getRoleBadge = (role) => ({
  administrador: 'bg-neon-pink text-white shadow-neon-pink/40',
  coordinador: 'bg-neon-purple text-white shadow-neon-purple/30',
  doctor: 'bg-neon-green text-dark-900 shadow-neon-green/40',
  enfermero: 'bg-neon-blue text-dark-900 shadow-neon-blue/40'
})[role] || 'bg-gray-500'

const getUserBg = (role) => ({
  administrador: 'bg-neon-pink/10 shadow-neon-pink/5 text-neon-pink',
  coordinador: 'bg-neon-purple/10 shadow-neon-purple/5 text-neon-purple',
  doctor: 'bg-neon-green/10 shadow-neon-green/5 text-neon-green',
  enfermero: 'bg-neon-cyan/10 shadow-neon-cyan/5 text-neon-cyan'
})[role] || 'bg-white/5'

const contact = (user) => {
  if (user.phone) {
    store.contactViaWhatsApp(user.phone, `Hola ${user.name}, le contacto desde la plataforma MediReport.`)
  } else {
    store.addNotification('El usuario no posee número telefónico registrado.', 'warning')
  }
}

const removeUser = (user) => {
  if (confirm(`¿Eliminar a "${user.name}" del sistema permanentemente?`)) {
    store.deleteUser(user.id)
  }
}
</script>
