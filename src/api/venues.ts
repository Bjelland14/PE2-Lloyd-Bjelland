import { apiRequest } from './client';
import type { Venue } from '../types/venue';

export function getVenues(){
    return apiRequest<Venue[]>('/holidaze/venues?sort=created&sortOrder=desc');
}