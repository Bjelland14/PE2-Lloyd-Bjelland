import { useState, type SubmitEvent } from 'react';
import { updateAvatar } from '../../api/profiles';
import { useAuth } from '../../hooks/useAuth';

export default function AvatarForm() {
    const { user, login } = useAuth();
    const [url, setUrl] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!user) return null;

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setError('');
        setSuccess('');

        if (!url.trim().startsWith('https://')) {
            setError('Please enter an image URL that starts with https://');
            return;
        }
        if (!user) return;

        setIsSubmitting(true);
        try {
            const profile = await updateAvatar(user.name, url.trim(), user.accessToken);
            login({ ...user, avatar: profile.avatar });
            setUrl('');
            setSuccess('Your avatar has been updated.');
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="mt-6 border-t border-line pt-6">
            <h2 className="text-xl">Update avatar</h2>

            <label htmlFor="avatar-url" className="mt-3 block text-sm font-semibold">
                Image URL
            </label>
            <input
                id="avatar-url"
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://..."
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'avatar-error' : undefined}
                className="mt-1 h-12 w-full rounded-xl border border-field px-4"
            />

            {error && (
                <p id="avatar-error" className="mt-2 text-sm text-danger" role="alert">
                    {error}
                </p>
            )}
            {success && (
                <p className="mt-2 text-sm text-green-800" role="status">
                    {success}
                </p>
            )}

            <button
                type="submit"
                disabled={isSubmitting}
                className="mt-4 h-12 w-full rounded-xl bg-primary font-semibold text-white hover:bg-primary-dark disabled:opacity-60"
            >
                {isSubmitting ? 'Saving...' : 'Save avatar'}
            </button>
        </form>
    );
}
