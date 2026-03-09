import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import { createPinia } from 'pinia'
import icons from './plugins/icons'
import router from './router'
import '@/styles/index.scss' // 导入全局样式

const pinia = createPinia

createApp(App).use(router).use(ElementPlus).use(pinia).use(icons).mount('#app')
