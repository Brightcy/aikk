import { defineStore } from 'pinia'
interface ILanguage {
    language: string
}

export const useLangStore = defineStore('lang', {
    state: (): ILanguage => {
        return {
            language: sessionStorage.getItem('localeLang') || 'en',
        }
    },
    actions: {
        changeLang(data: 'en' | 'zhCn' | 'korean' | 'japanese') {
            this.language = data
        },
    },
    persist: true,
})
