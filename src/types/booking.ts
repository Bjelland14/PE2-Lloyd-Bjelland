import type { Venue } from './venue';
import type { Profile } from './profile';

export interface Booking {
    id: string;
    dateFrom: string;
    dateTo: string;
    guests: number;
    created: string;
    updated: string;
    venue?: Venue;
    customer?: Profile;
}

export interface BookingData {
    dateFrom: string;
    dateTo: string;
    guests: number;
    venueId: string;
}
