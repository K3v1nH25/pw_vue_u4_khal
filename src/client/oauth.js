import axios from "axios";

const obtenerToken = async () => {
  const body = { 
    username: "admin", 
    password: "1234admin!"
  };
  const respuesta = await axios.post("http://localhost:8082/auth/token", body);
  return respuesta.data.accessToken;
};

export async function obtenerTokenFacade() {
  return await obtenerToken();
}
