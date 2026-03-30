import PropTypes from 'prop-types';
import { Navigate, useLocation } from 'react-router-dom';

const PrivateRoute = ({ children }) => {

    const userEmail = localStorage.getItem("userEmail")
    const location = useLocation()

    if (!userEmail) {
        return <Navigate to="/login" state={{ from: location }} />
    }

    // ✅ Logged in → allow access
    return children;
};

PrivateRoute.propTypes = {
    children: PropTypes.node
};

export default PrivateRoute;