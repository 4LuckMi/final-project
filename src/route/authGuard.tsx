import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore, useIsHydrated } from "../store/auth.store";

export default function AuthGuard(){
    const {isLogin} = useAuthStore();
    const isHydrated = useIsHydrated();

    if(!isHydrated) {
        return <div>Loading Authentication...</div>
    }

    if(!isLogin) {
       return <Navigate to="/login" replace />;
    }

    return <Outlet/>

}