import axios from "axios";

const TOKEN = "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpc3MiOiJtYXRyaWN1bGEtYXV0aCIsInN1YiI6ImtldmluIiwiZ3JvdXBzIjpbImFkbWluIl0sImlhdCI6MTc3MDI0ODE3OCwiZXhwIjoxNzcwMjUxNzc4LCJqdGkiOiIxNDIyZWZjOC1lNDM0LTQzZDYtYTE1MS0yNTUyOTYzOWViODAifQ.X5XDPAedNg49dWMUUiTNBYmWHPiBN46nlKRaMD6PrQkipJw41jhXgjkSXRtQgw-NEZBx575kDgEHHUDnsHZt45hMeMsBLLcJoHwTIBLbpHoyHcFGEsR0hWrlzrXoFMvCadYJKWdfv_Mwhdnd0lpca4EEAy_U5zt5xuUM-J6VLcZmmn1ifdwtIvLFMD2CEuLCSX2lDDVpnVM21HtUlM5JnEc3K7ajsdoyHcTjSZgFyRKOUVb7jcLOBmbShiovpTfgajbK2zNEBh2uGnoXddfTxAKIFMnFvnx3nAWwCujS-15Yo4a54BKHS5vYYTTYNNALZ7ve0jK4Dff5Pq8VG0Yxtg";

const URL = 'http://localhost:8081/matricula/api/v1.0/estudiantes'
 
const consultarTodos = async () => {
    const data = axios.get(URL, { headers: { Authorization: `Bearer ${TOKEN}` } })
        .then(r => r.data);
    console.log(data);
    return data;
 
}
 
const consultarPorId = async (id) => {
    const data = axios.get(`${URL}/${id}`, { headers: { Authorization: `Bearer ${TOKEN}` } })
        .then(r => r.data);
    console.log(data);
    return data;
}
 
const guardar = async (body) => {
 
    const data = axios.post(URL, body, { headers: { Authorization: `Bearer ${TOKEN}` } })
        .then(r => r.data);
    console.log(data);
    return data;
}
 
const actualizar = async (id, body) => {
    const response = await axios.put(`${URL}/${id}`, body, { headers: { Authorization: `Bearer ${TOKEN}` } });
    console.log('Respuesta de actualizar:', response);
    return response.data || { success: true };
}
 
const actualizarParcial = async (id, body) => {
    const response = await axios.patch(`${URL}/${id}`, body, { headers: { Authorization: `Bearer ${TOKEN}` } });
    console.log('Respuesta de actualizarParcial:', response);
    return response.data || { success: true };
}
 
const borrar = async (id) => {
    const response = await axios.delete(`${URL}/${id}`, { headers: { Authorization: `Bearer ${TOKEN}` } });
    console.log('Respuesta de borrar:', response);
    return response.data || { success: true };
}
 
 
//Fachada
 
export const consultarTodosFachada = async () => {
    return await consultarTodos();
}
 
export const consultarPorIdFachada = async (id) => {
    return await consultarPorId(id);
}
 
export const guardarFachada = async (body) => {
    return await guardar(body);
}
 
export const actualizarFachada = async (id, body) => {
    return await actualizar(id, body);
}
 
export const actualizarParcialFachada = async (id, body) => {
    return await actualizarParcial(id, body);
}
 
export const borrarFachada = async (id) => {
    await borrar(id);
}
 