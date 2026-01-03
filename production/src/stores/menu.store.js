import { defineStore } from "pinia" 
import { ref } from 'vue'


export const useMenuStore = defineStore('menu', () => {

    const entries = ref({
        'testing': true,
        'others' : true
    })
 

    const open = (key) => {
        if (typeof key !== 'string' || key === '') return false
        if (!(key in entries.value)) return false
        entries.value[key] = true
        return true
    }


    const close = (key) => {
        if (typeof key !== 'string' || key === '') return false
        if (!(key in entries.value)) return false
        entries.value[key] = false
        return true
    }


    const closeAll = () => {
        for (const key in entries.value) {
            entries.value[key] = false
        }
        return true
    }

    return { entries, open, close, closeAll }

})