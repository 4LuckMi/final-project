import axios from "axios";
import { useAuthStore } from "../store/auth.store";
import Swal from "sweetalert2";

const api = axios.create({
    baseURL: `/api/v1`,
    timeout: 10000,
})

api.interceptors.request.use((config) => {
   const base = config.baseURL ?? "";
    const url = config.url ?? "";
 console.log(
        "➡ FINAL REQUEST:", base + url,
        "PARAMS:", config.params,
        "DATA:", config.data,
        "HEADERS:", config.headers,

    );    
      const isAuthEndpoint = url?.includes("/auth/login");
    if(!isAuthEndpoint) {
        const token = useAuthStore.getState().user?.token;
        if(token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
})

api.interceptors.response.use((response) => {
    return response;
}, (error) => {
    console.log("API ERROR: ", error.response?.data || error.message);
    if(error.response?.status === 401) {
        useAuthStore.getState().logout();
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Silahkan Kembali ke Login",
        })
    }
    return Promise.reject(error);
})

export default api;