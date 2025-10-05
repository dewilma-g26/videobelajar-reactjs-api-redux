import axios from "axios";

const BASE_URL =
  process.env.REACT_APP_API_URL ||
  "https://68cf9d35ec1a5ff3382503e9.mockapi.io/api/v1";

export const fetchProducts = async () => {
  const response = await axios.get(`${BASE_URL}/products`);
  return response.data;
};

export const createProduct = async (product) => {
  const response = await axios.post(`${BASE_URL}/products`, product);
  return response.data;
};

export const editProduct = async (id, product) => {
  const response = await axios.put(`${BASE_URL}/products/${id}`, product);
  return response.data;
};

export const removeProduct = async (id) => {
  await axios.delete(`${BASE_URL}/products/${id}`);
  return id; 
};