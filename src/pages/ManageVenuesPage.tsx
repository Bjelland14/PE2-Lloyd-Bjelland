import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { getProfileVenues } from '../api/profiles';
import type { Venue } from '../types/venue';
import { formatDate, getUpcomingBookings } from '../utils/dates';
import { deleteVenue } from '../api/venues';
import { formatPrice } from '../utils/formatPrice';

export default function ManageVenuesPage() {
    const { user } = useAuth();
    const location = useLocation();
    const [venues, setVenues] = useState<Venue[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [confirmId, setConfirmId] = useState<string | null>(null);
    const [success, setSuccess] = useState(location.state?.message ?? '');

    useEffect(() => {
        if (!user) return;
        getProfileVenues(user.name, user.accessToken)
            .then((data) => setVenues(data))
            .catch((err: Error) => setError(err.message))
            .finally(() => setIsLoading(false));
    }, [user]);

    async function handleDelete(venue: Venue) {
        if (!user) return;

        setDeletingId(venue.id);
        setError('');
        setSuccess('');
        try {
            await deleteVenue(venue.id, user.accessToken);
            setVenues((current) => current.filter((v) => v.id !== venue.id));
            setSuccess(`"${venue.name}" was deleted.`);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setDeletingId(null);
            setConfirmId(null);
        }
    }

    const totalUpcoming = venues.reduce((sum, venue) => sum + getUpcomingBookings(venue.bookings ?? []).length, 0);

    return (
        <div className="mx-auto max-w-5xl px-6 py-8">
            <title>My venues | Holidaze</title>
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl">My venues</h1>
                    {!isLoading && !error && (
                        <p className="mt-1 text-muted">
                            {venues.length} {venues.length === 1 ? 'venue' : 'venues'} &middot; {totalUpcoming} upcoming{' '}
                            {totalUpcoming === 1 ? 'booking' : 'bookings'}
                        </p>
                    )}
                </div>
                <Link
                    to="/manage/new"
                    className="flex h-12 items-center rounded-xl bg-primary px-6 font-semibold text-white hover:bg-primary-dark"
                >
                    + Create venue
                </Link>
            </div>

            {isLoading && <p className="mt-6">Loading venues...</p>}
            {error && (
                <div className="mt-6 rounded-xl bg-red-50 p-4 text-danger" role="alert">
                    {error}
                </div>
            )}
            {success && (
                <div className="mt-6 rounded-xl bg-green-50 p-4 text-green-800" role="status">
                    {success}
                </div>
            )}

            {!isLoading && !error && venues.length === 0 && <p className="mt-6">You have not added any venues yet.</p>}

            <ul className="mt-8 space-y-6">
                {venues.map((venue) => {
                    const image = venue.media[0];
                    const place = [venue.location.city, venue.location.country].filter(Boolean).join(', ');
                    const upcoming = getUpcomingBookings(venue.bookings ?? []);

                    return (
                        <li key={venue.id} className="overflow-hidden rounded-2xl border border-line bg-white">
                            <div className="flex flex-col sm:flex-row">
                                {image ? (
                                    <img
                                        src={image.url}
                                        alt={image.alt || venue.name}
                                        className="h-48 w-full object-cover sm:w-56"
                                    />
                                ) : (
                                    <div className="flex h-48 items-center justify-center bg-primary-tint text-sm text-primary sm:w-56">
                                        No image
                                    </div>
                                )}

                                <div className="flex flex-1 flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between">
                                    <div>
                                        <h2 className="text-2xl">
                                            <Link to={`/venues/${venue.id}`} className="hover:underline">
                                                {venue.name}
                                            </Link>
                                        </h2>
                                        <p className="mt-1 text-sm text-muted">
                                            {place || 'Location not specified'} &middot; {formatPrice(venue.price)} /
                                            night &middot; Up to {venue.maxGuests}{' '}
                                            {venue.maxGuests === 1 ? 'guest' : 'guests'}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Link
                                            to={`/manage/${venue.id}/edit`}
                                            aria-label={`Edit ${venue.name}`}
                                            className="flex h-10 items-center justify-center rounded-xl border-2 border-primary px-5 font-semibold text-primary hover:bg-primary-tint"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => setConfirmId(venue.id)}
                                            aria-label={`Delete ${venue.name}`}
                                            className="flex h-10 items-center justify-center rounded-xl border-2 border-danger px-5 font-semibold text-danger hover:bg-red-50"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {confirmId === venue.id && (
                                <div className="border-t border-line bg-red-50 p-5">
                                    <p className="font-semibold text-danger">
                                        Delete "{venue.name}"? This cannot be undone.
                                    </p>
                                    <div className="mt-3 flex gap-2">
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(venue)}
                                            disabled={deletingId === venue.id}
                                            className="h-10 rounded-xl bg-danger px-5 font-semibold text-white disabled:opacity-60"
                                        >
                                            {deletingId === venue.id ? 'Deleting...' : 'Yes, delete'}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setConfirmId(null)}
                                            className="h-10 rounded-xl border-2 border-primary bg-white px-5 font-semibold text-primary hover:bg-primary-tint"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}

                            <div className="border-t border-line p-5">
                                <h3 className="text-lg">Upcoming bookings</h3>
                                {upcoming.length === 0 ? (
                                    <p className="mt-2 text-sm text-muted">No upcoming bookings yet.</p>
                                ) : (
                                    <ul className="mt-3 divide-y divide-line">
                                        {upcoming.map((booking) => (
                                            <li
                                                key={booking.id}
                                                className="grid gap-1 py-2 text-sm sm:grid-cols-3 sm:gap-2"
                                            >
                                                <span className="font-semibold">
                                                    {booking.customer?.name ?? 'Guest'}
                                                </span>
                                                <span className="text-muted">
                                                    {formatDate(booking.dateFrom)} – {formatDate(booking.dateTo)}
                                                </span>
                                                <span className="text-muted sm:text-right">
                                                    {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
