// src/router/index.ts
import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import remainingRouter from './modules'
const routes: Array<RouteRecordRaw> = remainingRouter
const router = createRouter({
    history: createWebHistory(),
    routes,
});
router.beforeEach((to, from, next) => {
    if (to.meta && to.meta.title) {
        document.title = to.meta.title;
    }
    next();
})
router.afterEach(() => {
    window.scrollTo(0,0);
})
export default router;