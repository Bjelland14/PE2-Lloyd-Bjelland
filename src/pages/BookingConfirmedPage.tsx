import { Link, Navigate, useLocation } from 'react-router-dom';
import type { Booking } from '../types/booking';
import type { Venue } from '../types/venue';
import { countNights, formatDate } from '../utils/dates';
import { formatPrice } from '../utils/formatPrice';

interface ConfirmationState {
    booking: Booking;
    venue: Venue;
}

export default function BookingConfirmedPage() {
    const location = useLocation();
    const state = location.state as ConfirmationState | null;

    if (!state) {
        return <Navigate to="/" replace />;
    }

    const { booking, venue } = state;
    const nights = countNights(booking.dateFrom, booking.dateTo);
    const image = venue.media[0];

    return (
        <div className="mx-auto max-w-xl px-6 py-12">
            <title>Booking confirmed | Holidaze</title>
            <div className="rounded-2xl border border-line bg-white p-6 text-center md:p-10">
                <div
                    className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-800"
                    aria-hidden="true"
                >
                    <span className="text-3xl font-bold">&#10003;</span>
                </div>

                <h1 className="mt-4 text-3xl">Booking confirmed</h1>
                <p className="mt-2 text-muted">
                    Your stay is booked. Now relax and look forward to your trip. You can find your upcoming booking in
                    your profile.
                </p>

                <div className="mt-6 flex overflow-hidden rounded-xl border border-line text-left">
                    {image && (
                        <img
                            src={image.url}
                            alt={image.alt || venue.name}
                            className="w-28 shrink-0 object-cover sm:w-36"
                        />
                    )}
                    <div className="p-4">
                        <h2 className="text-xl">{venue.name}</h2>
                        <p className="mt-1 text-sm text-muted">
                            {formatDate(booking.dateFrom)} – {formatDate(booking.dateTo)} &middot; {nights}{' '}
                            {nights === 1 ? 'night' : 'nights'}
                        </p>
                        <p className="text-sm text-muted">
                            {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}
                        </p>
                        <p className="mt-2 font-semibold">Total: {formatPrice(nights * venue.price)}</p>
                    </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Link
                        to="/profile"
                        className="flex h-12 flex-1 items-center justify-center rounded-xl bg-primary font-semibold text-white hover:bg-primary-dark"
                    >
                        View my bookings
                    </Link>
                    <Link
                        to="/"
                        className="flex h-12 flex-1 items-center justify-center rounded-xl border-2 border-primary font-semibold text-primary hover:bg-primary-tint"
                    >
                        Browse more venues
                    </Link>
                </div>
            </div>
        </div>
    );
}
