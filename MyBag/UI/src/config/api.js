// Centralized API Base URL Configuration
// Falls back to empty string ('') for relative URL proxying via Nginx in Docker
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
