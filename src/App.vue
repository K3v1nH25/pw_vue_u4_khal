<template>
  <nav>
    <router-link to="/">Home</router-link> |
    <router-link to="/about">About</router-link>
  </nav>
  <router-view />
</template>
<script setup>
import { onMounted } from "vue";
import { autorizacionClient } from "@/client/AutorizacionClient";
import { matriculaClient } from "@/client/MatriculaClient";

onMounted(async () => {
  try {
    // 1. Llamamos al token usando las credenciales (puedes pedirlas o tenerlas seguras)
    const data = await autorizacionClient.generarToken("kevin", "tu_password");

    // 2. Le pasamos el token obtenido al cliente de matriculación
    matriculaClient.setToken(data.token);

    console.log("Token cargado y listo para usar en las peticiones.");
  } catch (error) {
    console.error("No se pudo obtener el token al montar la página:", error);
  }
});
</script>
<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

nav {
  padding: 30px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
}

nav a.router-link-exact-active {
  color: #42b983;
}
</style>
