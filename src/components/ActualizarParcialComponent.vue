<template>
  <nav></nav>
  <header></header>
  <section class="contenedor">
    <h2>Actualizar Estudiante (Parcial)</h2>
    
    <div class="botones-principal">
      <button v-on:click="toggleFormulario()" class="btn-primary">
        {{ mostrarFormulario ? 'Ocultar Formulario' : 'Actualizar Parcial' }}
      </button>
    </div>
    
    <div v-if="mostrarFormulario" class="formulario-contenedor">
      <form @submit.prevent="actualizarParcial()" class="formulario">
        <div class="campo-grupo">
          <label for="id">ID del Estudiante:</label>
          <input 
            id="id"
            v-model="id" 
            type="number" 
            placeholder="ID del estudiante"
            required
          >
        </div>
        
        <div class="campo-grupo">
          <label for="nombre">Nombre (Opcional):</label>
          <input 
            id="nombre"
            v-model="nombre" 
            type="text" 
            placeholder="Nuevo nombre"
          >
        </div>
        
        <div class="campo-grupo">
          <label for="apellido">Apellido (Opcional):</label>
          <input 
            id="apellido"
            v-model="apellido" 
            type="text" 
            placeholder="Nuevo apellido"
          >
        </div>
        
        <p class="nota">* Al menos uno de los campos debe ser completado</p>
        
        <button type="submit" class="btn-success" :disabled="cargando">
          {{ cargando ? 'Actualizando...' : 'Actualizar' }}
        </button>
        <button type="button" @click="limpiar()" class="btn-secondary">Limpiar</button>
      </form>
      
      <div v-if="resultado" class="exito">
        <h3>✓ Estudiante actualizado parcialmente</h3>
        <div class="resultados">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th v-if="resultado.nombre">Nombre</th>
                <th v-if="resultado.apellido">Apellido</th>
                <th v-if="resultado.genero">Género</th>
                <th v-if="resultado.fechaNacimiento">Fecha Nacimiento</th>
                <th v-if="resultado.provincia">Provincia</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{{ resultado.id }}</td>
                <td v-if="resultado.nombre">{{ resultado.nombre }}</td>
                <td v-if="resultado.apellido">{{ resultado.apellido }}</td>
                <td v-if="resultado.genero">{{ resultado.genero }}</td>
                <td v-if="resultado.fechaNacimiento">{{ formatearFecha(resultado.fechaNacimiento) }}</td>
                <td v-if="resultado.provincia">{{ resultado.provincia }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <button v-on:click="actualizarOtro()" class="btn-primary">Actualizar Otro</button>
      </div>
      
      <div v-if="error" class="error">
        <p>{{ error }}</p>
      </div>
    </div>
  </section>
  <footer></footer>
</template>

<script>
import { actualizarParcialFacade } from "../client/MatriculaClient.js";
import { obtenerTokenFacade } from "../client/oauth.js";

export default {
  name: "ActualizarParcialComponent",
  data() {
    return {
      id: null,
      nombre: "",
      apellido: "",
      resultado: null,
      error: null,
      mostrarFormulario: false,
      cargando: false,
      token: null
    };
  },
  mounted() {
    console.log("mounted: ActualizarParcialComponent");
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
    formatearFecha(fecha) {
      if (!fecha) return '';
      const date = new Date(fecha);
      return date.toLocaleDateString('es-ES');
    },
    toggleFormulario() {
      this.mostrarFormulario = !this.mostrarFormulario;
      if (!this.mostrarFormulario) {
        this.limpiar();
      }
    },
    async actualizarParcial() {
      try {
        if (!this.id) {
          this.error = "Por favor ingrese el ID del estudiante";
          return;
        }
        if (!this.nombre && !this.apellido) {
          this.error = "Por favor ingrese al menos un campo a actualizar";
          return;
        }
        this.cargando = true;
        this.error = null;
        const body = {};
        if (this.nombre) body.nombre = this.nombre;
        if (this.apellido) body.apellido = this.apellido;
        
        const res = await actualizarParcialFacade(this.id, body, this.token);
        this.resultado = res;
        console.log(res);
      } catch (err) {
        this.error = err.message || "Error al actualizar";
        console.error(err);
      } finally {
        this.cargando = false;
      }
    },
    limpiar() {
      this.id = null;
      this.nombre = "";
      this.apellido = "";
      this.error = null;
    },
    actualizarOtro() {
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

.nota {
  font-size: 12px;
  color: #666;
  margin: 10px 0;
  font-style: italic;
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

.resultados {
  margin: 15px 0;
  padding: 15px;
  background-color: white;
  border-radius: 4px;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin: 0;
}

th, td {
  border: 1px solid #ddd;
  padding: 12px;
  text-align: left;
}

th {
  background-color: #f2f2f2;
  font-weight: bold;
}

tr:hover {
  background-color: #f9f9f9;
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

.btn-success {
  background-color: #42b983;
  color: white;
}

.btn-success:hover:not(:disabled) {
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
