// src/services/api.js
import axios from 'axios';

// 1. Criamos a "ponte" (instância do axios)
// 2. Definimos o endereço base da nossa API do backend
// (Verifica se o teu backend está mesmo a rodar na porta 4000!)
const api = axios.create({
  baseURL: 'http://localhost:4000'
});

// 3. Exportamos a 'api' para que as nossas páginas a possam usar
export default api;