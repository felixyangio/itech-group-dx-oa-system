import axios from "axios";
import { useAuthStore } from "@/stores/auth";

class Http {
  constructor() {
    this.instance = axios.create({
      baseURL: import.meta.env.VITE_BASE_URL,
      timeout: 6000,
    });

    this.instance.interceptors.request.use((config) => {
      const authStore = useAuthStore();
      const token = authStore.token;
      if (token) {
        config.headers.Authorization = "JWT " + token;
      }
      return config;
    });
  }

  _handleError(err) {
    if (err.response) {
      return err.response.data?.detail || "Request failed";
    }
    if (err.code === "ECONNABORTED") {
      return "Request timed out, please check the network connection";
    }
    return "Unable to connect to the server, please try again later";
  }

  post(path, data) {
    return new Promise(async (resolve, reject) => {
      try {
        let result = await this.instance.post(path, data);
        resolve(result.data);
      } catch (err) {
        reject(this._handleError(err));
      }
    });
  }

  get(path, params) {
    return new Promise(async (resolve, reject) => {
      try {
        let result = await this.instance.get(path, { params });
        resolve(result.data);
      } catch (err) {
        reject(this._handleError(err));
      }
    });
  }

  put(path, data) {
    return new Promise(async (resolve, reject) => {
      try {
        let result = await this.instance.put(path, data);
        resolve(result.data);
      } catch (err) {
        reject(this._handleError(err));
      }
    });
  }

  delete(path) {
    return new Promise(async (resolve, reject) => {
      try {
        let result = await this.instance.delete(path);
        resolve(result);
      } catch (err) {
        reject(this._handleError(err));
      }
    });
  }

  downloadFile(path, params) {
    return new Promise(async (resolve, reject) => {
      try {
        let result = await this.instance.get(path, {
          params,
          responseType: "blob",
        });
        resolve(result);
      } catch (err) {
        reject(this._handleError(err));
      }
    });
  }
}

export default new Http();
