import { defineStore } from "pinia"
import { ref } from "vue"


export const useDictionaryStore = defineStore('dictionary', () => {
    
    const entries = ref({
        'info-menu': {
            title: 'Voici le titre basique de test de production pour la production',
        }
    })

    const init = (dictionary = {}) => {
        if (!dictionary || typeof dictionary !== 'object') return false
        entries.value = dictionary
        return true
    }


    return { entries, init }


})