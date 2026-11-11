import { apiRequest } from "./client";
import type { Booking } from '../types/booking';

export function getProfileBookings(name: string, token: string){
    return apiRequest<Booking[]>(`/holidaze/profiles/${name}/bookings?_venue=true`, {token});
}