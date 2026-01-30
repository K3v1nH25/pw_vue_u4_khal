import axios from "axios";

const consultarTodos = async () => {
  const respuesta = await axios
    .get("http://localhost:8081/matricula/api/v1.0/estudiantes")
    .then(res => res.data);
  return respuesta;
};

const consultarPorId = async (id) => {
  const respuesta = axios
    .get(`http://localhost:8081/matricula/api/v1.0/estudiantes/${id}`)
    .then((respuesta) => respuesta.data);
  console.log(respuesta);
  return respuesta;
};

const guardar = async (body) => {
  const r = await axios
    .post("http://localhost:8081/matricula/api/v1.0/estudiantes", body)
    .then((r) => r.data);
  return r;
};

const actualizar = async (id, body) => {
  const r = axios
    .put(`http://localhost:8081/matricula/api/v1.0/estudiantes/${id}`, body, {
      headers: {
        "Content-Type": "application/json"
      }
    })
    .then((r) => r.data);
  console.log(r);
  return r;
};

const actualizarParcial = async (id, body) => {
  const r = axios
    .patch(`http://localhost:8081/matricula/api/v1.0/estudiantes/${id}`, body, {
      headers: {
        "Content-Type": "application/json"
      }
    })
    .then((r) => r.data);
  console.log(r);
  return r;
};

const borrar = (id) => {
  axios.delete(`http://localhost:8081/matricula/api/v1.0/estudiantes/${id}`).then(r => r.data);
}

export async function obtenerEstudiantesFacade() {
  try {
    // Es fundamental usar await aquí para recibir los datos reales
    const respuesta = await axios.get(API_URL);
    return respuesta.data; 
  } catch (error) {
    console.error("Error al consultar estudiantes:", error);
    throw error;
  }
}

export async function obtenerEstudiantePorIdFacade(id) {
  return await consultarPorId(id);
}

export async function guardarFacade(body) {
  return await guardar(body);
}

export async function actualizarFacade(id, body) {
  return await actualizar(id, body);
}

export async function actualizarParcialFacade(id, body) {
  return await actualizarParcial(id, body);
}

export async function borrarFacade(id) {
  return await borrar(id);
}