// API Configuration
const isDevelopment = process.env.NODE_ENV === 'development';

// Use environment variable for API URL, fallback to localhost for development
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL 
  ? `${process.env.NEXT_PUBLIC_API_URL}/api`
  : isDevelopment 
    ? 'http://localhost:5000/api'
    : 'https://your-backend.onrender.com/api';

// Razorpay Configuration
export const RAZORPAY_KEY_ID = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_XXXXXXXXXXXX';

// App Configuration
export const APP_CONFIG = {
  name: 'E-Commerce Store',
  version: '1.0.0',
  apiUrl: API_BASE_URL,
  razorpayKey: RAZORPAY_KEY_ID,
};
