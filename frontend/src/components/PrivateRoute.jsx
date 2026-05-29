import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) return <div>Loading...</div>;

    // If not logged in → redirect to login
    return user ? children : <Navigate to='/login' />;
};

export default PrivateRoute;