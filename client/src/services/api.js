import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api"
});

// добавляем токен ко всем запросам
api.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// безопасное получение пользователя из JWT
export function getUser() {

    const token = localStorage.getItem("token");

    if (!token) return null;

    try {

        const payload = JSON.parse(
            atob(token.split(".")[1])
        );

        return payload;

    } catch (e) {
        return null;
    }
}

// выход из системы (очень полезно для CRM)
export function logout() {
    localStorage.removeItem("token");
    window.location.href = "/Login";
}

export default api;