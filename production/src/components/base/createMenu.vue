<script setup>

    import { useMenuStore } from '@/stores/menu.store'
    const menu = useMenuStore()

    const props = defineProps({
        name : { type : String, required : true, default : 'menu' }, 
        transition : { type : String, default : null }
    })
    
</script>



<template>

    <Transition :name="props.transition">

        <div class="nbl-menu" v-if="menu.entries[props.name]">

            <slot></slot>

        </div>

    </Transition>

</template>


<style scoped>

    .nbl-menu {
        position: fixed;
        height: 100vh;
        width: 100vw;
        overflow: hidden;
        background: rgb(17, 39, 23);     
    }   

</style>