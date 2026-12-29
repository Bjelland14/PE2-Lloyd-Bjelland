import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Venue } from '../../types/venue';
import { formatPrice } from '../../utils/formatPrice';

interface VenueCardProps {
    venue: Venue;
}

export default function VenueCard({ venue }: VenueCardProps) {
    const [imageFailed, setImageFailed] = useState(false);
    const image = venue.media[0];
    const place = [venue.location.city, venue.location.country].filter(Boolean).join(', ');

    return (
        <Link
            to={`/venues/${venue.id}`}
            className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition hover:shadow-md"
        >
            {image && !imageFailed ? (
                <img
                    src={image.url}
                    alt={image.alt || venue.name}
                    decoding="async"
                    onError={() => setImageFailed(true)}
                    className="h-48 w-full bg-primary-tint object-cover"
                />
            ) : (
                <div className="flex h-48 items-center justify-center bg-primary-tint text-sm text-primary">
                    No image available
                </div>
            )}

            <div className="flex flex-1 flex-col gap-1 p-4">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-xl group-hover:text-primary">{venue.name}</h3>

                    <span className="whitespace-nowrap text-sm font-semibold">
                        <span aria-hidden="true">&#9733;</span> {venue.rating}
                        <span className="sr-only"> out of 5</span>
                    </span>
                </div>
                <p className="text-sm text-muted">
                    {place || 'Location not specified'} &middot; {venue.maxGuests}{' '}
                    {venue.maxGuests === 1 ? 'guest' : 'guests'}
                </p>
                <p className="mt-auto pt-2">
                    <span className="font-semibold">{formatPrice(venue.price)}</span>{' '}
                    <span className="text-muted">/ night</span>
                </p>
            </div>
        </Link>
    );
}
