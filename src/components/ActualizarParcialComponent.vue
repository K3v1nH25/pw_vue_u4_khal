<template>
  <section class="contenedor-principal">
    <h2>ACTUALIZAR PARCIALMENTE EL ESTUDIANTE</h2>
    
    <div class="formulario-card">
      <form @submit.prevent="actualizarParcial()" class="formulario">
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
          >
        </div>
        
        <div class="campo-grupo">
          <label for="apellido">Apellido:</label>
          <input 
            id="apellido"
            v-model="apellido" 
            type="text" 
          >
        </div>
        
        <button type="submit" class="btn-actualizar-parcial" :disabled="cargando">
          {{ cargando ? 'Actualizando...' : 'Actualizar' }}
        </button>
      </form>
      
      <div v-if="resultado" class="exito-card">
        <h3>✓ Estudiante actualizado parcialmente</h3>
        <div class="tabla-contenedor">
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
        <button @click="actualizarOtro()" class="btn-nuevo">Actualizar Otro</button>
      </div>
      
      <div v-if="error" class="error-mensaje">
        <p>{{ error }}</p>
      </div>
    </div>
  </section>
</template>

<script>
import { actualizarParcialFacade } from "../client/MatriculaClient.js";

export default {
  name: "ActualizarParcialComponent",
  data() {
    return {
      id: null,
      nombre: "",
      apellido: "",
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
        
        const res = await actualizarParcialFacade(this.id, body);
        this.resultado = res;
      } catch (err) {
        this.error = err.message || "Error al actualizar";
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
.contenedor-principal {
  padding: 40px 20px;
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

h2 {
  color: #1e293b;
  font-size: 1.8rem;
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
  border-color: #8b5cf6;
  background: white;
  box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.1);
}

.nota {
  font-size: 0.8rem;
  color: #64748b;
  margin: 0;
  font-style: italic;
}

.btn-actualizar-parcial {
  margin-top: 10px;
  padding: 16px;
  background: #8b5cf6; 
  color: white;
  border: none;
  border-radius: 14px;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 6px 20px rgba(139, 92, 246, 0.3);
}

.btn-actualizar-parcial:hover:not(:disabled) {
  background: #7c3aed;
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(139, 92, 246, 0.4);
}

.btn-actualizar-parcial:disabled {
  background: #cbd5e1;
  cursor: not-allowed;
}


.exito-card {
  margin-top: 30px;
  padding: 20px;
  background: #f5f3ff;
  border-radius: 15px;
  border: 1px solid #ddd6fe;
}

.exito-card h3 { color: #5b21b6; margin-bottom: 15px; }

.tabla-contenedor {
  overflow-x: auto;
  border-radius: 10px;
  background: white;
  border: 1px solid #e2e8f0;
  margin-bottom: 15px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  padding: 12px;
  font-size: 0.85rem;
  border-bottom: 1px solid #f1f5f9;
}

th { background: #f8fafc; color: #475569; }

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