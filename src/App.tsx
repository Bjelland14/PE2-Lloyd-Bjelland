import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import VenuePage from './pages/VenuePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import ManageVenuesPage from './pages/ManageVenuesPage';
import VenueFormPage from './pages/VenueFormPage';
import BookingConfirmedPage from './pages/BookingConfirmedPage';
import NotFoundPage from './pages/NotFoundPage';
import ContactPage from './pages/ContactPage';

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/venues/:id" element={<VenuePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/contact" element={<ContactPage />} />


                <Route element={<ProtectedRoute />}>
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/booking-confirmed" element={<BookingConfirmedPage />} />   
                </Route>
            
                <Route element ={<ProtectedRoute requireManager /> }>
                    <Route path="/manage" element={<ManageVenuesPage /> } />
                    <Route path="/manage/new" element ={<VenueFormPage /> } />
                    <Route path="/manage/:id/edit" element={<VenueFormPage />} />
                </Route>

                <Route path="*" element={<NotFoundPage /> } />
            
            </Route>
        </Routes>
    );
}