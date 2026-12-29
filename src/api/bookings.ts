import { apiRequest } from './client';
import type { Booking, BookingData } from '../types/booking';

export function createBooking(data: BookingData, token: string) {
    return apiRequest<Booking>('/holidaze/bookings', {
        method: 'POST',
        body: data,
        token,
    });
}
