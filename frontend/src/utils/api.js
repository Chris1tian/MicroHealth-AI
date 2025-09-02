import axios from 'axios';

const API_URL = 'http://localhost:5000/api'; // Adjust the URL according to your backend setup

// Set up axios instance
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Function to register a new user
export const registerUser = async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
};

// Function to login a user
export const loginUser = async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
};

// Function to fetch user dashboard data
export const fetchUserDashboard = async (token) => {
    const response = await api.get('/user/dashboard', {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

// Function to initiate a payment
export const initiatePayment = async (paymentData, token) => {
    const response = await api.post('/payment/initiate', paymentData, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

// Function to fetch payment history
export const fetchPaymentHistory = async (token) => {
    const response = await api.get('/payment/history', {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};