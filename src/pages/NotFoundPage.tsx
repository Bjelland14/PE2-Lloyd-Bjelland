import { Link } from 'react-router-dom';

export default function NotFoundPage() {
    return (
        <div className="mx-auto max-w-xl px-6 py-20 text-center">
            <title>Page not found | Holidaze</title>

            <p className="font-serif text-7xl text-primary" aria-hidden="true">
                404
            </p>
            <h1 className="mt-4 text-4xl">Page not found</h1>
            <p className="mt-3 text-muted">The page you are looking for does not exist or has been moved.</p>
            <Link
                to="/"
                className="mt-8 inline-flex h-12 items-center rounded-xl bg-primary px-8 font-semibold text-white hover:bg-primary-dark"
            >
                Back to venues
            </Link>
        </div>
    );
}
