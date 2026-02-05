<template>
    <div>
        <h1>Matricula Cliente</h1>
        <AboutComponent />
    </div>
</template>
 
<script>
import AboutComponent from '@/components/AboutComponent.vue';
 
export default {
    components: {
        AboutComponent
    }
}
</script>
 
<style scoped>
h1 {
    text-align: center;
    color: #333;
    margin-bottom: 30px;
}
</style>