import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import EnrollmentView from '../views/EnrollmentView.vue'
import AboutView from '../views/AboutView.vue'


const routes = [
{ path: '/', name: 'Home', component: HomeView },
{ path: '/enroll', name: 'Enroll', component: EnrollmentView },
{ path: '/about', name: 'About', component: AboutView }
]


const router = createRouter({
history: createWebHistory(),
routes
})


export default router
