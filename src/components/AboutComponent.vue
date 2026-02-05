<template>
    <div class="about-component">
        <div class="botones-navegacion">
            <router-link to="/about/obtener-todos" class="btn">Consultar Todos</router-link>
            <router-link to="/about/obtener-por-id" class="btn">Consultar por ID</router-link>
            <router-link to="/about/guardar" class="btn">Guardar</router-link>
            <router-link to="/about/actualizar" class="btn">Actualizar</router-link>
            <router-link to="/about/actualizar-parcial" class="btn">Actualizar Parcial</router-link>
            <router-link to="/about/borrar" class="btn">Borrar</router-link>
        </div>
        <div class="contenido">
            <router-view></router-view>
        </div>
    </div>
 
</template>
 
<script>
export default {
    name: 'AboutComponent'
}
</script>
 
<style scoped>
.about-component {
    padding: 20px;
}

.botones-navegacion {
    display: flex;
    gap: 10px;
    margin-bottom: 30px;
    flex-wrap: wrap;
    justify-content: center;
}

.btn {
    padding: 10px 20px;
    background-color: #2196F3;
    color: white;
    text-decoration: none;
    border-radius: 4px;
    border: 2px solid transparent;
    transition: all 0.3s;
    cursor: pointer;
    display: inline-block;
    font-weight: 500;
}

.btn:hover {
    background-color: #0b7dda;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.btn.router-link-active {
    background-color: #4CAF50;
    border-color: #2e7d32;
}

.contenido {
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
</style>