import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getVenueById } from '../api/venues';
import type { Venue } from '../types/venue';
import AvailabilityCalendar from '../components/venues/AvailabilityCalendar';
import BookingForm from '../components/venues/BookingForm';
import { formatPrice } from '../utils/formatPrice';
import { useAuth } from '../hooks/useAuth';

const facilities = [
    { key: 'wifi', label: 'Wifi' },
    { key: 'parking', label: 'Parking' },
    { key: 'breakfast', label: 'Breakfast' },
    { key: 'pets', label: 'Pets allowed' },
] as const;

export default function VenuePage() {
    const { id } = useParams();
    const { user } = useAuth();
    const [venue, setVenue] = useState<Venue | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!id) return;
        getVenueById(id)
            .then((data) => setVenue(data))
            .catch(() => setError('Venue not found.'))
            .finally(() => setIsLoading(false));
    }, [id]);

    if (isLoading) {
        return <p className="mx-auto max-w-7xl px-6 py-12">Loading venue...</p>;
    }

    if (error || !venue) {
        return (
            <div className="mx-auto max-w-7xl px-6 py-12">
                <title>Venue not found | Holidaze</title>
                <div className="rounded-xl bg-red-50 p-4 text-danger" role="alert">
                    {error || 'Venue not found.'}
                </div>
                <Link to="/" className="mt-6 inline-block font-semibold text-primary underline">
                    Back to venues
                </Link>
            </div>
        );
    }

    const place = [venue.location.city, venue.location.country].filter(Boolean).join(', ');
    const isOwner = !!user && user.name === venue.owner?.name;
    const [mainImage, ...otherImages] = venue.media;
    const guestText = venue.maxGuests === 1 ? 'guest' : 'guests';

    return (
        <div className="mx-auto max-w-7xl px-6 py-8">
            <title>{`${venue.name} | Holidaze`}</title>
            <Link to="/" className="font-medium text-primary hover:underline">
                &larr; Back to venues
            </Link>

            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl">{venue.name}</h1>
                    <p className="mt-2 text-muted">
                        <span aria-hidden="true">&#9733;</span> {venue.rating}
                        <span className="sr-only"> out of 5</span> &middot; {place || 'Location not specified'} &middot;
                        Up to {venue.maxGuests} {guestText}
                    </p>
                </div>
                <div className="flex flex-col items-start gap-3 sm:items-end">
                    <p className="text-xl">
                        <span className="font-semibold">{formatPrice(venue.price)}</span>{' '}
                        <span className="text-base text-muted">/ night</span>
                    </p>
                    {isOwner && (
                        <Link
                            to={`/manage/${venue.id}/edit`}
                            className="flex h-10 items-center rounded-xl border-2 border-primary px-5 font-semibold text-primary hover:bg-primary-tint"
                        >
                            Edit venue
                        </Link>
                    )}
                </div>
            </div>

            {mainImage ? (
                <div
                    className={
                        otherImages.length > 0
                            ? 'mt-6 grid gap-3 md:h-112 md:grid-cols-3 md:grid-rows-1'
                            : 'mt-6 md:h-112'
                    }
                >
                    <img
                        src={mainImage.url}
                        alt={mainImage.alt || venue.name}
                        className="h-80 w-full rounded-xl object-cover md:col-span-2 md:h-full"
                    />
                    {otherImages.length > 0 && (
                        <div className="grid gap-3 md:auto-rows-fr">
                            {otherImages.slice(0, 2).map((image) => (
                                <img
                                    key={image.url}
                                    src={image.url}
                                    alt={image.alt || venue.name}
                                    className="h-40 w-full rounded-xl object-cover md:h-full"
                                />
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                <div className="mt-6 flex h-64 items-center justify-center rounded-xl bg-primary-tint text-primary">
                    No images available
                </div>
            )}

            <div className="mt-10 grid gap-10 lg:grid-cols-3">
                <div className="space-y-8 lg:col-span-2">
                    <section>
                        <h2 className="text-2xl">About this place</h2>
                        <p className="mt-3 whitespace-pre-line leading-relaxed">
                            {venue.description || 'No description provided.'}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl">Facilities</h2>
                        <ul className="mt-3 flex flex-wrap gap-2">
                            {facilities.map(({ key, label }) => (
                                <li
                                    key={key}
                                    className={`rounded-full px-4 py-2 text-sm font-medium ${venue.meta[key] ? 'bg-primary-tint text-primary' : 'bg-gray-100 text-muted line-through'}`}
                                >
                                    {venue.meta[key] && <span aria-hidden="true">&#10003; </span>}
                                    {label}
                                    {!venue.meta[key] && <span className="sr-only"> (not available)</span>}
                                </li>
                            ))}
                        </ul>
                    </section>

                    {venue.owner && (
                        <section>
                            <h2 className="text-2xl">Hosted by</h2>
                            <div className="mt-3 flex items-center gap-4 rounded-xl border border-line bg-white p-4">
                                {venue.owner.avatar?.url ? (
                                    <img
                                        src={venue.owner.avatar.url}
                                        alt=""
                                        className="h-14 w-14 rounded-full object-cover"
                                    />
                                ) : (
                                    <span
                                        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-tint font-semibold text-primary"
                                        aria-hidden="true"
                                    >
                                        {venue.owner.name.charAt(0).toUpperCase()}
                                    </span>
                                )}
                                <div>
                                    <p className="font-semibold">{venue.owner.name}</p>
                                    <p className="text-sm text-muted">Venue manager</p>
                                </div>
                            </div>
                        </section>
                    )}
                </div>

                <aside className="h-fit rounded-xl border border-line bg-white p-6">
                    <h2 className="text-2xl">Book your stay</h2>
                    <p className="mt-1 text-sm text-muted">
                        Up to {venue.maxGuests} {guestText} &middot; {formatPrice(venue.price)} / night
                    </p>
                    <div className="mt-4">
                        <AvailabilityCalendar bookings={venue.bookings ?? []} />
                    </div>
                    <BookingForm venue={venue} />
                </aside>
            </div>
        </div>
    );
}
