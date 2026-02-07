import axios from "axios";

export const BASE_URL = "http://localhost:8000";

const api = axios.create({
    baseURL: BASE_URL,
});

export const predict = async (endpoint, data, isImage = false) => {
    const config = isImage
        ? { headers: { "Content-Type": "multipart/form-data" } }
        : { headers: { "Content-Type": "application/json" } };

    return api.post(endpoint, data, config);
};

export default api;
