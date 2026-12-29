import type { Venue } from '../types/venue';

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'rating';

export function sortVenues(venues: Venue[], sortBy: SortOption) {
    const sorted = [...venues];

    if (sortBy === 'newest') {
        sorted.sort((a, b) => new Date(b.created).getTime() - new Date(a.created).getTime());
    }

    if (sortBy === 'price-asc') {
        sorted.sort((a, b) => a.price - b.price);
    }

    if (sortBy === 'price-desc') {
        sorted.sort((a, b) => b.price - a.price);
    }

    if (sortBy === 'rating') {
        sorted.sort((a, b) => b.rating - a.rating);
    }

    return sorted;
}
