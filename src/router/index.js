import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ObtenerTodosView from '../views/ObtenerTodosView.vue'
import ObtenerPorIdView from '../views/ObtenerPorIdView.vue'
import GuardarView from '../views/GuardarView.vue'
import ActualizarView from '../views/ActualizarView.vue'
import ActualizarParcialView from '../views/ActualizarParcialView.vue'
import BorrarView from '../views/BorrarView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue'),
    children: [
      {
        path: 'obtener-todos',
        name: 'obtenerTodos',
        component: ObtenerTodosView
      },
      {
        path: 'obtener-por-id',
        name: 'obtenerPorId',
        component: ObtenerPorIdView
      },
      {
        path: 'guardar',
        name: 'guardar',
        component: GuardarView
      },
      {
        path: 'actualizar',
        name: 'actualizar',
        component: ActualizarView
      },
      {
        path: 'actualizar-parcial',
        name: 'actualizarParcial',
        component: ActualizarParcialView
      },
      {
        path: 'borrar',
        name: 'borrar',
        component: BorrarView
      }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
