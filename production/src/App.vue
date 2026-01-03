<script setup>

    // components
    import createMenu from '@/components/base/createMenu.vue'
    import dictionary from '@/components/base/dictionary.vue'

    // stores
    import { useFieldsStore } from '@/stores/fields.store' 
    const field = useFieldsStore() 

    import { useMenuStore } from '@/stores/menu.store' 
    const menu = useMenuStore()

</script>



<template>

    <create-menu name="testing" transition="fade">    
 
        <h1> <dictionary section="info-menu" entry="title"/> </h1>        
        <button @click="menu.closeAll">Fermer</button>
 
    </create-menu> 


    <create-menu name="others" transition="fade"> 

        <input type="text" v-model="field.entries.test">
        
        <button @click="field.verify('test') === true ? menu.close('others') : null">
            Fermer
        </button>

        <button @click="field.reset('test')">
            Reset
        </button>

    </create-menu>

</template>