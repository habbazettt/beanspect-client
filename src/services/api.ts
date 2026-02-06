import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export interface PredictionResponse {
    prediction: {
        species: string;
        confidence: number;
        all_predictions: {
            class: string;
            confidence: number;
        }[];
    };
    origin?: {
        id: number;
        species: string;
        common_name: string;
        scientific_name: string;
        country: string;
        region: string;
        latitude: number;
        longitude: number;
        description: string;
        taste_profile: string;
        caffeine_level: string;
        altitude: string;
        image_url: string;
    };
}

export const analyzeImage = async (file: File): Promise<PredictionResponse> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post<PredictionResponse>('/analyze', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export const getOrigins = async () => {
    const response = await api.get('/origins');
    return response.data;
};
