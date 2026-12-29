import type { Media } from './venue';

export interface Profile {
    name: string;
    email: string;
    bio: string | null;
    avatar: Media | null;
    banner: Media | null;
    venueManager: boolean;
}

export interface LoggedInUser extends Profile {
    accessToken: string;
}

export interface RegisterData {
    name: string;
    email: string;
    password: string;
    venueManager: boolean;
}

export interface LoginData {
    email: string;
    password: string;
}
