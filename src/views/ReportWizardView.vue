<template>
  <div class="max-w-4xl mx-auto animate__animated animate__fadeIn">
    <!-- Stepper -->
    <div class="mb-10 px-4">
      <div class="flex items-center justify-center gap-4 relative">
        <div v-for="(step, idx) in steps" :key="idx" class="flex items-center group">
          <div 
            :class="[
              'w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all duration-500 shadow-lg relative z-10',
              currentStep >= idx ? 'bg-gradient-to-br from-neon-blue to-neon-purple text-white shadow-neon-blue/40' : 'glass text-gray-600'
            ]"
          >
            {{ idx + 1 }}
          </div>
          <div 
            v-if="idx < steps.length - 1" 
            :class="[
              'w-16 h-1 mx-2 rounded-full transition-all duration-700',
              currentStep > idx ? 'bg-gradient-to-r from-neon-blue to-neon-purple shadow-glow' : 'glass'
            ]"
          ></div>
        </div>
      </div>
      <div class="flex justify-between mt-4 px-2">
        <span 
          v-for="(step, idx) in steps" 
          :key="idx"
          :class="[
            'text-[10px] font-black uppercase tracking-[0.2em] transition-colors duration-500',
            currentStep >= idx ? 'text-neon-blue' : 'text-gray-600'
          ]"
        >
          {{ step.label }}
        </span>
      </div>
    </div>

    <!-- Step 0: Template Selection -->
    <div v-if="currentStep === 0" class="space-y-8 animate__animated animate__fadeInRight">
      <div class="text-center mb-8">
        <h3 class="text-2xl font-black text-white tracking-tight">Selecciona el Tipo de Reporte</h3>
        <p class="text-gray-500 text-sm mt-2 uppercase tracking-widest font-bold italic">Configuración Inicial</p>
      </div>
      
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="tpl in templates" 
          :key="tpl.id"
          @click="selectTemplate(tpl)"
          :class="[
            'glass rounded-3xl p-6 cursor-pointer transition-all duration-300 group hover:-translate-y-1 shadow-xl relative border',
            selectedTemplate?.id === tpl.id ? 'border-neon-blue bg-neon-blue/10' : 'border-white/5 hover:border-white/20'
          ]"
        >
          <div :class="['w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-inner text-3xl group-hover:scale-110 transition-transform', tpl.bgClass]">
            {{ tpl.icon }}
          </div>
          <h4 class="text-lg font-black text-white mb-2 tracking-tight">{{ tpl.name }}</h4>
          <p class="text-[10px] text-gray-500 mb-6 leading-relaxed font-medium">{{ tpl.description }}</p>
          <div class="flex items-center gap-2 text-neon-blue text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">
            <span>Seleccionar</span>
            <span class="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Step 1: Form Inputs -->
    <div v-if="currentStep === 1" class="space-y-8 animate__animated animate__fadeInRight">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h3 class="text-2xl font-black text-white tracking-tight">{{ selectedTemplate?.name }}</h3>
          <p class="text-gray-500 text-sm mt-1 uppercase tracking-widest font-bold italic">Ingreso de Datos</p>
        </div>
        <button @click="currentStep = 0" class="btn-glass text-xs py-2 px-4">← Cambiar Tipo</button>
      </div>

      <div class="glass-strong rounded-3xl p-8 border border-white/5 shadow-2xl">
        <div class="grid md:grid-cols-2 gap-8">
          <div v-for="field in selectedTemplate?.fields" :key="field.name" :class="[field.type === 'textarea' ? 'md:col-span-2' : '', 'space-y-2']">
            <label class="block text-[11px] font-black uppercase tracking-widest text-gray-400 ml-1">
              {{ field.label }} <span v-if="field.required" class="text-neon-pink">*</span>
            </label>
            
            <input v-if="['text', 'number', 'date'].includes(field.type)"
                   v-model="formData[field.name]"
                   :type="field.type"
                   class="input-glass"
                   :placeholder="field.placeholder"
            >
            
            <select v-else-if="field.type === 'select'"
                    v-model="formData[field.name]"
                    class="input-glass appearance-none cursor-pointer"
            >
              <option value="" disabled>Seleccione una opción...</option>
              <option v-for="opt in field.options" :key="opt" :value="opt">{{ opt }}</option>
            </select>
            
            <textarea v-else-if="field.type === 'textarea'"
                      v-model="formData[field.name]"
                      rows="4"
                      class="input-glass resize-none"
                      :placeholder="field.placeholder"
            ></textarea>
          </div>
        </div>
      </div>
    </div>

    <!-- Step 2: Review -->
    <div v-if="currentStep === 2" class="space-y-8 animate__animated animate__fadeInRight">
      <div class="text-center mb-8">
        <h3 class="text-2xl font-black text-white tracking-tight">Revisa tu Reporte</h3>
        <p class="text-gray-500 text-sm mt-2 uppercase tracking-widest font-bold italic">Verificación Final</p>
      </div>

      <div class="glass-strong rounded-3xl p-8 border border-white/5 shadow-2xl relative overflow-hidden">
        <div class="absolute top-0 right-0 w-64 h-64 bg-neon-blue/5 rounded-full blur-3xl -z-10"></div>
        
        <div class="flex items-center gap-6 mb-8 pb-8 border-b border-white/5">
          <div :class="['w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg', selectedTemplate?.bgClass]">
            {{ selectedTemplate?.icon }}
          </div>
          <div>
            <h4 class="text-xl font-black text-white tracking-tight">{{ selectedTemplate?.name }}</h4>
            <p class="text-[10px] text-gray-500 uppercase tracking-widest font-black italic">{{ selectedTemplate?.description }}</p>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-4">
          <div v-for="(val, key) in formData" :key="key" class="p-4 glass rounded-2xl border border-white/5 hover:border-white/10 transition-all">
            <p class="text-[9px] text-gray-500 uppercase tracking-widest font-black mb-1">{{ getFieldLabel(key) }}</p>
            <p class="text-white font-bold">{{ val || 'No especificado' }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Navigation Buttons -->
    <div class="flex justify-between mt-12 px-2 pb-12">
      <button 
        v-if="currentStep > 0" 
        @click="currentStep--" 
        class="btn-glass flex items-center gap-3 group"
      >
        <span class="group-hover:-translate-x-1 transition-transform">←</span>
        <span>Anterior</span>
      </button>
      <div v-else></div>

      <button 
        v-if="currentStep < 2" 
        @click="nextStep" 
        :disabled="!isStepValid"
        :class="['btn-primary flex items-center gap-3 px-10 group', !isStepValid ? 'opacity-30 cursor-not-allowed grayscale' : '']"
      >
        <span>Siguiente</span>
        <span class="group-hover:translate-x-1 transition-transform">→</span>
      </button>

      <button 
        v-else 
        @click="submitReport" 
        :disabled="submitting"
        class="btn-primary flex items-center gap-3 px-10 group shadow-neon-green/30"
      >
        <span v-if="submitting" class="animate-spin">⏳</span>
        <span>{{ submitting ? 'Enviando...' : 'Finalizar Reporte ✓' }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useMainStore } from '../stores/mainStore'

const router = useRouter()
const store = useMainStore()

const currentStep = ref(0)
const selectedTemplate = ref(null)
const formData = ref({})
const submitting = ref(false)

const steps = [
  { label: 'Categoría' },
  { label: 'Información' },
  { label: 'Confirmación' }
]

const templates = [
  {
    id: 'morbi_mortalidad', name: 'Morbilidad y Mortalidad', icon: '📋',
    description: 'Reporte diario estandarizado para censos de morbi-mortalidad.',
    bgClass: 'bg-neon-blue/20 shadow-neon-blue/10',
    fields: [
      { name: 'fecha', label: 'Fecha del Reporte', type: 'date', required: true },
      { name: 'centro', label: 'Centro de Salud', type: 'text', required: true, placeholder: 'Nombre del centro' },
      { name: 'consultas', label: 'Consutas Totales', type: 'number', required: true, placeholder: '0' },
      { name: 'hombres', label: 'Pacientes Hombres', type: 'number', required: true, placeholder: '0' },
      { name: 'mujeres', label: 'Pacientes Mujeres', type: 'number', required: true, placeholder: '0' },
      { name: 'emergencias', label: 'Casos Urgentes', type: 'number', required: true, placeholder: '0' },
      { name: 'hospitalizaciones', label: 'Hospitalizaciones', type: 'number', required: false, placeholder: '0' },
      { name: 'defunciones', label: 'Defunciones', type: 'number', required: false, placeholder: '0' },
      { name: 'observaciones', label: 'Observaciones Adicionales', type: 'textarea', required: false, placeholder: 'Detalles...' }
    ]
  },
  {
    id: 'notificacion_inmediata', name: 'Alerta Epidemio.', icon: '🚨',
    description: 'Notificación prioritaria de brotes o eventos de impacto sanitario.',
    bgClass: 'bg-neon-pink/20 shadow-neon-pink/10',
    fields: [
      { name: 'fecha', label: 'Fecha del Evento', type: 'date', required: true },
      { name: 'tipo_evento', label: 'Tipo de Evento', type: 'select', required: true, options: ['Brote Infeccioso', 'Desastre Natural', 'Accidente Masivo', 'Violencia Social', 'Otro'] },
      { name: 'lugar', label: 'Ubicación Exacta', type: 'text', required: true, placeholder: 'Residencias, calle, local...' },
      { name: 'afectados', label: 'Personas Afectadas', type: 'number', required: true, placeholder: '0' },
      { name: 'descripcion', label: 'Descripción de los Hechos', type: 'textarea', required: true, placeholder: 'Explique detalladamente...' }
    ]
  },
  {
    id: 'morbilidad_cdi', name: 'Morbilidad CDI', icon: '🏥',
    description: 'Consolidado específico para Centros de Diagnóstico Integral.',
    bgClass: 'bg-neon-green/20 shadow-neon-green/10',
    fields: [
      { name: 'fecha', label: 'Fecha', type: 'date', required: true },
      { name: 'consultas_medicas', label: 'Consultas Médicas', type: 'number', required: true, placeholder: '0' },
      { name: 'laboratorio', label: 'Exámenes Lab.', type: 'number', required: true, placeholder: '0' },
      { name: 'imagenologia', label: 'Estudios Imagen', type: 'number', required: true, placeholder: '0' },
      { name: 'observaciones', label: 'Observaciones', type: 'textarea', required: false }
    ]
  },
  {
    id: 'mortalidad_cdi', name: 'Mortalidad CDI', icon: '📉',
    description: 'Registro pormenorizado de defunciones en red CDI.',
    bgClass: 'bg-neon-purple/20 shadow-neon-purple/10',
    fields: [
      { name: 'fecha', label: 'Fecha', type: 'date', required: true },
      { name: 'nombre_fallecido', label: 'Nombre Completo', type: 'text', required: true },
      { name: 'edad', label: 'Edad', type: 'number', required: true },
      { name: 'sexo', label: 'Sexo', type: 'select', required: true, options: ['Masculino', 'Femenino'] },
      { name: 'causa', label: 'Causa de Muerte', type: 'text', required: true }
    ]
  },
  {
    id: 'accion_comunal', name: 'Acción Comunal', icon: '🤝',
    description: 'Actividades de prevención y promoción de salud en territorio.',
    bgClass: 'bg-neon-yellow/20 shadow-neon-yellow/10',
    fields: [
      { name: 'fecha', label: 'Fecha Actividad', type: 'date', required: true },
      { name: 'comunidad', label: 'Nombre Comunidad', type: 'text', required: true },
      { name: 'tipo_actividad', label: 'Tipo de Actividad', type: 'select', required: true, options: ['Charla Educativa', 'Jornada Integral', 'Vacunación', 'Feria de Salud', 'Otro'] },
      { name: 'participantes', label: 'N° Participantes', type: 'number', required: true },
      { name: 'resultados', label: 'Resultados Logrados', type: 'textarea', required: true }
    ]
  }
]

const selectTemplate = (tpl) => {
  selectedTemplate.value = tpl
  formData.value = {}
  tpl.fields.forEach(f => {
    formData.value[f.name] = ''
  })
}

const isStepValid = computed(() => {
  if (currentStep.value === 0) return !!selectedTemplate.value
  if (currentStep.value === 1) {
    return selectedTemplate.value.fields.every(f => {
      if (!f.required) return true
      return formData.value[f.name] !== '' && formData.value[f.name] !== null
    })
  }
  return true
})

const nextStep = () => {
  if (isStepValid.value && currentStep.value < 2) currentStep.value++
}

const getFieldLabel = (key) => {
  const field = selectedTemplate.value?.fields.find(f => f.name === key)
  return field ? field.label : key
}

const submitReport = async () => {
  submitting.value = true
  await new Promise(r => setTimeout(r, 1500))
  
  store.addReport({
    type: selectedTemplate.value.id,
    title: `${selectedTemplate.value.name} - ${formData.value.fecha || 'Sin fecha'}`,
    data: { ...formData.value },
    createdByUserId: store.currentUser.id,
    createdByName: store.currentUser.name,
    center: formData.value.centro || store.currentUser.center || 'No especificado',
    status: 'completado'
  })
  
  store.addNotification('Reporte enviado satisfactoriamente.', 'success')
  router.push('/app/reportes')
}
</script>

<style scoped>
@reference "tailwindcss";

.shadow-glow {
  box-shadow: 0 0 10px rgba(0, 243, 255, 0.4);
}
</style>
