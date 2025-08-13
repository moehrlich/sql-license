<!-- eslint-disable vue/no-v-for-template-key-on-child -->
<!-- eslint-disable vue/valid-v-slot -->
<template>
    <v-container fluid>
        <v-skeleton-loader
            v-if="status === 'pending'"
            :elevation="5"
            color="secondary"
            type="paragraph"
        />
        <ServerTable v-else :data="data!" :opener="n" @updated="refetchData" />
      
    </v-container>
</template>

<script setup lang='ts'>  
    const {status, data, refresh}  = await useFetch('/api/server', {
        lazy: true
    })

    const n = ref('')

    function refetchData(id: string){
        n.value = id
        refresh()
    }
</script>