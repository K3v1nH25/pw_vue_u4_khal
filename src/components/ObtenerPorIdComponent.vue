<template>
  <nav></nav>
  <header></header>
  <section class="contenedor">
    <h2>Obtener Estudiante por ID</h2>
    
    <div class="botones-principal">
      <button v-on:click="toggleFormulario()" class="btn-primary">
        {{ mostrarFormulario ? 'Ocultar Formulario' : 'Consultar Por ID' }}
      </button>
    </div>
    
    <div v-if="mostrarFormulario" class="formulario-contenedor">
      <div class="formulario">
        <input 
          v-model="id" 
          type="number" 
          placeholder="Ingrese el ID del estudiante"
          @keyup.enter="obtenerPorId()"
        >
        <button v-on:click="obtenerPorId()" class="btn-success">Buscar</button>
      </div>
      
      <div v-if="cargando" class="cargando">
        <p>Buscando...</p>
      </div>
      
      <div v-if="estudiante" class="resultados">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Género</th>
              <th>Fecha Nacimiento</th>
              <th>Provincia</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{{ estudiante.id }}</td>
              <td>{{ estudiante.nombre }}</td>
              <td>{{ estudiante.apellido }}</td>
              <td>{{ estudiante.genero }}</td>
              <td>{{ formatearFecha(estudiante.fechaNacimiento) }}</td>
              <td>{{ estudiante.provincia }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div v-if="error" class="error">
        <p>{{ error }}</p>
      </div>
    </div>
  </section>
  <footer></footer>
</template>

<script>
import { obtenerEstudiantePorIdFacade } from "../client/MatriculaClient.js";
import { obtenerTokenFacade } from "../client/oauth.js";

export default {
  name: "ObtenerPorIdComponent",
  data() {
    return {
      id: null,
      estudiante: null,
      error: null,
      mostrarFormulario: false,
      cargando: false,
      token: null
    };
  },
  mounted() {
    console.log("mounted: ObtenerPorIdComponent");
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
    async obtenerPorId() {
      try {
        if (!this.id) {
          this.error = "Por favor ingrese un ID";
          return;
        }
        this.cargando = true;
        this.error = null;
        const res = await obtenerEstudiantePorIdFacade(this.id, this.token);
        this.estudiante = res;
        console.log(res);
      } catch (err) {
        this.error = err.message || "Error al consultar";
        this.estudiante = null;
        console.error(err);
      } finally {
        this.cargando = false;
      }
    },
    limpiar() {
      this.id = null;
      this.estudiante = null;
      this.error = null;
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
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
}

input {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  width: 250px;
  font-size: 14px;
}

input:focus {
  outline: none;
  border-color: #2196F3;
  box-shadow: 0 0 5px rgba(33, 150, 243, 0.3);
}

.cargando {
  text-align: center;
  padding: 20px;
  color: #666;
}

.resultados {
  margin-top: 20px;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
  overflow-x: auto;
  animation: slideDown 0.3s ease-in-out;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 0;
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
  transition: all 0.3s;
}

.btn-primary {
  background-color: #42b983;
  color: white;
}

.btn-primary:hover {
  background-color: #2d9d6f;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.btn-success {
  background-color: #42b983;
  color: white;
}

.btn-success:hover {
  background-color: #2d9d6f;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}
</style>
