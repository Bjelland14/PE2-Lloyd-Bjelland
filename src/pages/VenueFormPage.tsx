import { useEffect, useState, type SubmitEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createVenue, getVenueById, updateVenue } from '../api/venues';
import { useAuth } from '../hooks/useAuth';
import type { Location, Media, VenueMeta } from '../types/venue';

interface FormErrors {
    name?: string;
    description?: string;
    price?: string;
    maxGuests?: string;
    rating?: string;
    images?: string;
}

const facilityOptions = [
    { key: 'wifi', label: 'Wifi' },
    { key: 'parking', label: 'Parking' },
    { key: 'breakfast', label: 'Breakfast' },
    { key: 'pets', label: 'Pets allowed' },
] as const;

const locationFields = [
    { key: 'address', label: 'Address' },
    { key: 'city', label: 'City' },
    { key: 'zip', label: 'Zip code' },
    { key: 'country', label: 'Country' },
] as const;

const fieldsetClass = 'space-y-4 rounded-2xl border border-line bg-white p-6 [&>legend+*]:clear-both';
const legendClass = 'float-left w-full font-serif text-2xl';

export default function VenueFormPage() {
    const { user } = useAuth();
    const { id } = useParams();
    const isEditing = Boolean(id);
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [maxGuests, setMaxGuests] = useState('');
    const [rating, setRating] = useState('0');
    const [images, setImages] = useState<Media[]>([{ url: '', alt: '' }]);
    const [meta, setMeta] = useState<VenueMeta>({
        wifi: false,
        parking: false,
        breakfast: false,
        pets: false,
    });
    const [location, setLocation] = useState({
        address: '',
        city: '',
        zip: '',
        country: '',
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [apiError, setApiError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoading, setIsLoading] = useState(isEditing);
    const [loadError, setLoadError] = useState('');

    useEffect(() => {
        if (!id) return;
        getVenueById(id)
            .then((venue) => {
                if (venue.owner?.name !== user?.name) {
                    setLoadError('You can only edit your own venues.');
                    return;
                }
                setName(venue.name);
                setDescription(venue.description);
                setPrice(String(venue.price));
                setMaxGuests(String(venue.maxGuests));
                setRating(String(venue.rating));
                setImages(venue.media.length > 0 ? venue.media : [{ url: '', alt: '' }]);
                setMeta(venue.meta);
                setLocation({
                    address: venue.location.address ?? '',
                    city: venue.location.city ?? '',
                    zip: venue.location.zip ?? '',
                    country: venue.location.country ?? '',
                });
            })
            .catch((err: Error) => setLoadError(err.message))
            .finally(() => setIsLoading(false));
    }, [id, user?.name]);

    function updateImage(index: number, field: keyof Media, value: string) {
        setImages((current) => current.map((image, i) => (i === index ? { ...image, [field]: value } : image)));
    }

    function addImage() {
        setImages((current) => [...current, { url: '', alt: '' }]);
    }

    function removeImage(index: number) {
        setImages((current) => current.filter((_, i) => i !== index));
    }

    function toggleMeta(key: keyof VenueMeta) {
        setMeta((current) => ({ ...current, [key]: !current[key] }));
    }

    function updateLocation(field: keyof Location, value: string) {
        setLocation((current) => ({ ...current, [field]: value }));
    }

    function validate() {
        const newErrors: FormErrors = {};
        if (!name.trim()) newErrors.name = 'Please enter a venue name.';
        if (!description.trim()) newErrors.description = 'Please enter a description.';
        if (!price || Number(price) <= 0) newErrors.price = 'Price must be more than 0.';
        if (!maxGuests || Number(maxGuests) < 1 || Number(maxGuests) > 100) {
            newErrors.maxGuests = 'Max guests must be between 1 and 100.';
        }
        if (Number(rating) < 0 || Number(rating) > 5) newErrors.rating = 'Rating must be between 0 and 5.';

        const filledImages = images.filter((image) => image.url.trim());
        if (filledImages.some((image) => !image.url.trim().startsWith('https://'))) {
            newErrors.images = 'Image URLs must start with https://';
        }

        return newErrors;
    }

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setApiError('');
        const newErrors = validate();
        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0 || !user) return;

        const data = {
            name: name.trim(),
            description: description.trim(),
            price: Number(price),
            maxGuests: Number(maxGuests),
            rating: Number(rating),
            media: images
                .filter((image) => image.url.trim())
                .map((image) => ({ url: image.url.trim(), alt: image.alt.trim() })),
            meta,
            location: {
                address: location.address.trim(),
                city: location.city.trim(),
                zip: location.zip.trim(),
                country: location.country.trim(),
            },
        };

        setIsSubmitting(true);
        try {
            if (id) {
                await updateVenue(id, data, user.accessToken);
            } else {
                await createVenue(data, user.accessToken);
            }
            const message = id ? `"${data.name}" was updated.` : `"${data.name}" was created.`;
            navigate('/manage', { state: { message } });
        } catch (err) {
            setApiError((err as Error).message);
            setIsSubmitting(false);
        }
    }

    function inputClass(hasError?: string) {
        return `mt-1 h-12 w-full rounded-xl border px-4 ${hasError ? 'border-danger' : 'border-field'}`;
    }
    if (isLoading) {
        return <p className="mx-auto max-w-3xl px-6 py-12">Loading venue...</p>;
    }

    if (loadError) {
        return (
            <div className="mx-auto max-w-3xl px-6 py-12">
                <div className="rounded-xl bg-red-50 p-4 text-danger" role="alert">
                    {loadError}
                </div>
                <Link to="/manage" className="mt-6 inline-block font-semibold text-primary underline">
                    Back to my venues
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-3xl px-6 py-8">
            <title>{isEditing ? 'Edit venue | Holidaze' : 'Create venue | Holidaze'}</title>
            <Link to="/manage" className="font-medium text-primary hover:underline">
                &larr; Back to my venues
            </Link>

            <h1 className="mt-4 text-4xl">{isEditing ? 'Edit venue' : 'Create venue'}</h1>
            <p className="mt-1 text-muted">Fields marked * are required.</p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
                <fieldset className={fieldsetClass}>
                    <legend className={legendClass}>Basic info</legend>

                    <div>
                        <label htmlFor="name" className="block text-sm font-semibold">
                            Venue name *
                        </label>
                        <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            aria-invalid={errors.name ? true : undefined}
                            aria-describedby={errors.name ? 'name-error' : undefined}
                            className={inputClass(errors.name)}
                        />
                        {errors.name && (
                            <p id="name-error" className="mt-1 text-sm text-danger">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="description" className="block text-sm font-semibold">
                            Description *
                        </label>
                        <textarea
                            id="description"
                            rows={5}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            aria-invalid={errors.description ? true : undefined}
                            aria-describedby={errors.description ? 'description-error' : undefined}
                            className={`mt-1 w-full rounded-xl border px-4 py-3 ${errors.description ? 'border-danger' : 'border-field'}`}
                        />
                        {errors.description && (
                            <p id="description-error" className="mt-1 text-sm text-danger">
                                {errors.description}
                            </p>
                        )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                            <label htmlFor="price" className="block text-sm font-semibold">
                                Price / night (NOK) *
                            </label>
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
                            {errors.price && (
                                <p id="price-error" className="mt-1 text-sm text-danger">
                                    {errors.price}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="max-guests" className="block text-sm font-semibold">
                                Max guests *
                            </label>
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
                            {errors.maxGuests && (
                                <p id="max-guests-error" className="mt-1 text-sm text-danger">
                                    {errors.maxGuests}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="rating" className="block text-sm font-semibold">
                                Rating (0–5)
                            </label>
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
                            {errors.rating && (
                                <p id="rating-error" className="mt-1 text-sm text-danger">
                                    {errors.rating}
                                </p>
                            )}
                        </div>
                    </div>
                </fieldset>

                <fieldset className={fieldsetClass}>
                    <legend className={legendClass}>Images</legend>

                    {images.map((image, index) => (
                        <div key={index} className="space-y-3 rounded-xl border border-line p-4">
                            {image.url.startsWith('https://') && (
                                <img src={image.url} alt="" className="h-40 w-full rounded-lg object-cover" />
                            )}

                            <div>
                                <label htmlFor={`image-url-${index}`} className="block text-sm font-semibold">
                                    Image URL
                                </label>
                                <input
                                    id={`image-url-${index}`}
                                    type="url"
                                    value={image.url}
                                    onChange={(e) => updateImage(index, 'url', e.target.value)}
                                    placeholder="https://..."
                                    className={inputClass(errors.images)}
                                />
                            </div>

                            <div>
                                <label htmlFor={`image-alt-${index}`} className="block text-sm font-semibold">
                                    Alt text
                                </label>
                                <input
                                    id={`image-alt-${index}`}
                                    type="text"
                                    value={image.alt}
                                    onChange={(e) => updateImage(index, 'alt', e.target.value)}
                                    placeholder="Cabin by the fjord"
                                    className={inputClass()}
                                />
                            </div>

                            {images.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removeImage(index)}
                                    className="text-sm font-semibold text-danger hover:underline"
                                >
                                    Remove image
                                </button>
                            )}
                        </div>
                    ))}

                    {errors.images && <p className="text-sm text-danger">{errors.images}</p>}

                    <button
                        type="button"
                        onClick={addImage}
                        className="h-11 rounded-xl border-2 border-dashed border-primary px-5 font-semibold text-primary hover:bg-primary-tint"
                    >
                        + Add another image
                    </button>
                </fieldset>

                <fieldset className={fieldsetClass}>
                    <legend className={legendClass}>Facilities</legend>

                    <div className="grid gap-3 sm:grid-cols-2">
                        {facilityOptions.map(({ key, label }) => (
                            <label
                                key={key}
                                className="flex cursor-pointer items-center gap-3 rounded-xl border border-field px-4 py-3 has-checked:border-primary has-checked:bg-primary-tint"
                            >
                                <input
                                    type="checkbox"
                                    checked={meta[key]}
                                    onChange={() => toggleMeta(key)}
                                    className="h-5 w-5 accent-primary"
                                />
                                <span className="font-medium">{label}</span>
                            </label>
                        ))}
                    </div>
                </fieldset>

                <fieldset className={fieldsetClass}>
                    <legend className={legendClass}>Location</legend>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {locationFields.map(({ key, label }) => (
                            <div key={key}>
                                <label htmlFor={`location-${key}`} className="block text-sm font-semibold">
                                    {label}
                                </label>
                                <input
                                    id={`location-${key}`}
                                    type="text"
                                    value={location[key]}
                                    onChange={(e) => updateLocation(key, e.target.value)}
                                    className={inputClass()}
                                />
                            </div>
                        ))}
                    </div>
                </fieldset>

                {apiError && (
                    <div className="rounded-xl bg-red-50 p-4 text-danger" role="alert">
                        {apiError}
                    </div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row-reverse">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="h-12 rounded-xl bg-primary px-8 font-semibold text-white hover:bg-primary-dark disabled:opacity-60"
                    >
                        {isSubmitting ? 'Saving...' : isEditing ? 'Save changes' : 'Save venue'}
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
