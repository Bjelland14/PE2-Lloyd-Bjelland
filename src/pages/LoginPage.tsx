import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { loginUser } from '../api/auth';
import { useAuth } from '../hooks/useAuth';

const inputClass = 'mt-1 block w-full rounded-xl border border-field px-4 py-3';

export default function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const justRegistered = location.state?.registered === true;

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Please fill in both email and password.');
            return;
        }

        setIsSubmitting(true);
        try {
            const user = await loginUser({ email, password });
            login(user);
            navigate(location.state?.from ?? '/profile');
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="mx-auto max-w-6xl px-6 py-8 md:py-12">
            <title>Log in | Holidaze</title>
            <Link to="/" className="font-medium text-primary hover:underline">
                &larr; Back to venues
            </Link>
            <div className="mt-6 grid items-center gap-10 md:grid-cols-2">
                <div className="relative hidden h-150 overflow-hidden rounded-2xl bg-primary-dark md:block">
                    <img src="/login.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
                    <div
                        className="absolute inset-0 bg-linear-to-t from-primary-dark/90 via-primary-dark/40 to-primary-dark/60"
                        aria-hidden="true"
                    />
                    <div className="absolute bottom-0 p-8">
                        <p className="font-serif text-3xl text-white">Welcome back</p>
                        <p className="mt-2 text-white/90">
                            Log in to book venues, see your trips and manage your venues.
                        </p>
                    </div>
                </div>

                <div className="mx-auto w-full max-w-md">
                    <h1 className="text-4xl">Log in</h1>

                    {justRegistered && (
                        <div className="mt-6 rounded-xl bg-green-50 p-4 text-green-800" role="status">
                            Account created. Please log in.
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="mt-6 space-y-6 rounded-xl border border-line bg-white p-6"
                    >
                        <div>
                            <label htmlFor="email" className="font-semibold">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="font-semibold">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                className={inputClass}
                            />
                        </div>

                        {error && (
                            <div className="rounded-xl bg-red-50 p-4 text-danger" role="alert">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full rounded-xl bg-primary px-5 py-3 font-semibold text-white hover:bg-primary-dark disabled:opacity-60"
                        >
                            {isSubmitting ? 'Logging in...' : 'Log in'}
                        </button>

                        <div className="border-t border-line pt-6 text-center">
                            <p className="text-muted">No account yet?</p>
                            <Link
                                to="/register"
                                className="mt-3 flex h-12 w-full items-center justify-center rounded-xl border-2 border-primary font-semibold text-primary hover:bg-primary-tint"
                            >
                                Create an account
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
