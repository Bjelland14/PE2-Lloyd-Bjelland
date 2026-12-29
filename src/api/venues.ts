import { apiRequest } from './client';
import type { Venue, VenueFormData } from '../types/venue';

export function getVenues(page: number, limit: number, sort: string) {
    return apiRequest<Venue[]>(`/holidaze/venues?${sort}&page=${page}&limit=${limit}`);
}

export function searchVenues(query: string, page: number, limit: number, sort: string) {
    return apiRequest<Venue[]>(
        `/holidaze/venues/search?q=${encodeURIComponent(query)}&${sort}&page=${page}&limit=${limit}`,
    );
}

export function getVenueById(id: string) {
    return apiRequest<Venue>(`/holidaze/venues/${id}?_owner=true&_bookings=true`);
}

export function createVenue(data: VenueFormData, token: string) {
    return apiRequest<Venue>('/holidaze/venues', {
        method: 'POST',
        body: data,
        token,
    });
}

export function updateVenue(id: string, data: VenueFormData, token: string) {
    return apiRequest<Venue>(`/holidaze/venues/${id}`, {
        method: 'PUT',
        body: data,
        token,
    });
}

export function deleteVenue(id: string, token: string) {
    return apiRequest<void>(`/holidaze/venues/${id}`, {
        method: 'DELETE',
        token,
    });
}
