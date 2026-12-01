import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export function ProtectedRoute({ children }) {
    const { usuario } = useAuth();

    if (!usuario) {
        return <Navigate to="/login" />;
        
    }

    return children;
}