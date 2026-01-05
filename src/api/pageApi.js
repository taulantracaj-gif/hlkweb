import axios from 'axios';

//const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://localhost:7261';
const API_BASE_URL = '';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getCategory = async () => {
    try {
        const response = await apiClient.get('/api/Pages/category');
        return response.data;
    } catch (error) {
        console.error('API call failed:', error);
        throw error; 
    }
};
export const getCategoryById = async (id) => {
    try {
        const response = await apiClient.get('/api/Pages/category/' + id);
        return response.data; 
    } catch (error) {
        console.error('API call failed:', error);
        throw error;
    }
};


export const getProducts = async () => {
    try {
        const response = await apiClient.get('/api/Pages/Product');
        return response.data;
    } catch (error) {
        console.error('API call failed:', error);
        throw error; 
    }
};
export const getProductById = async (id) => {
    try {
        const response = await apiClient.get('/api/Pages/Product/' + id);
        return response.data; 
    } catch (error) {
        console.error('API call failed:', error);
        throw error;
    }
};

