import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api/auth';

interface FormErrors {
    name?: string;
    email?: string;
    password?: string;
}

function validate(name: string, email: string, password: string): FormErrors {
    const errors: FormErrors = {};

    if (!/^\w+$/.test(name)) {
        errors.name = 'Username can only contain letters, numbers and underscore.';
    }

    if (!email.toLowerCase().endsWith('@stud.noroff.no')) {
        errors.email = 'Email must end with @stud.noroff.no';
    }

    if (password.length < 8) {
        errors.password = 'Password must be at least 8 characters';
    }

    return errors;
}

const inputClass = 'mt-1 block w-full rounded-xl border px-4 py-3';

export default function RegisterPage() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [venueManager, setVenueManager] = useState(false);
    const [errors, setErrors] = useState<FormErrors>({});
    const [apiError, setApiError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setApiError('');

        const formErrors = validate(name, email, password);
        setErrors(formErrors);
        if (Object.keys(formErrors).length > 0) return;

        setIsSubmitting(true);
        try {
            await registerUser({ name, email, password, venueManager });
            navigate('/login', { state: { registered: true } });
        } catch (err) {
            setApiError((err as Error).message);
        } finally {
            setIsSubmitting(false);
        }
    }
    return (
        <div className="mx-auto max-w-6xl px-6 py-8 md:py-12">
            <title>Create an account | Holidaze</title>
            <Link to="/" className="font-medium text-primary hover:underline">
                &larr; Back to venues
            </Link>

            <div className="mt-6 grid items-center gap-10 md:grid-cols-2">
                <div className="relative hidden h-150 overflow-hidden rounded-2xl bg-primary-dark md:block">
                    <img
                        src="/register.webp"
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover object-[center_75%]"
                    />
                    <div
                        className="absolute inset-0 bg-linear-to-t from-primary-dark/90 via-primary-dark/40 to-primary-dark/60"
                        aria-hidden="true"
                    />
                    <div className="absolute bottom-0 p-8">
                        <p className="font-serif text-3xl text-white">Start your getaway</p>
                        <p className="mt-2 text-white/90">
                            Create an account to book unique stays or rent out your own venue.
                        </p>
                    </div>
                </div>

                <div className="mx-auto w-full max-w-lg">
                    <h1 className="text-4xl">Create an account</h1>
                    <p className="mt-2 text-muted">You need a stud.noroff.no email to register.</p>

                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="mt-8 space-y-6 rounded-xl border border-line bg-white p-6"
                    >
                        <fieldset>
                            <legend className="font-semibold">I want to</legend>
                            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <label
                                    className={`flex cursor-pointer gap-3 rounded-xl border-2 p-4 ${!venueManager ? 'border-primary bg-primary-tint' : 'border-line'}`}
                                >
                                    <input
                                        type="radio"
                                        name="role"
                                        checked={!venueManager}
                                        onChange={() => setVenueManager(false)}
                                        className="mt-1 accent-primary"
                                    />
                                    <span>
                                        <span className="block font-semibold">Book venues</span>
                                        <span className="text-sm text-muted">Customer</span>
                                    </span>
                                </label>

                                <label
                                    className={`flex cursor-pointer gap-3 rounded-xl border-2 p-4 ${venueManager ? 'border-primary bg-primary-tint' : 'border-line'}`}
                                >
                                    <input
                                        type="radio"
                                        name="role"
                                        checked={venueManager}
                                        onChange={() => setVenueManager(true)}
                                        className="mt-1 accent-primary"
                                    />
                                    <span>
                                        <span className="block font-semibold">Rent out venues</span>
                                        <span className="text-sm text-muted">Venue manager</span>
                                    </span>
                                </label>
                            </div>
                        </fieldset>

                        <div>
                            <label htmlFor="name" className="font-semibold">
                                Username
                            </label>
                            <input
                                id="name"
                                autoComplete="username"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                aria-invalid={Boolean(errors.name)}
                                aria-describedby={errors.name ? `name-error` : undefined}
                                className={`${inputClass} ${errors.name ? 'border-danger' : 'border-field'}`}
                            />
                            {errors.name && (
                                <p id="name-error" className="mt-1 text-sm text-danger">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="email" className="font-semibold">
                                Email
                            </label>
                            <input
                                id="email"
                                autoComplete="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                aria-invalid={Boolean(errors.email)}
                                aria-describedby={errors.email ? 'email-error' : undefined}
                                className={`${inputClass} ${errors.email ? 'border-danger' : 'border-field'}`}
                            />
                            {errors.email && (
                                <p id="email-error" className="mt-1 text-sm text-danger">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="password" className="font-semibold">
                                Password
                            </label>
                            <input
                                id="password"
                                autoComplete="new-password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                aria-invalid={Boolean(errors.password)}
                                aria-describedby={errors.password ? `password-error` : undefined}
                                className={`${inputClass} ${errors.password ? 'border-danger' : 'border-field'}`}
                            />
                            {errors.password && (
                                <p id="password-error" className="mt-1 text-sm text-danger">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {apiError && (
                            <div className="rounded-xl bg-red-50 p-4 text-danger" role="alert">
                                {' '}
                                {apiError}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full rounded-xl bg-primary px-5 py-3 font-semibold text-white hover:bg-primary-dark disabled:opacity-60"
                        >
                            {isSubmitting ? 'Creating account...' : 'Create account'}
                        </button>

                        <div className="border-t border-line pt-6 text-center">
                            <p className="text-muted">Already have an account?</p>
                            <Link
                                to="/login"
                                className="mt-3 flex h-12 w-full items-center justify-center rounded-xl border-2 border-primary font-semibold text-primary hover:bg-primary-tint"
                            >
                                Log in
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
