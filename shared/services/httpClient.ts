import axios, { InternalAxiosRequestConfig } from "axios";
import { ENV } from "../config/env";

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  skipAuth?: boolean;
}

export const httpClient = axios.create({
  baseURL: ENV.BASE_URL,
  timeout: 5000,
  // axios por defecto manera el content-type, por ello no se especifica
  headers: {
    Accept: "application/json",
  },
});

// el cliente por defecto siempre incluye el token de autenticacion a menos que se indique lo contrario con skipAuth (para APIS publicas)
httpClient.interceptors.request.use((config: CustomAxiosRequestConfig) => {
  let token: string | null = null;

  if (typeof window !== "undefined") {
    token = localStorage.getItem("token");
  }

  if (token && !config.skipAuth) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }

  return config;
});
