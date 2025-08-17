import { createBrowserHistory, createRouter, createRoute, createRootRoute } from '@tanstack/react-router'
import Layout from './Layout'
import Home from './pages/Home'
import About from './pages/About'

const rootRoute = createRootRoute({
  component: Layout,
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
})

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'about',
  component: About,
})

const routeTree = rootRoute.addChildren([homeRoute, aboutRoute])

const router = createRouter({
  history: createBrowserHistory(),
  routeTree,
})

export default router
