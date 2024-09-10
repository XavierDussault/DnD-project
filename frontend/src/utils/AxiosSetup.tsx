import axios from "axios";
import { getAuth } from "firebase/auth";

const VITE_API_ORIGIN = import.meta.env.VITE_API_ORIGIN as string;

export interface CustomCookies {
  referrer: string;
}

const axiosInstance = axios.create({
  baseURL: VITE_API_ORIGIN,
});

axiosInstance.interceptors.request.use(
  async (config) => {
    const auth = getAuth();
    const token = await auth.currentUser?.getIdToken();
    if (token) {
      config.headers.setAuthorization(`Bearer ${token}`);
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export default axiosInstance;
