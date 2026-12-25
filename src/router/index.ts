import { getAuth, onAuthStateChanged, type User } from 'firebase/auth'
import { createRouter, createWebHashHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'

const allowedAdminUid = 'uhZBUFSt1kOgblDbcoEvdlRdeAW2'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/home',
    },
    {
      path: '/home',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/team',
      name: 'team',
      component: () => import('../views/TeamView.vue'),
    },
    {
      path: '/form',
      name: 'form',
      component: () => import('../views/FormView.vue'),
    },
    {
      path: '/tips',
      name: 'tips',
      component: () => import('../views/TipsView.vue'),
    },
    {
      path: '/tips/settings',
      name: 'tips-settings',
      component: () => import('../views/TipsSettingsView.vue'),
    },
    {
      path: '/tips/smokes',
      name: 'tips-smokes',
      component: () => import('../views/TipsSmokesView.vue'),
    },
    {
      path: '/tips/smokes/dust2',
      name: 'tips-smokes-dust2',
      component: () => import('../views/TipsSmokesDust2View.vue'),
    },
    {
      path: '/tips/smokes/mirage',
      name: 'tips-smokes-mirage',
      component: () => import('../views/TipsSmokesMirageView.vue'),
    },
    {
      path: '/tips/smokes/anubis',
      name: 'tips-smokes-anubis',
      component: () => import('../views/TipsSmokesAnubisView.vue'),
    },
    {
      path: '/tips/smokes/ancient',
      name: 'tips-smokes-ancient',
      component: () => import('../views/TipsSmokesAncientView.vue'),
    },
    {
      path: '/tips/smokes/inferno',
      name: 'tips-smokes-inferno',
      component: () => import('../views/TipsSmokesInfernoView.vue'),
    },
    {
      path: '/tips/smokes/nuke',
      name: 'tips-smokes-nuke',
      component: () => import('../views/TipsSmokesNukeView.vue'),
    },
    {
      path: '/tips/smokes/cache',
      name: 'tips-smokes-cache',
      component: () => import('../views/TipsSmokesCacheView.vue'),
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('../views/AdminView.vue'),
      beforeEnter: async (_to, _from, next) => {
        const auth = getAuth()

        const user = await new Promise<User | null>((resolve) => {
          const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            unsubscribe()
            resolve(currentUser)
          })
        })

        if (user?.uid === allowedAdminUid) {
          next()
          return
        }

        next({ name: 'home' })
      },
    }
  ],
})

export default router
