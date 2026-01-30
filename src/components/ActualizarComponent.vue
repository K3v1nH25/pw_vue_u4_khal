<template>
  <section class="contenedor-principal">
    <h2>ACTUALIZAR ESTUDIANTE</h2>
    
    <div class="formulario-card">
      <form @submit.prevent="actualizar()" class="formulario">
        <div class="campo-grupo">
          <label for="id">ID del Estudiante:</label>
          <input 
            id="id"
            v-model="id" 
            type="number" 
            required
          >
        </div>
        
        <div class="campo-grupo">
          <label for="nombre">Nombre:</label>
          <input 
            id="nombre"
            v-model="nombre" 
            type="text" 
            required
          >
        </div>
        
        <div class="campo-grupo">
          <label for="apellido">Apellido:</label>
          <input 
            id="apellido"
            v-model="apellido" 
            type="text" 
            required
          >
        </div>

        <div class="campo-grupo">
          <label for="genero">Género:</label>
          <input 
            id="genero"
            v-model="genero" 
            type="text" 
            required
          >
        </div>

        <div class="campo-grupo">
          <label for="fechaNacimiento">Fecha Nacimiento:</label>
          <input 
            id="fechaNacimiento"
            v-model="fechaNacimiento" 
            type="date"
            required
          >
        </div>

        <div class="campo-grupo">
          <label for="provincia">Provincia:</label>
          <input 
            id="provincia"
            v-model="provincia" 
            type="text" 
            required
          >
        </div>
        
        <button type="submit" class="btn-actualizar" :disabled="cargando">
          {{ cargando ? 'Actualizando...' : 'Actualizar' }}
        </button>
      </form>
      
      <div v-if="resultado" class="exito-card">
        <h3>✓ Estudiante actualizado exitosamente</h3>
        <div class="tabla-contenedor">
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
                <td>{{ resultado.id }}</td>
                <td>{{ resultado.nombre }}</td>
                <td>{{ resultado.apellido }}</td>
                <td>{{ resultado.genero }}</td>
                <td>{{ formatearFecha(resultado.fechaNacimiento) }}</td>
                <td>{{ resultado.provincia }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <button @click="actualizarOtro()" class="btn-nuevo">Actualizar Otro</button>
      </div>
      
      <div v-if="error" class="error-mensaje">
        <p>{{ error }}</p>
      </div>
    </div>
  </section>
</template>

<script>
import { actualizarFacade } from "../client/MatriculaClient.js";

export default {
  name: "ActualizarComponent",
  data() {
    return {
      id: null,
      nombre: "",
      apellido: "",
      genero: "",
      fechaNacimiento: "",
      provincia: "",
      resultado: null,
      error: null,
      cargando: false
    };
  },
  methods: {
    formatearFecha(fecha) {
      if (!fecha) return '';
      const date = new Date(fecha);
      return date.toLocaleDateString('es-ES');
    },
    async actualizar() {
      try {
        if (!this.id || !this.nombre || !this.apellido || !this.genero || !this.fechaNacimiento || !this.provincia) {
          this.error = "Por favor complete todos los campos";
          return;
        }
        this.cargando = true;
        this.error = null;
        
        const body = {
          nombre: this.nombre,
          apellido: this.apellido,
          genero: this.genero,
          fechaNacimiento: this.fechaNacimiento + "T00:00:00",
          provincia: this.provincia
        };
        
        const res = await actualizarFacade(this.id, body);
        this.resultado = res;
      } catch (err) {
        this.error = "No se pudo actualizar. Verifique el ID o el servidor.";
        console.error(err);
      } finally {
        this.cargando = false;
      }
    },
    limpiar() {
      this.id = null;
      this.nombre = "";
      this.apellido = "";
      this.genero = "";
      this.fechaNacimiento = "";
      this.provincia = "";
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
.contenedor-principal {
  padding: 40px 20px;
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

h2 {
  color: #1e293b;
  font-size: 2rem;
  margin-bottom: 30px;
  font-weight: 700;
}

.formulario-card {
  background: white;
  padding: 30px;
  border-radius: 20px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.formulario {
  display: flex;
  flex-direction: column;
  gap: 20px;
  text-align: left;
}

.campo-grupo {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

label {
  font-weight: 600;
  color: #475569;
  font-size: 0.9rem;
}

input {
  padding: 14px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  font-size: 1rem;
  background: #f8fafc;
  transition: all 0.3s ease;
}

input:focus {
  outline: none;
  border-color: #f59e0b;
  background: white;
  box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.1);
}


.btn-actualizar {
  margin-top: 10px;
  padding: 16px;
  background: #f59e0b; 
  color: white;
  border: none;
  border-radius: 14px;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 6px 20px rgba(245, 158, 11, 0.3);
}

.btn-actualizar:hover:not(:disabled) {
  background: #d97706;
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(245, 158, 11, 0.4);
}

.btn-actualizar:disabled {
  background: #cbd5e1;
  cursor: not-allowed;
}

.exito-card {
  margin-top: 30px;
  padding: 20px;
  background: #fffbeb;
  border-radius: 15px;
  border: 1px solid #fef3c7;
}

.exito-card h3 { color: #92400e; margin-bottom: 15px; }

.tabla-contenedor {
  overflow-x: auto;
  border-radius: 10px;
  background: white;
  border: 1px solid #fde68a;
  margin-bottom: 15px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  padding: 12px;
  font-size: 0.85rem;
  border-bottom: 1px solid #fff7ed;
}

th { background: #fffaf0; color: #b45309; }

.btn-nuevo {
  background: #3b82f6;
  color: white;
  padding: 10px 20px;
  border-radius: 10px;
  border: none;
  font-weight: 600;
  cursor: pointer;
}

.error-mensaje {
  margin-top: 15px;
  color: #dc2626;
  background: #fef2f2;
  padding: 10px;
  border-radius: 8px;
}
</style>