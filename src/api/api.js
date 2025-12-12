import axios from 'axios';

// Configure a URL base da API - Azure
const API_BASE_URL = 'https://localibrary-ercpgrhrdxhnf6cs.brazilsouth-01.azurewebsites.net';

// Instância do Axios com configurações padrão
const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 20000, // redes móveis do emulador podem ser mais lentas
    withCredentials: false, // evita envio de cookies/credenciais cross-domain
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor para adicionar token JWT (se necessário no futuro)
api.interceptors.request.use(
    (config) => {
        // const token = AsyncStorage.getItem('token');
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor para tratamento de erros
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            // Erro com resposta do servidor
            console.error('Erro da API:', error.response.data);
        } else if (error.request) {
            // Erro de rede
            console.error('Erro de rede:', error.request);
        } else {
            // Outro tipo de erro
            console.error('Erro:', error.message);
        }
        return Promise.reject(error);
    }
);

export default api;
export { API_BASE_URL };
