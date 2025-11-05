import { createApp } from 'vue'
import './theme/index.less'
import '@/assets/css/scss.scss' // 引入全局样式


import App from './App.vue'
import router from './router'
import i18n from '@/i18n/index'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { createPinia } from 'pinia';
const app = createApp(App)
const pinia = createPinia();
app.use(pinia);
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}
app.use(i18n)
app.use(router)
app.use(ElementPlus);
app.mount('#app')
