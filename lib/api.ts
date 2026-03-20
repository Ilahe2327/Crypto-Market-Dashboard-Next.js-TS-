import axios from "axios";
const api = axios.create({
    baseURL: 'https://api.coingecko.com/api/v3',
    timeout: 10000,
    headers: {
        "Content-Type": 'application/json',
        'x-cg-demo-api-key': process.env.NEXT_PUBLIC_COINGECKO_API_KEY
    }
})

api.interceptors.response.use(
    response => response,
    error => {
        console.log('xeta geldi', error.response?.status)
        return Promise.reject(error)
    }
)

export default api