import { useState } from'react';
import type { SubmitEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { loginUser } from '../api/auth';
import { useAuth } from '../hooks/useAuth';

const inputClass = 'mt-1 block w-full rounded-xl border border-field px-4 py-3';

export default function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth ();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState ('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const justRegistered = location.state?.registered === true;

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setError('');

        if (!email || !password ) {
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
       }  finally { 
             setIsSubmitting(false);                   
        }
    }

    return (
        <div className="mx-auto max-w-md px-6 py-12">
            <title>Log in | Holidaze</title>
            <h1 className="text-4xl">Log in</h1>

            {justRegistered && (
                <div className="mt-6 rounded-xl bg-green-50 p-4 text-green-800" role="status">
                     Account created. Please log in.
                </div>        
            )}
     
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6 rounded-xl border border-line bg-white p-6">
                <div>
                    <label htmlFor="email" className="font-semibold">Email</label>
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
                    <label htmlFor="password" className="font-semibold">Password</label>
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
                    <div className="rounded-xl bg-red-50 p-4 text-danger" role="alert">{error} </div>
                  )}
                    
                  <button
                     type="submit"
                     disabled={isSubmitting}
                     className="w-full rounded-xl bg-primary px-5 py-3 font-semibold text-white hover:bg-primary-dark disabled:opacity-60"
                    >

                        {isSubmitting ? 'Logging in...' : 'Log in'}
                    </button>

                    <p className="text-center text-muted">
                        No account yet? <Link to="/register" className= "font-semibold text-primary underline">Register here</Link>
                    </p>
                    
                      </form>
                    </div>    
        );
}
