import { useState, type SubmitEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { Venue } from '../../types/venue';
import { createBooking } from '../../api/bookings';
import { useAuth } from '../../hooks/useAuth';
import { countNights, getBookedDates, hasBookedNight, toDateKey } from '../../utils/dates';
import { formatPrice } from '../../utils/formatPrice';

interface BookingFormProps {
    venue: Venue;
}

export default function BookingForm({ venue }: BookingFormProps) {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [guests, setGuests] = useState(1);
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const today = toDateKey(new Date());
    const nights = dateFrom && dateTo ? countNights(dateFrom, dateTo) : 0;
    const total = nights * venue.price;

    if (!user) {
        return (
            <div className="mt-6 border-t border-line pt-6">
                <p className="text-muted">Log in to book this venue.</p>
                <Link
                    to="/login"
                    state={{ from: `/venues/${venue.id}` }}
                    className="mt-3 flex h-12 items-center justify-center rounded-xl bg-primary font-semibold text-white hover:bg-primary-dark"
                >
                    Log in
                </Link>
            </div>
        );
    }
    if (user.name === venue.owner?.name) {
        return <p className="mt-6 border-t border-line pt-6 text-muted">This is your venue, so you can't book it.</p>;
    }

    function validate() {
        if (nights < 1) return 'Check-out must be after check-in.';
        if (guests < 1 || guests > venue.maxGuests) return `Choose between 1 and ${venue.maxGuests} guests.`;
        if (hasBookedNight(dateFrom, dateTo, getBookedDates(venue.bookings ?? []))) {
            return 'Some of the selected dates are already booked.';
        }
        return '';
    }

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const message = validate();
        setError(message);
        if (message || !user) return;

        setIsSubmitting(true);
        try {
            const booking = await createBooking({ dateFrom, dateTo, guests, venueId: venue.id }, user.accessToken);
            navigate('/booking-confirmed', { state: { booking, venue } });
        } catch (err) {
            setError((err as Error).message);
            setIsSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4 border-t border-line pt-6">
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label htmlFor="date-from" className="block text-sm font-semibold">
                        Check-in
                    </label>
                    <input
                        id="date-from"
                        type="date"
                        min={today}
                        value={dateFrom}
                        onChange={(e) => setDateFrom(e.target.value)}
                        className="mt-1 h-12 w-full min-w-0 rounded-xl border border-field px-3"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="date-to" className="block text-sm font-semibold">
                        Check-out
                    </label>
                    <input
                        id="date-to"
                        type="date"
                        min={dateFrom || today}
                        value={dateTo}
                        onChange={(e) => setDateTo(e.target.value)}
                        className="mt-1 h-12 w-full min-w-0 rounded-xl border border-field px-3"
                        required
                    />
                </div>
            </div>

            <div>
                <label htmlFor="guests" className="block text-sm font-semibold">
                    Guests (max {venue.maxGuests})
                </label>
                <input
                    id="guests"
                    type="number"
                    min={1}
                    max={venue.maxGuests}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="mt-1 h-12 w-full rounded-xl border border-field px-3"
                    required
                />
            </div>

            {nights > 0 && (
                <p className="flex justify-between border-t border-line pt-3 font-semibold">
                    <span>
                        Total &middot; {nights} {nights === 1 ? 'night' : 'nights'}
                    </span>
                    <span>{formatPrice(total)}</span>
                </p>
            )}

            {error && (
                <p className="rounded-xl bg-red-50 p-3 text-sm text-danger" role="alert">
                    {error}
                </p>
            )}

            <button
                type="submit"
                disabled={isSubmitting}
                className="h-12 w-full rounded-xl bg-accent font-semibold text-ink hover:brightness-95 disabled:opacity-60"
            >
                {isSubmitting ? 'Booking...' : 'Book now'}
            </button>
        </form>
    );
}
