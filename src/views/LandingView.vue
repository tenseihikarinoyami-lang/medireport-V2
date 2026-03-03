<template>
  <div class="min-h-screen relative overflow-hidden bg-dark-900">
    <!-- Background Effects -->
    <div class="absolute inset-0 opacity-20" style="background-image: linear-gradient(rgba(0, 243, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 243, 255, 0.1) 1px, transparent 1px); background-size: 60px 60px;"></div>
    <div class="absolute top-20 left-10 w-96 h-96 bg-neon-blue/20 rounded-full blur-[120px] animate-pulse-slow"></div>
    <div class="absolute bottom-20 right-10 w-80 h-80 bg-neon-purple/20 rounded-full blur-[100px] animate-pulse-slow" style="animation-delay: 1s"></div>
    
    <!-- Floating Particles -->
    <div class="particles-container absolute inset-0 pointer-events-none">
      <div v-for="n in 20" :key="n" 
           class="absolute w-1 h-1 bg-neon-blue rounded-full animate-float opacity-30"
           :style="{ 
             left: Math.random() * 100 + '%', 
             top: Math.random() * 100 + '%', 
             animationDelay: Math.random() * 5 + 's',
             animationDuration: (4 + Math.random() * 4) + 's'
           }">
      </div>
    </div>

    <!-- Navigation -->
    <nav class="relative z-50 px-8 py-6">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink p-[2px] animate-pulse-glow">
            <div class="w-full h-full rounded-2xl bg-dark-900 flex items-center justify-center">
              <span class="text-3xl">🏥</span>
            </div>
          </div>
          <div>
            <h1 class="font-display font-black text-2xl text-gradient">MediReport</h1>
            <p class="text-xs text-neon-blue font-semibold tracking-widest uppercase">Municipio Santiago Mariño</p>
          </div>
        </div>
        <div class="hidden md:flex items-center gap-8">
          <a href="#features" class="text-gray-300 hover:text-white transition-colors font-medium">Características</a>
          <a href="#templates" class="text-gray-300 hover:text-white transition-colors font-medium">Plantillas</a>
          <a href="#workflow" class="text-gray-300 hover:text-white transition-colors font-medium">Flujo</a>
        </div>
        <router-link to="/login" class="btn-primary flex items-center gap-2">
          <span>Iniciar Sesión</span>
          <span class="text-lg">→</span>
        </router-link>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative z-10 px-8 pt-12 pb-20">
      <div class="max-w-7xl mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div class="space-y-8 animate__animated animate__fadeInLeft">
            <div class="inline-flex items-center gap-3 glass px-5 py-3 rounded-full">
              <span class="w-3 h-3 bg-neon-green rounded-full animate-pulse"></span>
              <span class="text-sm font-medium text-gray-300">Sistema Oficial MPPS Venezuela</span>
            </div>
            <div class="space-y-4">
              <h2 class="font-display font-black text-5xl lg:text-7xl leading-tight">
                <span class="text-white">Sistema Integral de</span><br>
                <span class="text-gradient">Reportes Médicos</span><br>
                <span class="text-neon-blue text-4xl lg:text-5xl">para Redes de Salud Pública</span>
              </h2>
              <p class="text-xl text-gray-400 max-w-xl leading-relaxed">
                Plataforma vanguardista para la gestión eficiente de reportes médicos en el Municipio Santiago Mariño.
              </p>
            </div>
            <div class="flex flex-wrap gap-4">
              <router-link to="/login" class="btn-primary text-lg px-8 py-4">
                <span>Comenzar Ahora</span>
                <span class="ml-2">🚀</span>
              </router-link>
              <a href="#features" class="btn-glass text-lg px-8 py-4 flex items-center gap-2">
                <span>Conocer Más</span>
                <span>↓</span>
              </a>
            </div>
          </div>

          <!-- Dashboard Preview -->
          <div class="relative animate__animated animate__fadeInRight">
            <div class="absolute inset-0 bg-gradient-to-r from-neon-blue/30 to-neon-purple/30 rounded-3xl blur-3xl"></div>
            <div class="relative glass-strong rounded-3xl p-6 border border-white/20 shadow-glass-lg">
              <div class="flex items-center gap-2 mb-6">
                <div class="w-3 h-3 rounded-full bg-red-500"></div>
                <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div class="w-3 h-3 rounded-full bg-green-500"></div>
                <span class="ml-4 text-sm text-gray-400">Panel de Control General</span>
              </div>
              <div class="grid grid-cols-3 gap-4 mb-6">
                <div class="glass rounded-xl p-4">
                  <p class="text-2xl font-bold text-neon-blue">48</p>
                  <p class="text-xs text-gray-400">Reportes</p>
                </div>
                <div class="glass rounded-xl p-4">
                  <p class="text-2xl font-bold text-neon-green">12</p>
                  <p class="text-xs text-gray-400">CDIs Activos</p>
                </div>
                <div class="glass rounded-xl p-4">
                  <p class="text-2xl font-bold text-neon-pink">2</p>
                  <p class="text-xs text-gray-400">Alertas</p>
                </div>
              </div>
              <div class="glass rounded-xl p-4">
                <div class="flex items-end gap-2 h-24">
                  <div class="flex-1 bg-neon-blue/50 rounded-t h-[60%] animate-pulse"></div>
                  <div class="flex-1 bg-neon-purple/50 rounded-t h-[80%] animate-pulse" style="animation-delay: 0.2s"></div>
                  <div class="flex-1 bg-neon-pink/50 rounded-t h-[45%] animate-pulse" style="animation-delay: 0.4s"></div>
                  <div class="flex-1 bg-neon-green/50 rounded-t h-[90%] animate-pulse" style="animation-delay: 0.6s"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Branding Section (Carlos Guzmán + New Logo) -->
    <section class="relative z-10 px-8 py-16">
      <div class="max-w-7xl mx-auto">
        <div class="glass-strong rounded-3xl p-8 lg:p-12 border border-white/10 overflow-hidden relative">
          <div class="absolute top-0 right-0 w-96 h-96 bg-neon-blue/10 rounded-full blur-[100px]"></div>
          <div class="grid lg:grid-cols-12 gap-8 items-center relative">
            <div class="lg:col-span-4 flex justify-center lg:justify-start">
              <div class="relative">
                <div class="absolute inset-0 bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink rounded-full blur-xl opacity-50 animate-pulse"></div>
                <div class="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-white/20 shadow-glass-lg">
                  <img src="/images/alcalde-carlos-guzman.png" alt="Carlos Guzmán" class="w-full h-full object-cover object-top">
                </div>
                <div class="absolute -inset-4 border-2 border-dashed border-neon-blue/30 rounded-full animate-spin" style="animation-duration: 20s;"></div>
              </div>
            </div>
            <div class="lg:col-span-8 text-center lg:text-left space-y-6">
              <div class="space-y-2">
                <p class="text-neon-blue font-semibold tracking-widest text-sm uppercase">Alcaldía del Municipio Santiago Mariño</p>
                <h3 class="font-display font-black text-4xl lg:text-6xl text-white leading-tight">Carlos Guzmán</h3>
                <div class="flex items-center justify-center lg:justify-start gap-4">
                  <div class="h-1 w-20 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full"></div>
                  <p class="text-2xl lg:text-3xl font-bold text-gradient italic">Gente Que Resuelve</p>
                  <div class="h-1 w-20 bg-gradient-to-r from-neon-purple to-neon-pink rounded-full"></div>
                </div>
              </div>
              <p class="text-lg text-gray-300 max-w-2xl leading-relaxed">
                Comprometidos con la salud de nuestro municipio. Esta plataforma representa nuestra dedicación a modernizar los servicios de salud pública y garantizar el bienestar de todos los ciudadanos de Santiago Mariño.
              </p>
              
              <!-- CRITICAL CHANGE: Replaced text MARIÑO with uploaded Logo Image -->
              <div class="flex items-center justify-center lg:justify-start gap-6 pt-4">
                <div class="glass px-8 py-6 rounded-3xl flex items-center justify-center bg-white/5 border border-white/10 hover:border-neon-blue/50 transition-all duration-500 overflow-hidden shadow-2xl">
                  <img src="/images/logo-marino.png" alt="Logo Santiago Mariño" class="h-28 md:h-32 object-contain filter drop-shadow-[0_0_15px_rgba(0,243,255,0.4)]">
                </div>
                <div class="text-left">
                  <p class="text-sm text-gray-400 uppercase tracking-widest font-bold">Municipio</p>
                  <p class="font-black text-3xl text-white tracking-tight">SANTIAGO MARIÑO</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="relative z-10 px-8 py-20">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <p class="text-neon-blue font-semibold tracking-widest text-sm uppercase mb-4">Características</p>
          <h3 class="font-display font-black text-4xl lg:text-5xl text-white mb-4">Eficiencia en <span class="text-gradient">Salud Pública</span></h3>
          <p class="text-gray-400 max-w-2xl mx-auto">Diseñado para la agilidad técnica del personal médico y la claridad estratégica de la gestión pública.</p>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="(feat, i) in features" :key="i" class="card-glass group hover:-translate-y-2">
            <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-all">
              <span class="text-3xl text-neon-blue drop-shadow-glow">{{ feat.icon }}</span>
            </div>
            <h4 class="text-xl font-bold text-white mb-3">{{ feat.title }}</h4>
            <p class="text-gray-400 leading-relaxed">{{ feat.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Templates Section -->
    <section id="templates" class="relative z-10 px-8 py-20 bg-white/2">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <h3 class="font-display font-black text-4xl lg:text-5xl text-white mb-4">Plantillas Oficiales <span class="text-gradient">MPPS</span></h3>
          <p class="text-gray-400">Reportes digitalizados bajo normativa nacional.</p>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="(temp, i) in templates" :key="i" class="glass rounded-2xl p-6 border border-white/10 hover:border-neon-blue/50 transition-all group">
            <div class="flex items-start justify-between mb-4">
              <div class="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-2xl drop-shadow-glow">
                {{ temp.icon }}
              </div>
              <span class="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest" :class="temp.badgeClass">
                {{ temp.badge }}
              </span>
            </div>
            <h4 class="text-lg font-bold text-white mb-2">{{ temp.name }}</h4>
            <p class="text-sm text-gray-400 mb-4">{{ temp.description }}</p>
            <div class="flex items-center gap-2 text-neon-blue text-sm font-medium group-hover:gap-4 transition-all">
              <span>Probar Formato</span>
              <span>→</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="relative z-10 px-8 py-12 border-t border-white/10">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div class="flex items-center gap-4">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
            <span class="text-xl">🏥</span>
          </div>
          <div>
            <h4 class="font-display font-bold text-lg text-gradient leading-tight">MediReport</h4>
            <p class="text-xs text-gray-400">Pro V3</p>
          </div>
        </div>
        <div class="flex gap-8 text-sm text-gray-400">
          <a href="#" class="hover:text-neon-blue transition-colors">Aviso Legal</a>
          <a href="#" class="hover:text-neon-blue transition-colors">Privacidad</a>
          <a href="#" class="hover:text-neon-blue transition-colors">Soporte Tecnico</a>
        </div>
        <p class="text-gray-500 text-sm">© 2024 Alcaldía de Santiago Mariño. Gente Que Resuelve.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
const features = [
  { icon: '⚡', title: 'Reportes Rápidos', description: 'Completa tus reportes en minutos con plantillas intuitivas y autocompletado inteligente.' },
  { icon: '📊', title: 'Inteligencia de Datos', description: 'Visualice la carga epidemiológica en tiempo real con dashboards interactivos.' },
  { icon: '🔔', title: 'Sistema de Alertas', description: 'Notificaciones críticas inmediatas sobre brotes o resoluciones ministeriales.' },
  { icon: '👥', title: 'Gestión de Personal', description: 'Monitoreo dinámico del cumplimiento y productividad de los ASIC.' },
  { icon: '📱', title: 'WhatsApp Directo', description: 'Canal de comunicación directo con coordinadores para seguimiento operativo.' },
  { icon: '🔒', title: 'Seguridad Militar', description: 'Encriptación de grado bancario para proteger la confidencialidad del paciente.' }
]

const templates = [
  { icon: '📋', name: 'Morbilidad Diaria', description: 'Registro diario estandarizado MPPS.', badge: 'Diario', badgeClass: 'bg-neon-blue/20 text-neon-blue border border-neon-blue/30' },
  { icon: '🚨', name: 'Notificación Inmediata', description: 'Alertas tempranas epidemiológicas.', badge: 'Urgente', badgeClass: 'bg-neon-pink/20 text-neon-pink border border-neon-pink/30' },
  { icon: '🏥', name: 'Estadística CDI', description: 'Consolidado de servicios especializados.', badge: 'CDI', badgeClass: 'bg-neon-green/20 text-neon-green border border-neon-green/30' },
  { icon: '📈', name: 'Gestión Comunal', description: 'Actividades preventivas en territorio.', badge: 'Comunal', badgeClass: 'bg-neon-purple/20 text-neon-purple border border-neon-purple/30' }
]
</script>

<style scoped>
@reference "tailwindcss";

.drop-shadow-glow {
  filter: drop-shadow(0 0 8px rgba(0, 243, 255, 0.4));
}
</style>
