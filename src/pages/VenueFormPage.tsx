import { useState, type SubmitEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createVenue } from '../api/venues';
import { useAuth } from '../hooks/useAuth';

interface FormErrors {
    name?: string;
    description?: string;
    price?: string;
    maxGuests?: string;
    rating?: string;
}

export default function VenueFormPage() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [maxGuests, setMaxGuests] = useState('');
    const [rating, setRating] = useState('0');
    const [errors, setErrors] = useState<FormErrors>({});
    const [apiError, setApiError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    function validate() {
        const newErrors: FormErrors = {};
        if (!name.trim()) newErrors.name = 'Please enter a venue name.';
        if (!description.trim()) newErrors.description = 'Please enter a description.';
        if (!price || Number(price) <= 0) newErrors.price = 'Price must be more than 0.';
        if (!maxGuests || Number(maxGuests) < 1 || Number(maxGuests) > 100) {
            newErrors.maxGuests = 'Max guests must be between 1 and 100.';
        }
        if (Number(rating) < 0 || Number(rating) > 5) newErrors.rating = 'Rating must be between 0 and 5.';
        return newErrors;
    }

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setApiError('');
        const newErrors = validate();
        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0 || !user) return;

        setIsSubmitting(true);
        try {
            await createVenue(
                {
                    name: name.trim(),
                    description: description.trim(),
                    price: Number(price),
                    maxGuests: Number(maxGuests),
                    rating: Number(rating),
                },
                user.accessToken,
            );
            navigate('/manage');
        } catch (err) {
            setApiError((err as Error).message);
            setIsSubmitting(false);
        }
    }

    function inputClass(hasError?: string) {
        return `mt-1 h-12 w-full rounded-xl border px-4 ${hasError ? 'border-danger' : 'border-field'}`;
    }

    return (
        <div className="mx-auto max-w-3xl px-6 py-8">
            <Link to="/manage" className="font-medium text-primary hover:underline">&larr; Back to my venues</Link>

            <h1 className="mt-4 text-4xl">Create venue</h1>
            <p className="mt-1 text-muted">Fields marked * are required.</p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
                <fieldset className="space-y-4 rounded-2xl border border-line bg-white p-6">
                    <legend className="px-2 font-serif text-2xl">Basic info</legend>

                    <div>
                        <label htmlFor="name" className="block text-sm font-semibold">Venue name *</label>
                        <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            aria-invalid={errors.name ? true : undefined}
                            aria-describedby={errors.name ? 'name-error' : undefined}
                            className={inputClass(errors.name)}
                        />
                        {errors.name && <p id="name-error" className="mt-1 text-sm text-danger">{errors.name}</p>}
                    </div>

                    <div>
                        <label htmlFor="description" className="block text-sm font-semibold">Description *</label>
                        <textarea
                            id="description"
                            rows={5}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            aria-invalid={errors.description ? true : undefined}
                            aria-describedby={errors.description ? 'description-error' : undefined}
                            className={`mt-1 w-full rounded-xl border px-4 py-3 ${errors.description ? 'border-danger' : 'border-field'}`}
                        />
                        {errors.description && <p id="description-error" className="mt-1 text-sm text-danger">{errors.description}</p>}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                            <label htmlFor="price" className="block text-sm font-semibold">Price / night (NOK) *</label>
                            <input
                                id="price"
                                type="number"
                                min={1}
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                aria-invalid={errors.price ? true : undefined}
                                aria-describedby={errors.price ? 'price-error' : undefined}
                                className={inputClass(errors.price)}
                            />
                            {errors.price && <p id="price-error" className="mt-1 text-sm text-danger">{errors.price}</p>}
                        </div>

                        <div>
                            <label htmlFor="max-guests" className="block text-sm font-semibold">Max guests *</label>
                            <input
                                id="max-guests"
                                type="number"
                                min={1}
                                max={100}
                                value={maxGuests}
                                onChange={(e) => setMaxGuests(e.target.value)}
                                aria-invalid={errors.maxGuests ? true : undefined}
                                aria-describedby={errors.maxGuests ? 'max-guests-error' : undefined}
                                className={inputClass(errors.maxGuests)}
                            />
                            {errors.maxGuests && <p id="max-guests-error" className="mt-1 text-sm text-danger">{errors.maxGuests}</p>}
                        </div>

                        <div>
                            <label htmlFor="rating" className="block text-sm font-semibold">Rating (0–5)</label>
                            <input
                                id="rating"
                                type="number"
                                min={0}
                                max={5}
                                value={rating}
                                onChange={(e) => setRating(e.target.value)}
                                aria-invalid={errors.rating ? true : undefined}
                                aria-describedby={errors.rating ? 'rating-error' : undefined}
                                className={inputClass(errors.rating)}
                            />
                            {errors.rating && <p id="rating-error" className="mt-1 text-sm text-danger">{errors.rating}</p>}
                        </div>
                    </div>
                </fieldset>

                {apiError && (
                    <div className="rounded-xl bg-red-50 p-4 text-danger" role="alert">{apiError}</div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row-reverse">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="h-12 rounded-xl bg-primary px-8 font-semibold text-white hover:bg-primary-dark disabled:opacity-60"
                    >
                        {isSubmitting ? 'Saving...' : 'Save venue'}
                    </button>
                    <Link
                        to="/manage"
                        className="flex h-12 items-center justify-center rounded-xl border-2 border-primary px-8 font-semibold text-primary hover:bg-primary-tint"
                    >
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
}