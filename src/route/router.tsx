import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProfileComp from "../pages/profileComp/ProfileComp";
import LoginComponent from "../pages/admin/login";
import Dashboard from "../pages/admin/dashboard";
import DashboardLayout from "../Component/admin/layout/dashboardLayout";
import { AuthProvider } from "../contexts/AuthContext";
import NotFound from "../pages/notFound/NotFound";

export default function Router() {
    return(
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                        <Route path="/" element={<ProfileComp/>}/>
                        <Route path="/login" element={<LoginComponent/>}/>
                    <Route element={<DashboardLayout/>}>
                        <Route path="/dashboard" element={<Dashboard/>}/>
                    </Route>
                    <Route path="*" element={<NotFound/>}/>
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    )
}