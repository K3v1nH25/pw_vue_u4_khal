<template>
  <div class="login">
    <h2>Login</h2>
    <input v-model="usuario" type="text" placeholder="Usuario" />
    <input v-model="password" type="password" placeholder="Contraseña" />
    <button @click="login">Entrar</button>
  </div>
</template>

<script>
import { obtenerTokenFacade } from "@/client/oauth";

export default {
  data() {
    return {
      usuario: "",
      password: "",
    };
  },
  methods: {
    async login() {
      try {
        const token = await obtenerTokenFacade();
        if(token !== null){
          localStorage.setItem("token", token);
          localStorage.setItem("estaAutenticado", true);
          console.log("Login exitoso");
          this.$router.push("/");
        }else{
            console.log("Error de autenticacion");
        }
      } catch (error) {
        console.log("Error al obtener el token:", error);
      }
    },
  },
};
</script>

<style>
.login {
  width: 300px;
  margin: 100px;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  text-align: center;
}
input {
  width: 250px;
  margin-bottom: 10px;
  padding: 8px;
}
button {
  width: 100%;
  padding: 10px;
  background-color: #007bff;
  cursor: pointer;
}
</style>