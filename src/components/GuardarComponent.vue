<template>
  <section class="contenedor-principal">
    <h2>GUARDAR ESTUDIANTE</h2>
    
    <div class="formulario-card">
      <form @submit.prevent="guardar()" class="formulario">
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
        
        <button type="submit" class="btn-guardar" :disabled="cargando">
          {{ cargando ? 'Guardando...' : 'Guardar' }}
        </button>
      </form>
      
      <div v-if="resultado" class="exito-card">
        <h3>✓ Estudiante guardado exitosamente</h3>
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
        <button @click="guardarOtro()" class="btn-nuevo">Guardar Otro</button>
      </div>
      
      <div v-if="error" class="error-mensaje">
        <p>{{ error }}</p>
      </div>
    </div>
  </section>
</template>

<script>
import { guardarFacade } from "../client/MatriculaClient.js";

export default {
  name: "GuardarComponent",
  data() {
    return {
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
    async guardar() {
      try {
        if (!this.nombre || !this.apellido || !this.genero || !this.fechaNacimiento || !this.provincia) {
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
        
        const res = await guardarFacade(body);
        this.resultado = res;
      } catch (err) {
        this.error = "Error al conectar con el servidor";
        console.error(err);
      } finally {
        this.cargando = false;
      }
    },
    limpiar() {
      this.nombre = "";
      this.apellido = "";
      this.genero = "";
      this.fechaNacimiento = "";
      this.provincia = "";
      this.error = null;
    },
    guardarOtro() {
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
  padding-left: 5px;
}

input {
  padding: 14px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #f8fafc;
}

input:focus {
  outline: none;
  border-color: #3b82f6;
  background: white;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
}


.btn-guardar {
  margin-top: 10px;
  padding: 16px;
  background: #2563eb; 
  color: white;
  border: none;
  border-radius: 14px;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 6px 20px rgba(37, 99, 235, 0.3);
}

.btn-guardar:hover:not(:disabled) {
  background: #1d4ed8;
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(37, 99, 235, 0.4);
}

.btn-guardar:disabled {
  background: #94a3b8;
  cursor: not-allowed;
}


.exito-card {
  margin-top: 30px;
  padding: 20px;
  background: #f0fdf4;
  border-radius: 15px;
  border: 1px solid #bbf7d0;
}

.exito-card h3 { color: #166534; margin-bottom: 15px; }

.tabla-contenedor {
  overflow-x: auto;
  margin-bottom: 15px;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
}

table {
  width: 100%;
  border-collapse: collapse;
  background: white;
}

th, td {
  padding: 12px;
  font-size: 0.85rem;
  border-bottom: 1px solid #f1f5f9;
}

th { background: #f8fafc; color: #64748b; }

.btn-nuevo {
  background: #10b981; 
  color: white;
  padding: 10px 20px;
  border-radius: 10px;
  border: none;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.2);
}

.error-mensaje {
  margin-top: 15px;
  color: #dc2626;
  background: #fef2f2;
  padding: 10px;
  border-radius: 8px;
  font-size: 0.9rem;
}
</style>