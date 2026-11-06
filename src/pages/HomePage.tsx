import { useEffect, useState } from 'react';
import type { SubmitEvent } from 'react';
import { getVenues, searchVenues } from '../api/venues';
import type { Venue } from '../types/venue';
import VenueCard from '../components/venues/VenueCard';


export default function HomePage() {
    const [venues, setVenues] = useState<Venue[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [query, setQuery] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    async function runSearch(term: string) {
        setIsLoading(true);
        setError('');
        try {
            const results = term ? await searchVenues(term) : await getVenues();
            setVenues(results);
            setSearchTerm(term);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setIsLoading(false);

        }
    }

    function handleSearch(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        runSearch(query.trim());
    }

    function clearSearch() {
        setQuery('');
        runSearch('');
    }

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

            <form role="search" onSubmit={handleSearch} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
                <div className="flex-1">
                    <label htmlFor="search" className="font-semibold">Search venues</label>
                    <input
                        id="search"
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Name or description"
                        className="mt-1 block w-full rounded-xl border border-field bg-white px-4 py-2"
                    />
                </div>
                <button type="submit" className="rounded-xl bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark">
                    Search
                </button>
            </form>

            {searchTerm && !isLoading && (
                <p className="mt-6 text-muted">
                    Showing results for "<span className="font-semibold text-ink">{searchTerm}</span>".{' '}
                    <button type="button" onClick={clearSearch} className="font-semibold text-primary underline">
                        Clear search
                    </button>
                </p>
            )}

            {!isLoading && !error && venues.length === 0 && (
                <p className="mt-6">No venues match your search. Try another word.</p>

            )}

            {isLoading && <p className="mt-6">Loading venues..</p>}
            {error && (
                <div className="mt-6 rounded-xl bg-red-50 p-4 text-danger" role="alert">
                    {error}
                </div>
            )}

            <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {venues.map((venue) => (
                    <li key={venue.id}><VenueCard venue={venue} /></li>
                ))}
            </ul>
        </div>
    );
}