import { apiRequest } from './client';
import type { Booking } from '../types/booking';
import type { Profile } from '../types/profile';

export function getProfileBookings(name: string, token: string) {
    return apiRequest<Booking[]>(`/holidaze/profiles/${name}/bookings?_venue=true`, { token });
}

export function updateAvatar(name: string, url: string, token: string) {
    return apiRequest<Profile>(`/holidaze/profiles/${name}`, {
        method: 'PUT',
        body: { avatar: { url, alt: `${name}'s avatar` } },
        token,



    });
}