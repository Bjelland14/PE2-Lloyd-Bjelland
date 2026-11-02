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
        <div className="container py-5">
            <h1>Welcome to the HomePage</h1>
            <p className="text-body-secondary">Find your next getaway with Holidaze!</p>

            {isLoading && <p>Loading venues....</p>}
            {error && <div className="alert alert-danger" role="alert">{error}</div>}
        
            <ul>
                {venues.map((venue) => (
                    <li key={venue.id}>{venue.name}</li>
                ))}
            </ul>    
        </div>
    );
}