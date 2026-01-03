<script setup>

    import { computed } from 'vue'

    import { useDictionaryStore } from '@/stores/dictionary.store'
    const dictionary = useDictionaryStore()

    const props = defineProps({
        section: { type: String, default: undefined },
        entry: { type: String, default: undefined }
    })

    const text = computed(() => {
        const section = dictionary.entries[props.section]
        return props.entry ? section?.[props.entry] : section ?? ''
    })

</script>


<template> 

    {{ text }}

</template>