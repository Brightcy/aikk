import { createI18n } from 'vue-i18n'
// 语言包
import ru from './lang/ru'
import zhCn from './lang/zh-cn'
import en from './lang/en'
import korean from "@/i18n/lang/korean";
import japanese from "@/i18n/lang/Japanese";
const i18n = createI18n({
    legacy: false, // 设置为 false，启用 composition API 模式
    locale: sessionStorage.getItem('localeLang') || 'ru',
    messages: {
        ru,
        zhCn,
        en,
        korean,
        japanese
    },
})
export default i18n
