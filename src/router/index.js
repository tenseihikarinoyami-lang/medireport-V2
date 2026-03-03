import { createRouter, createWebHistory } from 'vue-router'
import { useMainStore } from '../stores/mainStore'

const routes = [
    {
        path: '/',
        name: 'Landing',
        component: () => import('../views/LandingView.vue'),
        meta: { title: 'Inicio' }
    },
    {
        path: '/login',
        name: 'Login',
        component: () => import('../views/LoginView.vue'),
        meta: { title: 'Iniciar Sesión' }
    },
    {
        path: '/app',
        component: () => import('../views/AppLayout.vue'),
        meta: { requiresAuth: true },
        children: [
            {
                path: 'dashboard',
                name: 'Dashboard',
                component: () => import('../views/DashboardView.vue'),
                meta: { title: 'Dashboard' }
            },
            {
                path: 'reportes',
                name: 'Reports',
                component: () => import('../views/ReportsView.vue'),
                meta: { title: 'Reportes' }
            },
            {
                path: 'reportes/nuevo',
                name: 'NewReport',
                component: () => import('../views/ReportWizardView.vue'),
                meta: { title: 'Nuevo Reporte' }
            },
            {
                path: 'alertas',
                name: 'Alerts',
                component: () => import('../views/AlertsView.vue'),
                meta: { title: 'Alertas' }
            },
            {
                path: 'usuarios',
                name: 'Users',
                component: () => import('../views/UsersView.vue'),
                meta: { title: 'Usuarios' }
            },
            {
                path: 'seguimiento',
                name: 'Tracking',
                component: () => import('../views/TrackingView.vue'),
                meta: { title: 'Seguimiento' }
            },
            {
                path: 'perfil',
                name: 'Profile',
                component: () => import('../views/ProfileView.vue'),
                meta: { title: 'Mi Perfil' }
            }
        ]
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to) {
        if (to.hash) return { el: to.hash, behavior: 'smooth' }
        return { top: 0 }
    }
})

router.beforeEach((to, from, next) => {
    if (to.meta.requiresAuth) {
        const store = useMainStore()
        if (!store.currentUser) {
            next('/login')
            return
        }
    }
    next()
})

export default router
