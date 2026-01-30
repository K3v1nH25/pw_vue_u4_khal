import axios from "axios";

// Definimos la URL base para no repetirla
const API_URL = 'http://localhost:8081/matricula/api/v1.0/estudiantes';

const consultarTodos = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error("Error al consultar todos:", error);
        throw error;
    }
}

const consultarPorId = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error al consultar por ID:", error);
    }
}

const guardar = async (body) => {
    try {
        const response = await axios.post(API_URL, body);
        return response.data;
    } catch (error) {
        console.error("Error al guardar:", error);
    }
}

const actualizar = async (id, body) => {
    try {
        const response = await axios.put(`${API_URL}/${id}`, body);
        return response.data;
    } catch (error) {
        console.error("Error al actualizar:", error);
    }
}

const borrar = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error al borrar:", error);
    }
}

// Fachadas (Exportadas para tus componentes)
export const consultarTodosFachada = async () => {
    return await consultarTodos();
}

export const guardarFachada = async (body) => {
    return await guardar(body);
}

export const borrarFachada = async (id) => {
    return await borrar(id);
}
