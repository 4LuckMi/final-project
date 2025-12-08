import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProfileComp from "../pages/profileComp/ProfileComp";
import LoginComponent from "../pages/admin/login";
import Dashboard from "../pages/admin/dashboard";

export default function Router() {
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<ProfileComp/>}/>
                <Route path="/login" element={<LoginComponent/>}/>
                <Route path="/dashboard" element={<Dashboard/>}/>

            </Routes>
        </BrowserRouter>
    )
}