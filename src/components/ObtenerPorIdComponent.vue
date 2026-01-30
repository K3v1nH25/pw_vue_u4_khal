<template>
  <section class="contenedor-limpio">
    <h2>CONSULTAR ESTUDIANTE POR ID</h2>

    <div class="buscador-grupo">
      <input v-model="id" @keyup.enter="obtenerPorId()" />
      <button @click="obtenerPorId()" class="btn-buscar">Buscar</button>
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
  </section>
</template>

<script>
import { obtenerEstudiantePorIdFacade } from "../client/MatriculaClient.js";

export default {
  name: "ObtenerPorIdComponent",
  data() {
    return {
      id: null,
      estudiante: null,
      error: null,
      cargando: false,
    };
  },
  methods: {
    formatearFecha(fecha) {
      if (!fecha) return "";
      const date = new Date(fecha);
      return date.toLocaleDateString("es-ES");
    },
    async obtenerPorId() {
      try {
        if (!this.id) {
          this.error = "Por favor ingrese un ID";
          return;
        }
        this.cargando = true;
        this.error = null;
        this.estudiante = null;
        const res = await obtenerEstudiantePorIdFacade(this.id);
        this.estudiante = res;
      } catch (err) {
        this.error = "No se encontró el estudiante o error de conexión";
        this.estudiante = null;
      } finally {
        this.cargando = false;
      }
    },
  },
};
</script>

<style scoped>
.contenedor-limpio {
  padding: 40px;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

h2 {
  color: #1f2937;
  margin-bottom: 30px;
  font-size: 1.8rem;

}

.buscador-grupo {
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-bottom: 30px;
}

input {
  padding: 12px 20px;
  border-radius: 12px;
  border: 1px solid #d1d5db;
  width: 280px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

input:focus {
  outline: none;
  border-color: #10b981;
}

.btn-buscar {
  background: #10b981;
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 12px;
  font-weight: bold;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(16, 185, 129, 0.4);
}

.btn-buscar:hover {
  background: #059669;
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(16, 185, 129, 0.5);
}

.resultados {
  margin-top: 20px;
  background: white;
  padding: 20px;
  border-radius: 15px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 15px;
  text-align: left;
  border-bottom: 1px solid #f3f4f6;
}

th {
  background-color: #f9fafb;
  color: #6b7280;
  font-weight: 600;
}

.cargando {
  padding: 20px;
  color: #6b7280;
}
.error {
  color: #ef4444;
  background: #fef2f2;
  padding: 15px;
  border-radius: 10px;
  margin-top: 20px;
}
</style>
