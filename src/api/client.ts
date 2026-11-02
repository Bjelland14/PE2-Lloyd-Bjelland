const API_BASE_URL = 'https://v2.api.noroff.dev';
const API_KEY = import.meta.env.VITE_API_KEY;

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';

interface RequestOptions {
    method?: Method;
    body?: unknown;
    token?: string | null;
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const { method = 'GET', body, token } = options;
    
    const headers: Record<string, string> = { 
        'Content-Type': 'application/json',
    };

    if (API_KEY) {
        headers['X-Noroff-API-Key'] = API_KEY;
    }

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
    });

    if (response.status === 204) {
        return undefined as T;
    }

    const json = await response.json();

    if (!response.ok) {
        throw new Error(json.errors?.[0]?.message ?? 'Something went wrong. Please try again.');
    }

    return json.data;
}