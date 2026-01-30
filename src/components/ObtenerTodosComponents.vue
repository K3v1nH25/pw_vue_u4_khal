<template>
  <nav></nav>
  <header></header>
  <section class="contenedor">
    <h2>Obtener Todos los Estudiantes</h2>
    
    <div v-if="cargando" class="cargando">
      <p>Cargando datos...</p>
    </div>
      
      <div v-if="estudiantes.length > 0" class="resultados">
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
            <tr v-for="estudiante in estudiantes" :key="estudiante.id">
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
        <p>Error: {{ error }}</p>
      </div>
    </section>
  <footer></footer>
</template>

<script>
import { obtenerEstudiantesFacade } from "../client/MatriculaClient.js";

export default {
  name: "ObtenerTodosComponent",
  data() {
    return {
      estudiantes: [],
      cargando: false,
      error: null
    };
  },
  mounted() {
    this.obtenerTodos();
  },
  methods: {
    async obtenerTodos() {
      try {
        this.cargando = true;
        // Llamamos a la función correcta definida en el Facade
        this.estudiantes = await obtenerEstudiantesFacade(); 
      } catch (err) {
        this.error = "No se pudieron cargar los datos.";
      } finally {
        this.cargando = false;
      }
    },
    formatearFecha(fecha) {
      if (!fecha) return '';
      return new Date(fecha).toLocaleDateString('es-ES');
    }
  }
};
</script>

<style scoped>
.contenedor {
  padding: 20px;
  max-width: 900px;
  margin: 0 auto;
}

.cargando {
  text-align: center;
  padding: 40px;
  color: #666;
  font-size: 16px;
}

.resultados {
  margin-top: 20px;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
  overflow-x: auto;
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

.error {
  color: red;
  padding: 15px;
  border: 1px solid red;
  background-color: #ffebee;
  border-radius: 4px;
  margin-top: 10px;
  text-align: center;
}

.error p {
  margin: 0 0 10px 0;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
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

button {
  padding: 10px 20px;
  cursor: pointer;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  transition: all 0.3s;
}

.btn-refresh {
  background-color: #2196F3;
  color: white;
  margin-bottom: 15px;
}

.btn-refresh:hover {
  background-color: #0b7dda;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.btn-retry {
  background-color: #4CAF50;
  color: white;
  margin-top: 10px;
}

.btn-retry:hover {
  background-color: #45a049;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}
</style>
