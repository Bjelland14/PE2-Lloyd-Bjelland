import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { getProfileBookings } from '../api/profiles';
import type { Booking } from '../types/booking';
import { formatDate, getUpcomingBookings } from '../utils/dates';
import AvatarForm from '../components/profile/AvatarForm';

export default function ProfilePage() {
    const { user } = useAuth();
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user) return;
        getProfileBookings(user.name, user.accessToken)
            .then((data) => setBookings(data))
            .catch((err: Error) => setError(err.message))
            .finally(() => setIsLoading(false));
    }, [user]);

    if (!user) return null;

    const upcoming = getUpcomingBookings(bookings);

    return (
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-8 lg:grid-cols-3">
            <title>My profile | Holidaze</title>
            <aside className="h-fit overflow-hidden rounded-2xl border border-line bg-white">
                <div className="h-20 bg-primary" />
                <div className="px-6 pb-6">
                    {user.avatar?.url ? (
                        <img
                            src={user.avatar.url}
                            alt=""
                            className="-mt-10 h-20 w-20 rounded-full border-4 border-white object-cover"
                        />
                    ) : (
                        <span
                            className="-mt-10 flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-primary-tint text-2xl font-semibold text-primary"
                            aria-hidden="true"
                        >
                            {user.name.charAt(0).toUpperCase()}
                        </span>
                    )}
                    <h1 className="mt-3 text-2xl">{user.name}</h1>
                    <p className="text-sm text-muted">{user.email}</p>
                    <p className="mt-3 inline-block rounded-full bg-primary-tint px-3 py-1 text-sm font-semibold text-primary">
                        {user.venueManager ? 'Venue manager' : 'Customer'}
                    </p>
                    <AvatarForm />
                </div>
            </aside>

            <section aria-labelledby="bookings-heading" className="lg:col-span-2">
                <div className="flex items-end justify-between gap-4">
                    <h2 id="bookings-heading" className="text-3xl">
                        Upcoming bookings
                    </h2>
                    {!isLoading && !error && (
                        <p className="text-muted">
                            {upcoming.length} {upcoming.length === 1 ? 'trip' : 'trips'}
                        </p>
                    )}
                </div>

                {isLoading && <p className="mt-6">Loading bookings...</p>}
                {error && (
                    <div className="mt-6 rounded-xl bg-red-50 p-4 text-danger" role="alert">
                        {error}
                    </div>
                )}

                {!isLoading && !error && upcoming.length === 0 && (
                    <div className="mt-6">
                        <p>You have no upcoming bookings yet.</p>
                        <Link
                            to="/"
                            className="mt-4 inline-flex h-12 items-center rounded-xl bg-primary px-8 font-semibold text-white hover:bg-primary-dark"
                        >
                            Browse venues
                        </Link>
                    </div>
                )}

                <ul className="mt-6 space-y-4">
                    {upcoming.map((booking) => {
                        const image = booking.venue?.media[0];
                        return (
                            <li
                                key={booking.id}
                                className="flex overflow-hidden rounded-xl border border-line bg-white"
                            >
                                {image && (
                                    <div className="relative w-28 shrink-0 sm:w-40">
                                        <img
                                            src={image.url}
                                            alt={image.alt || booking.venue?.name}
                                            className="absolute inset-0 h-full w-full object-cover"
                                        />
                                    </div>
                                )}
                                <div className="flex flex-1 flex-col p-4">
                                    <h3 className="text-xl">{booking.venue?.name ?? 'Venue'}</h3>
                                    <p className="mt-1 text-sm text-muted">
                                        {formatDate(booking.dateFrom)} – {formatDate(booking.dateTo)} &middot;{' '}
                                        {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}
                                    </p>
                                    {booking.venue && (
                                        <Link
                                            to={`/venues/${booking.venue.id}`}
                                            className="mt-auto pt-3 text-sm font-semibold text-primary hover:underline"
                                        >
                                            View venue &rarr;
                                        </Link>
                                    )}
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </section>
        </div>
    );
}
