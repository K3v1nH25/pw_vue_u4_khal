<template>
  <section class="contenedor-principal">
    <h2>BORRAR ESTUDIANTE</h2>
    
    <div class="formulario-card">
      <div class="formulario">
        <div class="campo-grupo">
          <label for="id">ID del Estudiante:</label>
          <input 
            id="id"
            v-model="id" 
            type="number" 
            required
            @keyup.enter="borrar()"
          >
        </div>
        
        
        <button @click="borrar()" class="btn-eliminar" :disabled="cargando">
          {{ cargando ? 'Borrando...' : 'Eliminar' }}
        </button>
      </div>
      
      <div v-if="resultado" class="exito-card">
        <h3>✓ Estudiante eliminado exitosamente</h3>
        <div class="info-borrado">
          <p>Se ha removido el registro con ID: <strong>{{ id }}</strong></p>
        </div>
        <button @click="borrarOtro()" class="btn-nuevo">Borrar Otro</button>
      </div>
      
      <div v-if="error" class="error-mensaje">
        <p>{{ error }}</p>
      </div>
    </div>
  </section>
</template>

<script>
import { borrarFacade } from "../client/MatriculaClient.js";

export default {
  name: "BorrarComponent",
  data() {
    return {
      id: null,
      resultado: null,
      error: null,
      cargando: false
    };
  },
  methods: {
    async borrar() {
      try {
        if (!this.id) {
          this.error = "Por favor ingrese el ID del estudiante";
          return;
        }
        this.cargando = true;
        this.error = null;
        
        const res = await borrarFacade(this.id);
        
        this.resultado = res || true;
      } catch (err) {
        this.error = "No se pudo eliminar. Verifique si el ID existe.";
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
.contenedor-principal {
  padding: 40px 20px;
  max-width: 500px;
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
  padding: 35px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.formulario {
  display: flex;
  flex-direction: column;
  gap: 15px;
  text-align: left;
}

.campo-grupo {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

label {
  font-weight: 600;
  color: #475569;
  font-size: 0.95rem;
  padding-left: 5px;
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
  border-color: #ef4444; 
  background: white;
  box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1);
}

.advertencia {
  font-size: 0.85rem;
  color: #dc2626;
  margin: 10px 0;
  font-weight: 500;
  text-align: center;
}


.btn-eliminar {
  padding: 16px;
  background: #ef4444; 
  color: white;
  border: none;
  border-radius: 14px; 
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;

  box-shadow: 0 6px 20px rgba(239, 68, 68, 0.3);
}

.btn-eliminar:hover:not(:disabled) {
  background: #dc2626;
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(239, 68, 68, 0.4);
}

.btn-eliminar:disabled {
  background: #fca5a5;
  cursor: not-allowed;
}

.exito-card {
  margin-top: 25px;
  padding: 20px;
  background: #fff1f2;
  border-radius: 15px;
  border: 1px solid #fecdd3;
}

.exito-card h3 { color: #9f1239; margin-bottom: 10px; }

.info-borrado {
  background: white;
  padding: 10px;
  border-radius: 10px;
  margin-bottom: 15px;
  color: #4b5563;
}

.btn-nuevo {
  background: #64748b;
  color: white;
  padding: 10px 20px;
  border-radius: 10px;
  border: none;
  font-weight: 600;
  cursor: pointer;
}

.error-mensaje {
  margin-top: 15px;
  color: #b91c1c;
  background: #fef2f2;
  padding: 12px;
  border-radius: 10px;
  font-size: 0.9rem;
}
</style>