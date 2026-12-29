import { useState } from 'react';
import type { Booking } from '../../types/booking';
import { getBookedDates, toDateKey } from '../../utils/dates';

const weekdays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

interface AvailabilityCalendarProps {
    bookings: Booking[];
}

export default function AvailabilityCalendar({ bookings }: AvailabilityCalendarProps) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [month, setMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
    const bookedDates = getBookedDates(bookings);

    const year = month.getFullYear();
    const monthIndex = month.getMonth();
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const emptyCells = (new Date(year, monthIndex, 1).getDay() + 6) % 7;
    const days = Array.from({ length: daysInMonth }, (_, i) => new Date(year, monthIndex, i + 1));
    const isCurrentMonth = year === today.getFullYear() && monthIndex === today.getMonth();
    const monthLabel = month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

    function changeMonth(step: number) {
        setMonth(new Date(year, monthIndex + step, 1));
    }

    return (
        <div>
            <div className="flex items-center justify-between">
                <button
                    type="button"
                    onClick={() => changeMonth(-1)}
                    disabled={isCurrentMonth}
                    aria-label="Previous month"
                    className="h-10 w-10 rounded-xl border border-line hover:bg-primary-tint disabled:opacity-40"
                >
                    &lsaquo;
                </button>
                <p className="font-semibold" aria-live="polite">
                    {monthLabel}
                </p>
                <button
                    type="button"
                    onClick={() => changeMonth(1)}
                    aria-label="Next month"
                    className="h-10 w-10 rounded-xl border border-line hover:bg-primary-tint"
                >
                    &rsaquo;
                </button>
            </div>

            <div className="mt-3 grid grid-cols-7 gap-1 text-center text-sm">
                {weekdays.map((day) => (
                    <span key={day} className="py-1 font-semibold text-muted" aria-hidden="true">
                        {day}
                    </span>
                ))}

                {Array.from({ length: emptyCells }, (_, i) => (
                    <span key={`empty-${i}`} />
                ))}

                {days.map((date) => {
                    const isBooked = bookedDates.has(toDateKey(date));
                    const isPast = date < today;
                    const label = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });

                    let style = 'border border-line bg-white';
                    let status = 'available';
                    if (isPast) {
                        style = 'text-gray-500';
                        status = 'in the past';
                    } else if (isBooked) {
                        style = 'border border-dashed border-gray-400 bg-gray-100 text-muted line-through';
                        status = 'booked';
                    }
                    return (
                        <div
                            key={date.getDate()}
                            className={`flex h-10 items-center justify-center rounded-lg ${style}`}
                        >
                            <span aria-hidden="true">{date.getDate()}</span>
                            <span className="sr-only">
                                {label}, {status}{' '}
                            </span>
                        </div>
                    );
                })}
            </div>

            <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
                <span className="flex items-center gap-2">
                    <span className="h-4 w-4 rounded border border-line bg-white" aria-hidden="true" /> Available
                </span>
                <span className="flex items-center gap-2">
                    <span
                        className="h-4 w-4 rounded border border-dashed border-gray-400 bg-gray-100"
                        aria-hidden="true"
                    />{' '}
                    Booked
                </span>
            </div>
        </div>
    );
}
