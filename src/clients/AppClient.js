import axios from "axios";

const API_URL = "http://localhost:8080/matricula/api/v0.1/vehiculos";

const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

export const obtenerVehiculos = async (token) => {
    try {
        const response = await apiClient.get("/", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error al obtener los vehículos:", error);
        throw error;
    }
};

export const agregarVehiculo = async (vehiculo, token) => {
    try {
        const response = await apiClient.post("/", vehiculo, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error al agregar el vehículo:", error);
        throw error;
    }   
};