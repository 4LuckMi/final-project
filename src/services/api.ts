import axios from "axios";
import { BASE_URL } from "../utils/constans-api";

const api = axios.create({
    baseURL: `/api/v1`,
    timeout: 10000,
})

api.interceptors.request.use((config) => {
   const base = config.baseURL ?? "";
    const url = config.url ?? "";
    console.log("➡ FINAL REQUEST:", base + url, "PARAMS:", config.params);    const token = localStorage.getItem('token');
    if(token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
})

api.interceptors.response.use((response) => {
    return response;
}, (error) => {
    console.log("API ERROR: ", error.response?.data || error.message);
    return Promise.reject(error);
})

export default api;