import { createRouter, createWebHistory } from 'vue-router'
import Artistas from '../views/ArtistasView.vue'
import Api from '../views/ApiView.vue'
import Detalle from '../views/DetallesView.vue'

const routes = [
  { path: '/', name: 'Artistas', component: Artistas },
  { path: '/api', name: 'Api', component: Api },
  { path: '/personaje/:name', component: Detalle }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router