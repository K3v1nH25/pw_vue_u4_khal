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
    padding: 12px 25px;
    background: #6200ea; 
    color: white;
    text-decoration: none;
    border-radius: 25px; 
    font-weight: bold;
    transition: all 0.3s ease;
    border: none;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2); 
    cursor: pointer;
}

.btn:hover {
    background: #3700b3;
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
}

.btn.router-link-active {
    background: #00c853; /* Verde para el activo */
}

.contenido {
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
</style>