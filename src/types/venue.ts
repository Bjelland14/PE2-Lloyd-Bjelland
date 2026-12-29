import type { Profile } from './profile';
import type { Booking } from './booking';

export interface Media {
    url: string;
    alt: string;
}

export interface Location {
    address: string | null;
    city: string | null;
    zip: string | null;
    country: string | null;
}

export interface VenueMeta {
    wifi: boolean;
    parking: boolean;
    breakfast: boolean;
    pets: boolean;
}

export interface Venue {
    id: string;
    name: string;
    description: string;
    media: Media[];
    price: number;
    maxGuests: number;
    rating: number;
    created: string;
    updated: string;
    meta: VenueMeta;
    location: Location;
    owner?: Profile;
    bookings?: Booking[];
}

export interface VenueFormData {
    name: string;
    description: string;
    price: number;
    maxGuests: number;
    rating: number;
    media?: Media[];
    meta?: VenueMeta;
    location?: Partial<Location>;
}
