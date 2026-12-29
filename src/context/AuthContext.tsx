import { createContext } from 'react';
import type { LoggedInUser } from '../types/profile';

export interface AuthContextValue {
    user: LoggedInUser | null;
    login: (user: LoggedInUser) => void;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
