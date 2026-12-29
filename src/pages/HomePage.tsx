import { useEffect, useState } from 'react';
import type { SubmitEvent } from 'react';
import { getVenues, searchVenues } from '../api/venues';
import type { Venue } from '../types/venue';
import VenueCard from '../components/venues/VenueCard';
import type { SortOption } from '../utils/sortVenues';

const VENUES_PER_PAGE = 12;

const SORT_PARAMS: Record<SortOption, string> = {
    newest: 'sort=created&sortOrder=desc',
    'price-asc': 'sort=price&sortOrder=asc',
    'price-desc': 'sort=price&sortOrder=desc',
    rating: 'sort=rating&sortOrder=desc',
};

export default function HomePage() {
    const [venues, setVenues] = useState<Venue[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [error, setError] = useState('');
    const [query, setQuery] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState<SortOption>('newest');
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(false);

    function fetchPage(term: string, sort: SortOption, pageNumber: number) {
        const sortParams = SORT_PARAMS[sort];
        return term
            ? searchVenues(term, pageNumber, VENUES_PER_PAGE, sortParams)
            : getVenues(pageNumber, VENUES_PER_PAGE, sortParams);
    }

    async function loadFirstPage(term: string, sort: SortOption) {
        setIsLoading(true);
        setError('');
        try {
            const results = await fetchPage(term, sort, 1);
            setVenues(results);
            setPage(1);
            setHasMore(results.length === VENUES_PER_PAGE);
            setSearchTerm(term);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setIsLoading(false);
        }
    }

    async function loadMore() {
        setIsLoadingMore(true);
        setError('');
        try {
            const nextPage = page + 1;
            const results = await fetchPage(searchTerm, sortBy, nextPage);
            setVenues((current) => [...current, ...results]);
            setPage(nextPage);
            setHasMore(results.length === VENUES_PER_PAGE);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setIsLoadingMore(false);
        }
    }

    function handleSearch(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        loadFirstPage(query.trim(), sortBy);
    }

    function clearSearch() {
        setQuery('');
        loadFirstPage('', sortBy);
    }

    useEffect(() => {
        getVenues(1, VENUES_PER_PAGE, SORT_PARAMS.newest)
            .then((results) => {
                setVenues(results);
                setHasMore(results.length === VENUES_PER_PAGE);
            })
            .catch((err: Error) => setError(err.message))
            .finally(() => setIsLoading(false));
    }, []);

    return (
        <div className="mx-auto max-w-7xl px-6 py-8">
            <title>Holidaze | Find your next getaway</title>
            <section className="relative overflow-hidden rounded-2xl bg-primary-dark">
                <img
                    src="/hero.webp"
                    alt=""
                    fetchPriority="high"
                    className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
                />
                <div
                    className="absolute inset-0 bg-linear-to-t from-primary-dark/90 via-primary-dark/50 to-primary-dark/10"
                    aria-hidden="true"
                />

                <div className="relative flex min-h-110 flex-col justify-end gap-6 p-6 md:p-12">
                    <div className="max-w-2xl">
                        <h1 className="text-4xl text-white md:text-6xl">Find your next getaway</h1>
                        <p className="mt-3 text-lg text-white/90">
                            Cabins, apartments and unique places to stay, booked in minutes.
                        </p>
                    </div>

                    <form
                        role="search"
                        onSubmit={handleSearch}
                        className="flex flex-col gap-3 rounded-xl bg-white p-4 sm:flex-row sm:items-end"
                    >
                        <div className="flex-1">
                            <label htmlFor="search" className="block text-sm font-semibold">
                                Search venues
                            </label>
                            <input
                                id="search"
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Name or description"
                                className="mt-1 h-12 w-full rounded-xl border border-field px-4"
                            />
                        </div>
                        <button
                            type="submit"
                            className="h-12 rounded-xl bg-primary px-8 font-semibold text-white hover:bg-primary-dark"
                        >
                            Search
                        </button>
                    </form>
                </div>
            </section>

            <section aria-labelledby="venues-heading" className="mt-12">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 id="venues-heading" className="text-3xl">
                            {searchTerm ? 'Search results' : 'All venues'}
                        </h2>
                        {!isLoading && !error && venues.length > 0 && (
                            <p className="mt-1 text-muted">
                                Showing {venues.length} {venues.length === 1 ? 'place' : 'places'} to stay
                            </p>
                        )}
                    </div>

                    <div className="flex items-center gap-2">
                        <label htmlFor="sort" className="text-sm font-semibold">
                            Sort by
                        </label>
                        <select
                            id="sort"
                            value={sortBy}
                            onChange={(e) => {
                                const newSort = e.target.value as SortOption;
                                setSortBy(newSort);
                                loadFirstPage(searchTerm, newSort);
                            }}
                            className="h-11 rounded-xl border border-field bg-white px-3"
                        >
                            <option value="newest">Newest</option>
                            <option value="price-asc">Price: low to high</option>
                            <option value="price-desc">Price: high to low</option>
                            <option value="rating">Rating</option>
                        </select>
                    </div>
                </div>

                {searchTerm && !isLoading && (
                    <p className="mt-4 text-muted">
                        Showing results for "<span className="font-semibold text-ink">{searchTerm}</span>".{' '}
                        <button type="button" onClick={clearSearch} className="font-semibold text-primary underline">
                            Clear search
                        </button>
                    </p>
                )}

                {!isLoading && !error && venues.length === 0 && (
                    <p className="mt-6">No venues match your search. Try another word.</p>
                )}

                {isLoading && <p className="mt-6 min-h-screen">Loading venues...</p>}
                {error && (
                    <div className="mt-6 rounded-xl bg-red-50 p-4 text-danger" role="alert">
                        {error}
                    </div>
                )}

                <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {venues.map((venue) => (
                        <li key={venue.id}>
                            <VenueCard venue={venue} />
                        </li>
                    ))}
                </ul>
                {hasMore && !isLoading && (
                    <div className="mt-10 flex justify-center">
                        <button
                            type="button"
                            onClick={loadMore}
                            disabled={isLoadingMore}
                            className="h-12 rounded-xl bg-primary px-8 font-semibold text-white hover:bg-primary-dark disabled:opacity-60"
                        >
                            {isLoadingMore ? 'Loading...' : 'Load more venues'}
                        </button>
                    </div>
                )}
            </section>
        </div>
    );
}