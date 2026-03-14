import axios from "axios";

const API_URL = "http://localhost:8080/api/flash-sale";

export const getProducts = () => {
  return axios.get(`${API_URL}/products`);
};

export const orderFlashSale = (data) => {
  return axios.post(`${API_URL}/order`, data);
};