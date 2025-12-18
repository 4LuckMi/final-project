import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProfileComp from "../pages/profileComp/ProfileComp";
import LoginComponent from "../pages/admin/login";
import Dashboard from "../pages/admin/dashboard";
import DashboardLayout from "../Component/admin/layout/dashboardLayout";
import NotFound from "../pages/notFound/NotFound";
import ManageTalent from "../pages/admin/manageTalent";
import Bookings from "../pages/admin/booking";
import Transaction from "../pages/admin/transaction";
import AdminAccountPage from "../pages/admin/adminAcoount";
import AuthGuard from "./authGuard";
import AccountCLient from "../pages/admin/accountClient";
import SchedulePage from "../pages/admin/schedule";

export default function Router() {
    return(
        <BrowserRouter>
                <Routes>
                        <Route path="/" element={<ProfileComp/>}/>
                        <Route path="/login" element={<LoginComponent/>}/>
                        <Route element={<AuthGuard/>}>
                            <Route element={<DashboardLayout/>}>
                                <Route path="/dashboard" element={<Dashboard/>}/>
                                <Route path="/schedule" element={<SchedulePage/>}/>
                                <Route path="/talents" element={<ManageTalent/>}/>
                                <Route path="/bookings" element={<Bookings/>}/>
                                <Route path="/transactions" element={<Transaction/>}/>
                                <Route path="/admins" element={<AdminAccountPage/>}/>  
                                <Route path="/users" element={<AccountCLient/>}/>
                            </Route>
                        </Route>
                    <Route path="*" element={<NotFound/>}/>
                </Routes>
        </BrowserRouter>
    )
}