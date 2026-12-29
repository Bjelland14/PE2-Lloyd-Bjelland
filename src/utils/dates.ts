import type { Booking } from '../types/booking';

export function toDateKey(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export function getBookedDates(bookings: Booking[]) {
    const booked = new Set<string>();

    bookings.forEach((booking) => {
        const current = new Date(booking.dateFrom);
        const end = new Date(booking.dateTo);
        current.setHours(0, 0, 0, 0);
        end.setHours(0, 0, 0, 0);

        while (current < end) {
            booked.add(toDateKey(current));
            current.setDate(current.getDate() + 1);
        }
    });

    return booked;
}

export function countNights(dateFrom: string, dateTo: string) {
    const ms = new Date(dateTo).getTime() - new Date(dateFrom).getTime();
    return Math.round(ms / (1000 * 60 * 60 * 24));
}

export function hasBookedNight(dateFrom: string, dateTo: string, bookedDates: Set<string>) {
    const current = new Date(`${dateFrom}T00:00`);
    const end = new Date(`${dateTo}T00:00`);

    while (current < end) {
        if (bookedDates.has(toDateKey(current))) return true;
        current.setDate(current.getDate() + 1);
    }

    return false;
}

export function formatDate(date: string) {
    return new Date(date).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
    });
}

export function getUpcomingBookings(bookings: Booking[]) {
    const today = toDateKey(new Date());
    return bookings
        .filter((booking) => booking.dateTo.slice(0, 10) >= today)
        .sort((a, b) => a.dateFrom.localeCompare(b.dateFrom));
}
