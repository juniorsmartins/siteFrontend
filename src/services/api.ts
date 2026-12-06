import axios from "axios";

export const api = axios.create({
    baseURL: "http://localhost:3333",
    timeout: 10000,
    headers: {
        Accept: 'application/json'
    }
})

export const sendMessage = async (data: any) => {

    try {
        const response = await api.post('/api/v1/contacts', data)
        return response.data

    } catch (error) {
        console.error("Error al enviar mensaje:", error)
        throw error
    }
}