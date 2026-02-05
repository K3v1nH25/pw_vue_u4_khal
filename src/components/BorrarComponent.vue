<template>
  <nav></nav>
  <header></header>
  <section class="contenedor">
    <h2>Borrar Estudiante</h2>
    
    <div class="botones-principal">
      <button v-on:click="toggleFormulario()" class="btn-primary">
        {{ mostrarFormulario ? 'Ocultar Formulario' : 'Borrar Estudiante' }}
      </button>
    </div>
    
    <div v-if="mostrarFormulario" class="formulario-contenedor">
      <form @submit.prevent="borrar()" class="formulario">
        <div class="campo-grupo">
          <label for="id">ID del Estudiante a Borrar:</label>
          <input 
            id="id"
            v-model="id" 
            type="number" 
            placeholder="ID del estudiante"
            required
          >
        </div>
        
        <p class="advertencia">⚠️ Esta acción no se puede deshacer</p>
        
        <button type="submit" class="btn-danger" :disabled="cargando">
          {{ cargando ? 'Borrando...' : 'Eliminar' }}
        </button>
        <button type="button" @click="limpiar()" class="btn-secondary">Cancelar</button>
      </form>
      
      <div v-if="resultado" class="exito">
        <h3>✓ Estudiante eliminado exitosamente</h3>
        <div class="card">
          <p><strong>ID eliminado:</strong> {{ id }}</p>
        </div>
        <button v-on:click="borrarOtro()" class="btn-primary">Borrar Otro</button>
      </div>
      
      <div v-if="error" class="error">
        <p>{{ error }}</p>
      </div>
    </div>
  </section>
  <footer></footer>
</template>

<script>
import { borrarFacade } from "../client/MatriculaClient.js";
import { obtenerTokenFacade } from "../client/oauth.js";

export default {
  name: "BorrarComponent",
  data() {
    return {
      id: null,
      resultado: null,
      error: null,
      mostrarFormulario: false,
      cargando: false,
      token: null
    };
  },
  mounted() {
    console.log("mounted: BorrarComponent");
    this.inicializar();
  },
  methods: {
    async inicializar() {
      try {
        this.token = await obtenerTokenFacade();
      } catch (err) {
        this.error = "Error al obtener el token";
        console.error(err);
      }
    },
    toggleFormulario() {
      this.mostrarFormulario = !this.mostrarFormulario;
      if (!this.mostrarFormulario) {
        this.limpiar();
      }
    },
    async borrar() {
      try {
        if (!this.id) {
          this.error = "Por favor ingrese el ID del estudiante";
          return;
        }
        this.cargando = true;
        this.error = null;
        const res = await borrarFacade(this.id, this.token);
        this.resultado = res || true;
        console.log(res);
      } catch (err) {
        this.error = err.message || "Error al eliminar";
        console.error(err);
      } finally {
        this.cargando = false;
      }
    },
    limpiar() {
      this.id = null;
      this.error = null;
    },
    borrarOtro() {
      this.resultado = null;
      this.limpiar();
    }
  }
};
</script>

<style scoped>
.contenedor {
  padding: 20px;
  max-width: 600px;
  margin: 0 auto;
}

.botones-principal {
  margin-bottom: 20px;
}

.formulario-contenedor {
  animation: slideDown 0.3s ease-in-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.formulario {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #ddd;
  margin-bottom: 20px;
}

.campo-grupo {
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
}

label {
  font-weight: bold;
  margin-bottom: 5px;
  color: #333;
}

input {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

input:focus {
  outline: none;
  border-color: #2196F3;
  box-shadow: 0 0 5px rgba(33, 150, 243, 0.3);
}

.advertencia {
  font-size: 14px;
  color: #d32f2f;
  margin: 10px 0;
  font-weight: bold;
}

.exito {
  background: linear-gradient(135deg, #c3e9c8 0%, #a8d8a8 100%);
  padding: 20px;
  border: 1px solid #4CAF50;
  border-radius: 8px;
  margin-top: 20px;
}

.exito h3 {
  color: #2e7d32;
  margin-top: 0;
}

.card {
  background-color: white;
  padding: 15px;
  border-radius: 4px;
  margin: 10px 0;
}

.card p {
  margin: 5px 0;
  color: #666;
}

.error {
  color: #d32f2f;
  padding: 12px;
  border: 1px solid #d32f2f;
  background-color: #ffebee;
  border-radius: 4px;
  margin-top: 10px;
}

button {
  padding: 12px 20px;
  cursor: pointer;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  margin-right: 10px;
  transition: all 0.3s;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-primary {
  background-color: #42b983;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #2d9d6f;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.btn-danger {
  background-color: #42b983;
  color: white;
}

.btn-danger:hover:not(:disabled) {
  background-color: #2d9d6f;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.btn-secondary {
  background-color: #42b983;
  color: white;
}

.btn-secondary:hover {
  background-color: #2d9d6f;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}
</style>
