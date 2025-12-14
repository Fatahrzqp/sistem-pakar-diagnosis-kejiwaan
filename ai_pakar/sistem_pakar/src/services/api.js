import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost/SistemCerdas/ai_pakar/api/", 
  headers: {  
    "Content-Type": "application/json",
  },
});

export default api;