import { apiRequest } from './client';
import type { Venue } from '../types/venue';

export function getVenues(){
    return apiRequest<Venue[]>('/holidaze/venues?sort=created&sortOrder=desc');
}

export function searchVenues(query: string){
    return apiRequest<Venue[]>(`/holidaze/venues/search?q=${encodeURIComponent(query)}`);
}

export function getVenueById(id: string) {
    return apiRequest<Venue>(`/holidaze/venues/${id}?_owner=true&_bookings=true`);
}