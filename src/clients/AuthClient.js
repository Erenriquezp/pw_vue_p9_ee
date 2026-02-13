import axios from "axios";

const AUTH_URL = "http://localhost:8082/auth/token/";

export const obtenerToken = async (user, password) => {
    try {
        const response = await axios.get(AUTH_URL, {
            params: { user, password },
        });
        return response.data.accessToken;
    } catch (error) {
        console.error("Error al obtener el token:", error);
        throw error;
    }
};

