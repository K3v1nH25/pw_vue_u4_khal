import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ObtenerTodosView from '../views/ObtenerTodosView.vue'
import ObtenerPorIdView from '../views/ObtenerPorIdView.vue'
import GuardarView from '../views/GuardarView.vue'
import ActualizarView from '../views/ActualizarView.vue'
import ActualizarParcialView from '../views/ActualizarParcialView.vue'
import BorrarView from '../views/BorrarView.vue'
import LoginView from '../views/LoginView.vue'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: LoginView
  },
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      requiereAutorizacion: true,
      esPublica: false
    }
  },
  {
    path: '/about',
    name: 'about',
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue'),
    children: [
      {
        path: 'obtener-todos',
        name: 'obtenerTodos',
        component: ObtenerTodosView,
        meta: {
          requiereAutorizacion: true,
          esPublica: false
        }
      },
      {
        path: 'obtener-por-id',
        name: 'obtenerPorId',
        component: ObtenerPorIdView,
        meta: {
          requiereAutorizacion: false,
          esPublica: false
        }
      },
      {
        path: 'guardar',
        name: 'guardar',
        component: GuardarView,
        meta: {
          requiereAutorizacion: true,
          esPublica: false
        }
      },
      {
        path: 'actualizar',
        name: 'actualizar',
        component: ActualizarView,
        meta: {
          requiereAutorizacion: true,
          esPublica: false
        }
      },
      {
        path: 'actualizar-parcial',
        name: 'actualizarParcial',
        component: ActualizarParcialView,
        meta: {
          requiereAutorizacion: false,
          esPublica: false
        }
      },
      {
        path: 'borrar',
        name: 'borrar',
        component: BorrarView,
        meta: {
          requiereAutorizacion: true,
          esPublica: false
        }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

/*Configuracion del Guardian*/
router.beforeEach((to, from, next) => {
  if (to.meta.requiereAutorizacion) {
    /*si requiere autorizacion le envio a una pagina de login*/
    const estaAutenticado = localStorage.getItem("estaAutenticado");
    const token = localStorage.getItem("token");
    if (!estaAutenticado) {
      console.log("Redirigiendo a LOGIN");
      next({ name: 'login' });
    } else {
      next();
    }
  } else {
    /*si no requiere autorizacion le dejo sin validaciones */
    console.log("Pase libre");
    next();
  }
})


export default router
