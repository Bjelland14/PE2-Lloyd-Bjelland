import { useState } from 'react';
import type { ReactNode } from 'react';
import { AuthContext } from './AuthContext';
import type { LoggedInUser } from '../types/profile';

const STORAGE_KEY = 'holidaze-user';

function getStoredUser(): LoggedInUser | null {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
}

export default function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<LoggedInUser | null>(getStoredUser);

    function login(newUser: LoggedInUser) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
        setUser(newUser);
    }

    function logout() {
        localStorage.removeItem(STORAGE_KEY);
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );

}