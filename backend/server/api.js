import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8081', // ajuste se rodar no celular
});

export const getDuplas = async () => (await api.get('/duplas')).data;
export const addDupla = async (dupla) => (await api.post('/duplas', dupla)).data;
export const updateDupla = async (id, dupla) => (await api.put(`/duplas/${id}`, dupla)).data;
export const deleteDupla = async (id) => await api.delete(`/duplas/${id}`);
