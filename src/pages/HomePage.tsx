import { useEffect, useState } from 'react';
import { getVenues } from '../api/venues';
import type { Venue } from '../types/venue';



export default function HomePage() {
    const [venues, setVenues] = useState<Venue[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        getVenues()
            .then((venues) => setVenues(venues))
            .catch((err: Error) => setError(err.message))
            .finally(() => setIsLoading(false));
    }, []);

    return (
        <div className="mx-auto max-w-7xl px-6 py-12">
            <h1 className="text-4xl">Welcome to the HomePage</h1>
            <p className="mt-2 text-muted">Find your next getaway with Holidaze!</p>

            {isLoading && <p className="mt-6">Loading venues..</p>}
            {error && (
                <div className="mt-6 rounded-xl bg-red-50 p-4 text-danger" role="alert">
                    {error}
                </div>
            )}

            <ul className="mt-6 list-disc pl-6">
                {venues.map((venue) => (
                    <li key={venue.id}>{venue.name}</li>
                ))}
            </ul>
        </div>
    );
}