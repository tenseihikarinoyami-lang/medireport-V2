import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useMainStore = defineStore('main', () => {
    // ─── State ───
    const currentUser = ref(null)
    const sidebarCollapsed = ref(false)
    const notifications = ref([])

    const users = ref([
        {
            id: '1', name: 'Admin del Sistema', email: 'admin@mariño.gob.ve',
            password: 'admin123', role: 'administrador', avatar: '👤',
            specialty: 'Administración', center: 'Alcaldía Santiago Mariño',
            phone: '+58 412-1234567', isActive: true,
            createdAt: '2024-01-15T08:00:00'
        },
        {
            id: '2', name: 'Dra. María González', email: 'maria.gonzalez@hospital.com',
            password: 'doctor123', role: 'coordinador', avatar: '👩‍⚕️',
            specialty: 'Medicina Interna', center: 'Hospital Central',
            phone: '+58 414-7654321', isActive: true,
            createdAt: '2024-02-01T09:00:00'
        },
        {
            id: '3', name: 'Dr. Carlos Rodríguez', email: 'carlos.rodriguez@cdi.com',
            password: 'doctor123', role: 'doctor', avatar: '👨‍⚕️',
            specialty: 'Medicina General', center: 'CDI La Esperanza',
            phone: '+58 416-9876543', isActive: true,
            createdAt: '2024-02-15T10:00:00'
        },
        {
            id: '4', name: 'Enf. Ana Martínez', email: 'ana.martinez@cdi.com',
            password: 'doctor123', role: 'enfermero', avatar: '👩‍⚕️',
            specialty: 'Enfermería General', center: 'CDI La Esperanza',
            phone: '+58 424-1122334', isActive: true,
            createdAt: '2024-03-01T08:30:00'
        },
        {
            id: '5', name: 'Dr. Luis Pérez', email: 'luis.perez@hospital.com',
            password: 'doctor123', role: 'doctor', avatar: '👨‍⚕️',
            specialty: 'Pediatría', center: 'Hospital Central',
            phone: '+58 412-5566778', isActive: true,
            createdAt: '2024-03-10T11:00:00'
        },
        {
            id: '6', name: 'Enf. Carmen Sánchez', email: 'carmen.sanchez@hospital.com',
            password: 'doctor123', role: 'enfermero', avatar: '👩‍⚕️',
            specialty: 'Cuidados Intensivos', center: 'Hospital Central',
            phone: '+58 416-4455667', isActive: true,
            createdAt: '2024-04-01T07:00:00'
        }
    ])

    const reports = ref([
        {
            id: 'r1', type: 'morbi_mortalidad',
            title: 'Morbilidad y Mortalidad - Reporte Diario',
            data: { fecha: '2024-11-25', centro: 'CDI La Esperanza', consultas: '45', hombres: '20', mujeres: '25', emergencias: '5', hospitalizaciones: '2', defunciones: '0' },
            createdByUserId: '3', createdByName: 'Dr. Carlos Rodríguez',
            center: 'CDI La Esperanza', status: 'completado',
            createdAt: '2024-11-25T18:30:00'
        },
        {
            id: 'r2', type: 'notificacion_inmediata',
            title: 'Notificación - Brote Respiratorio',
            data: { fecha: '2024-11-24', hora: '10:30', tipo_evento: 'Brote', lugar: 'Sector Los Pinos', afectados: '12', fallecidos: '0', heridos: '0', descripcion: 'Brote de infección respiratoria aguda en sector residencial' },
            createdByUserId: '2', createdByName: 'Dra. María González',
            center: 'Hospital Central', status: 'revisado',
            createdAt: '2024-11-24T11:00:00'
        },
        {
            id: 'r3', type: 'morbilidad_cdi',
            title: 'Morbilidad CDI - Informe Semanal',
            data: { fecha: '2024-11-23', cdi: 'CDI La Esperanza', consultas_medicas: '120', consultas_especialidad: '35', laboratorio: '80', imagenologia: '25', electrocardiogramas: '15' },
            createdByUserId: '3', createdByName: 'Dr. Carlos Rodríguez',
            center: 'CDI La Esperanza', status: 'completado',
            createdAt: '2024-11-23T17:00:00'
        },
        {
            id: 'r4', type: 'accion_comunal',
            title: 'Acción Comunal - Jornada de Vacunación',
            data: { fecha: '2024-11-22', comunidad: 'Barrio Bolívar', tipo_actividad: 'Jornada', participantes: '200', tema: 'Vacunación contra influenza', resultados: '185 personas vacunadas exitosamente' },
            createdByUserId: '5', createdByName: 'Dr. Luis Pérez',
            center: 'Hospital Central', status: 'completado',
            createdAt: '2024-11-22T16:00:00'
        },
        {
            id: 'r5', type: 'mortalidad_cdi',
            title: 'Mortalidad CDI - Registro',
            data: { fecha: '2024-11-20', cdi: 'CDI La Esperanza', nombre_fallecido: 'Juan García', edad: '78', sexo: 'Masculino', causa: 'Insuficiencia cardíaca', cie10: 'I50.9' },
            createdByUserId: '3', createdByName: 'Dr. Carlos Rodríguez',
            center: 'CDI La Esperanza', status: 'revisado',
            createdAt: '2024-11-20T14:00:00'
        }
    ])

    const alerts = ref([
        {
            id: 'a1', title: 'Nuevo Formato MPPS Disponible',
            message: 'Se ha actualizado el formato de reporte de morbilidad según la resolución 2024-089 del MPPS.',
            type: 'info', createdBy: '1', isRead: false,
            targetRoles: ['doctor', 'enfermero', 'coordinador'],
            createdAt: '2024-11-25T08:00:00'
        },
        {
            id: 'a2', title: 'Alerta Epidemiológica - Dengue',
            message: 'Se reporta aumento de casos de dengue en el municipio. Reforzar medidas de vigilancia y reporte inmediato.',
            type: 'urgent', createdBy: '2', isRead: false,
            targetRoles: ['doctor', 'enfermero', 'coordinador'],
            createdAt: '2024-11-24T10:00:00'
        },
        {
            id: 'a3', title: 'Mantenimiento del Sistema',
            message: 'El sistema estará en mantenimiento programado este sábado de 2:00 AM a 6:00 AM.',
            type: 'warning', createdBy: '1', isRead: true,
            targetRoles: ['doctor', 'enfermero', 'coordinador'],
            createdAt: '2024-11-23T15:00:00'
        }
    ])

    // ─── Getters ───
    const getDashboardStats = computed(() => {
        const stats = [
            { icon: '📋', label: 'Total Reportes', value: reports.value.length, bgClass: 'bg-neon-blue/20', trend: '+12%', trendClass: 'bg-green-500/20 text-green-400' },
            { icon: '✅', label: 'Completados', value: reports.value.filter(r => r.status === 'completado').length, bgClass: 'bg-neon-green/20', trend: '+8%', trendClass: 'bg-green-500/20 text-green-400' },
            { icon: '⏰', label: 'Pendientes', value: reports.value.filter(r => r.status === 'pendiente').length, bgClass: 'bg-neon-pink/20', trend: null, trendClass: '' },
            { icon: '👥', label: 'Personal Activo', value: users.value.filter(u => u.isActive).length, bgClass: 'bg-neon-purple/20', trend: null, trendClass: '' }
        ]
        stats.reportsByMonth = [
            { month: 'Ene', count: 15 }, { month: 'Feb', count: 22 },
            { month: 'Mar', count: 28 }, { month: 'Abr', count: 35 },
            { month: 'May', count: 31 }, { month: 'Jun', count: 40 },
            { month: 'Jul', count: 38 }, { month: 'Ago', count: 45 },
            { month: 'Sep', count: 42 }, { month: 'Oct', count: 50 },
            { month: 'Nov', count: 48 }, { month: 'Dic', count: 30 }
        ]
        stats.reportsByType = {
            morbi_mortalidad: reports.value.filter(r => r.type === 'morbi_mortalidad').length,
            notificacion_inmediata: reports.value.filter(r => r.type === 'notificacion_inmediata').length,
            morbilidad_cdi: reports.value.filter(r => r.type === 'morbilidad_cdi').length,
            mortalidad_cdi: reports.value.filter(r => r.type === 'mortalidad_cdi').length,
            accion_comunal: reports.value.filter(r => r.type === 'accion_comunal').length
        }
        return stats
    })

    const getUnreadAlerts = computed(() => alerts.value.filter(a => !a.isRead))

    const getDoctorReportStatuses = computed(() => {
        const today = new Date().toISOString().slice(0, 10)
        return users.value
            .filter(u => u.role === 'doctor' || u.role === 'enfermero')
            .map(u => {
                const userReports = reports.value.filter(r => r.createdByUserId === u.id)
                const todayReport = userReports.find(r => r.createdAt.slice(0, 10) === today)
                const thisMonth = userReports.filter(r => {
                    const d = new Date(r.createdAt)
                    const now = new Date()
                    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
                })
                return {
                    userId: u.id, name: u.name, role: u.role,
                    specialty: u.specialty, phone: u.phone,
                    hasReportedToday: !!todayReport,
                    lastReportDate: userReports.length > 0 ? userReports[0].createdAt : null,
                    totalReportsThisMonth: thisMonth.length
                }
            })
    })

    // ─── Actions ───
    function login(email, password) {
        const user = users.value.find(u => u.email === email && u.password === password)
        if (user) {
            currentUser.value = { ...user }
            return true
        }
        return false
    }

    function logout() {
        currentUser.value = null
    }

    function toggleSidebar() {
        sidebarCollapsed.value = !sidebarCollapsed.value
    }

    function addReport(report) {
        reports.value.unshift({
            ...report,
            id: 'r' + Date.now(),
            createdAt: new Date().toISOString()
        })
        addNotification('Reporte creado exitosamente', 'success')
    }

    function deleteReport(id) {
        reports.value = reports.value.filter(r => r.id !== id)
        addNotification('Reporte eliminado', 'info')
    }

    function addAlert(alert) {
        alerts.value.unshift({
            ...alert,
            id: 'a' + Date.now(),
            createdAt: new Date().toISOString()
        })
    }

    function markAlertAsRead(id) {
        const alert = alerts.value.find(a => a.id === id)
        if (alert) alert.isRead = true
    }

    function addUser(userData) {
        users.value.push({
            ...userData,
            id: 'u' + Date.now(),
            createdAt: new Date().toISOString()
        })
        addNotification('Usuario creado exitosamente', 'success')
    }

    function updateUser(id, data) {
        const idx = users.value.findIndex(u => u.id === id)
        if (idx !== -1) {
            users.value[idx] = { ...users.value[idx], ...data }
            if (currentUser.value && currentUser.value.id === id) {
                currentUser.value = { ...users.value[idx] }
            }
        }
    }

    function deleteUser(id) {
        users.value = users.value.filter(u => u.id !== id)
        addNotification('Usuario eliminado', 'info')
    }

    function contactViaWhatsApp(phone, message) {
        const cleanPhone = phone.replace(/\D/g, '')
        const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`
        window.open(url, '_blank')
    }

    function addNotification(message, type = 'info') {
        const id = 'n' + Date.now()
        notifications.value.push({ id, message, type })
        setTimeout(() => {
            notifications.value = notifications.value.filter(n => n.id !== id)
        }, 4000)
    }

    return {
        currentUser, sidebarCollapsed, users, reports, alerts, notifications,
        getDashboardStats, getUnreadAlerts, getDoctorReportStatuses,
        login, logout, toggleSidebar,
        addReport, deleteReport,
        addAlert, markAlertAsRead,
        addUser, updateUser, deleteUser,
        contactViaWhatsApp, addNotification
    }
})
