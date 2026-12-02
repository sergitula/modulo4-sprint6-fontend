import { Navigate } from 'react-router';
import { useAuthContext } from '../../context/AuthContext';

const PrivateRoute = ({ children }) => {
    const { user } = useAuthContext();
    return user ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;