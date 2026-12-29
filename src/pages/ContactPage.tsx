import { useState, type SubmitEvent } from 'react';

interface ContactErrors {
    name?: string;
    email?: string;
    message?: string;
}

export default function ContactPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState<ContactErrors>({});
    const [isSent, setIsSent] = useState(false);

    function validate() {
        const newErrors: ContactErrors = {};
        if (!name.trim()) newErrors.name = 'Please enter your name.';
        if (!email.includes('@')) newErrors.email = 'Please enter a valid email address.';
        if (message.trim().length < 10) newErrors.message = 'Your message must be at least 10 characters.';
        return newErrors;
    }

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const newErrors = validate();
        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            setIsSent(false);
            return;
        }

        setIsSent(true);
        setName('');
        setEmail('');
        setMessage('');
    }

    return (
        <div className="mx-auto max-w-xl px-6 py-12">
            <title>Contact | Holidaze</title>
            <h1 className="text-4xl">Contact us</h1>
            <p className="mt-2 text-muted">Questions about a booking or your venue? Send us a message.</p>

            {isSent && (
                <p className="mt-6 rounded-xl bg-green-50 p-4 text-green-800" role="status">
                    Thanks for reaching out! We will contact you soon.
                </p>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-semibold">
                        Name
                    </label>
                    <input
                        id="name"
                        autoComplete="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        aria-invalid={errors.name ? true : undefined}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className="mt-1 h-12 w-full rounded-xl border border-field bg-white px-4"
                    />
                    {errors.name && (
                        <p id="name-error" className="mt-1 text-sm text-danger">
                            {errors.name}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="email" className="block text-sm font-semibold">
                        Email
                    </label>
                    <input
                        id="email"
                        autoComplete="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={errors.email ? true : undefined}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className="mt-1 h-12 w-full rounded-xl border border-field bg-white px-4"
                    />
                    {errors.email && (
                        <p id="email-error" className="mt-1 text-sm text-danger">
                            {errors.email}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="message" className="block text-sm font-semibold">
                        Message
                    </label>
                    <textarea
                        id="message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        aria-invalid={errors.message ? true : undefined}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        className="mt-1 w-full rounded-xl border border-field bg-white px-4 py-3"
                    />
                    {errors.message && (
                        <p id="message-error" className="mt-1 text-sm text-danger">
                            {errors.message}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    className="h-12 w-full rounded-xl bg-primary font-semibold text-white hover:bg-primary-dark"
                >
                    Send message
                </button>
            </form>
        </div>
    );
}
