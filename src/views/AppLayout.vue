<template>
  <div class="flex h-screen overflow-hidden bg-dark-900 text-white font-sans">
    <!-- Sidebar -->
    <aside 
      :class="[
        'fixed lg:static inset-y-0 left-0 z-50 transition-all duration-500 glass-strong border-r border-white/10 flex flex-col',
        sidebarCollapsed ? 'w-20' : 'w-72'
      ]"
    >
      <div class="p-6 border-b border-white/10">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center flex-shrink-0 animate-pulse-glow shadow-lg shadow-neon-blue/20">
            <span class="text-2xl">🏥</span>
          </div>
          <div v-if="!sidebarCollapsed" class="overflow-hidden animate__animated animate__fadeIn">
            <h1 class="font-display font-bold text-lg text-gradient leading-tight">MediReport</h1>
            <p class="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-black">Pro V3</p>
          </div>
        </div>
      </div>

      <nav class="flex-1 overflow-y-auto py-6 px-3 space-y-2 custom-scrollbar">
        <router-link 
          v-for="item in menuItems" 
          :key="item.path"
          :to="item.path"
          :class="[
            'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative',
            $route.path === item.path 
              ? 'bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/30 text-white shadow-lg shadow-neon-blue/5' 
              : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
          ]"
        >
          <span class="text-xl transition-transform group-hover:scale-110">{{ item.icon }}</span>
          <span v-if="!sidebarCollapsed" class="font-medium text-sm animate__animated animate__fadeIn">{{ item.name }}</span>
          
          <div v-if="item.badge && !sidebarCollapsed" class="ml-auto px-2 py-0.5 rounded-full text-[10px] font-black bg-neon-pink text-white shadow-lg shadow-neon-pink/40 animate-pulse">
            {{ item.badge }}
          </div>
          
          <!-- Active Indicator dot -->
          <div v-if="$route.path === item.path" class="absolute left-0 w-1 h-6 bg-neon-blue rounded-r-full shadow-[0_0_10px_rgba(0,243,255,0.8)]"></div>
        </router-link>
      </nav>

      <!-- User Profile (Condensed) -->
      <div class="p-4 border-t border-white/10 bg-white/2">
        <div class="flex items-center gap-3">
          <router-link to="/app/perfil" class="relative group">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center shadow-lg shadow-neon-purple/20 group-hover:scale-105 transition-transform">
              <span class="text-lg">{{ currentUser?.avatar || '👤' }}</span>
            </div>
            <div class="absolute -bottom-1 -right-1 w-3 h-3 bg-neon-green rounded-full border-2 border-dark-900 animate-pulse"></div>
          </router-link>
          <div v-if="!sidebarCollapsed" class="flex-1 min-w-0 animate__animated animate__fadeIn">
            <p class="font-bold text-xs text-white truncate">{{ currentUser?.name }}</p>
            <p class="text-[9px] text-gray-500 uppercase tracking-widest font-black">{{ currentUser?.role }}</p>
          </div>
          <button v-if="!sidebarCollapsed" @click="handleLogout" class="p-2 rounded-lg hover:bg-white/10 text-gray-500 hover:text-neon-pink transition-all" title="Cerrar sesión">
            <span>🚪</span>
          </button>
        </div>
      </div>

      <!-- Collapse Toggle -->
      <button 
        @click="store.toggleSidebar" 
        class="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-12 bg-gradient-to-r from-neon-blue to-neon-purple rounded-r-lg flex items-center justify-center shadow-lg shadow-neon-blue/20 transition-transform hover:scale-110 z-[60]"
      >
        <span class="text-[10px]">{{ sidebarCollapsed ? '→' : '←' }}</span>
      </button>
    </aside>

    <!-- Overlay for mobile sidebar -->
    <div v-if="!sidebarCollapsed" @click="store.toggleSidebar" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-opacity"></div>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col min-w-0 relative overflow-hidden">
      <!-- Background Glows -->
      <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-blue/5 rounded-full blur-[150px] -z-10 animate-pulse-slow"></div>
      <div class="absolute bottom-0 left-0 w-[400px] h-[400px] bg-neon-purple/5 rounded-full blur-[120px] -z-10 animate-pulse-slow"></div>

      <!-- Header -->
      <header class="sticky top-0 z-30 glass-strong border-b border-white/10 px-6 py-4">
        <div class="flex items-center justify-between">
          <div class="animate__animated animate__fadeInLeft">
            <h2 class="text-2xl font-display font-black text-gradient tracking-tight">{{ currentTitle }}</h2>
            <p class="text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-1">{{ currentDate }}</p>
          </div>
          
          <div class="flex items-center gap-4">
            <!-- Search -->
            <div class="hidden md:flex items-center gap-3 glass rounded-xl px-4 py-2 border border-white/5 focus-within:border-neon-blue/30 transition-all group">
              <span class="text-gray-500 group-focus-within:text-neon-blue transition-colors">🔍</span>
              <input type="text" placeholder="Buscar reportes..." class="bg-transparent border-none outline-none text-xs w-48 text-white placeholder:text-gray-600">
            </div>

            <!-- Notifications -->
            <router-link to="/app/alertas" class="relative p-2.5 glass rounded-xl hover:bg-white/10 transition-all border border-white/5 group">
              <span class="text-xl group-hover:animate-swing block">🔔</span>
              <span v-if="unreadCount > 0" class="absolute -top-1 -right-1 w-5 h-5 bg-neon-pink rounded-full text-[10px] flex items-center justify-center font-black shadow-lg shadow-neon-pink/50 animate-bounce">
                {{ unreadCount }}
              </span>
            </router-link>
          </div>
        </div>
      </header>

      <!-- Scrollable Region -->
      <div class="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
        <router-view v-slot="{ Component }">
          <transition 
            name="fade-slide" 
            mode="out-in"
            enter-active-class="animate__animated animate__fadeInUp animate__faster"
            leave-active-class="animate__animated animate__fadeOutDown animate__faster"
          >
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useMainStore } from '../stores/mainStore'

const router = useRouter()
const route = useRoute()
const store = useMainStore()

const currentUser = computed(() => store.currentUser)
const sidebarCollapsed = computed(() => store.sidebarCollapsed)
const unreadCount = computed(() => store.getUnreadAlerts.length)

const currentTitle = computed(() => route.meta.title || 'Dashboard')
const currentDate = computed(() => new Date().toLocaleDateString('es-VE', { 
  weekday: 'long', 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric' 
}))

const menuItems = computed(() => {
  const base = [
    { path: '/app/dashboard', name: 'Dashboard', icon: '📊' },
    { path: '/app/reportes', name: 'Historial', icon: '📋' },
    { path: '/app/alertas', name: 'Alertas', icon: '🔔', badge: unreadCount.value > 0 ? unreadCount.value : null },
  ]
  
  if (currentUser.value?.role === 'administrador' || currentUser.value?.role === 'coordinador') {
    base.push({ path: '/app/usuarios', name: 'Usuarios', icon: '👥' })
    base.push({ path: '/app/seguimiento', name: 'Seguimiento', icon: '✅' })
  }
  
  base.push({ path: '/app/perfil', name: 'Mi Perfil', icon: '⚙️' })
  return base
})

const handleLogout = () => {
  store.logout()
  router.push('/login')
}
</script>

<style scoped>
@reference "tailwindcss";

.fade-slide-enter-active, .fade-slide-leave-active {
  transition: all 0.3s ease;
}
.fade-slide-enter-from { opacity: 0; transform: translateY(10px); }
.fade-slide-leave-to { opacity: 0; transform: translateY(-10px); }

.animate-swing {
  transform-origin: top center;
  animation: swing 2s ease-in-out infinite;
}

@keyframes swing {
  0% { transform: rotate(0); }
  20% { transform: rotate(15deg); }
  40% { transform: rotate(-10deg); }
  60% { transform: rotate(5deg); }
  80% { transform: rotate(-5deg); }
  100% { transform: rotate(0); }
}

.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  @apply bg-transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  @apply bg-white/5 rounded-full hover:bg-white/10;
}
</style>
