import { ref } from 'vue'
import { defineStore } from "pinia" 


export const useFieldsStore = defineStore('fields', () => { 

    const entries = ref({
        'test' : 'salut',
    }) 

    const verify = (key = '') => {
        const state = entries.value[key]
        
        if (state === undefined || state === null) return undefined
        if (typeof state === 'string') return state.trim() !== ''
        if (typeof state === 'number') return !Number.isNaN(state)

        return false
    }

    const reset = (key) => {
        if (typeof key !== 'string' || key === '') return false
        if (!(key in entries.value)) return false

        entries.value[key] = ''
        return true
    }


    return { entries, verify, reset }

})