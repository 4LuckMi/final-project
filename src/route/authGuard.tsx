import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthGuard() {
    const { isLogin } = useAuth();

    if (!isLogin) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}