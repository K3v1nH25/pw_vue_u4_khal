import axios from "axios";

class AutorizacionClient {
  constructor() {
    // Ajusta esta URL a tu endpoint de login 
    this.urlBase = "http://localhost:8081/matricula/api/v1.0/auth";
  }

  // Método estandarizado para obtener el token
  async generarToken(usuario, password) {
    const body = {
      username: usuario,
      password: password
    };

    const respuesta = await axios
      .post(`${this.urlBase}/generar`, body) // Ajusta el path /generar según tu API
      .then((res) => res.data);
    
    return respuesta;
  }
}

export const autorizacionClient = new AutorizacionClient();