import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

interface ProtectedRouteProps {
    requireManager?: boolean;
}

export default function ProtectedRoute({ requireManager = false }: ProtectedRouteProps) {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (requireManager && !user.venueManager) {
        return <Navigate to="/profile" replace />;
    }

    return <Outlet />;
}
