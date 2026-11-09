import { useState } from 'react';
import type { Venue } from '../../types/venue';
import { countNights, toDateKey } from '../../utils/dates';

interface BookingFormProps{
    venue: Venue;
}

export default function BookingForm({ venue }: BookingFormProps) {
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [guests, setGuests] = useState(1);

    const today = toDateKey(new Date ());
    const nights = dateFrom && dateTo ? countNights(dateFrom, dateTo) : 0;
    const total = nights * venue.price;

    return (
        <form className="mt-6 space-y-4 border-t border-line pt-6">
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label htmlFor="date-from" className="block text-sm font-semibold">Check-in</label>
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
                    <label htmlFor="date-to" className="block text-sm font-semibold">Check-out</label>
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
                <label htmlFor="guests" className="block text-sm font-semibold">Guests (max {venue.maxGuests})</label>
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
                    <span>Total &middot; {nights} {nights === 1 ? 'night' : 'nights' }</span>
                    <span>NOK {total}</span>
                </p>    
        
        )}

        <button type="submit" className="h-12 w-full rounded-xl bg-accent font-semibold text-ink hover:brightness-95">
            Book now
        </button>
        </form>
    );
}