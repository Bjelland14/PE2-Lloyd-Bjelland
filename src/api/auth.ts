import { apiRequest } from './client';
import type { LoggedInUser, LoginData, Profile, RegisterData } from '../types/profile';

export function registerUser(data: RegisterData){
    return apiRequest<Profile>('/auth/register', { method: 'POST' , body: data });
}

export function loginUser(data: LoginData) {
    return apiRequest<LoggedInUser>('/auth/login?_holidaze=true', { method: 'POST' , body: data });
}