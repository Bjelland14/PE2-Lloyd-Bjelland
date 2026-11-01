import { Routes, Route } from 'react-router-dom';

function Home() {
    return (
        <div className="container py-5">
            <h1>Holidaze</h1>
            <p className="text-body-secondary">Find your next getaway with Holidaze!</p>
            <button className="btn btn-primary me-2">Search</button>
            <button className="btn btn-warning">Book Now</button>
        </div>
    );
}

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
        </Routes>
    );
}