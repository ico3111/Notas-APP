import axios from "axios";

const API_URL = "http://localhost:8081/notas";

export const fetchNotas = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addNota = async (nota: { titulo: string; texto: string }) => {
  const response = await axios.post(API_URL, nota);
  return response.data;
};
