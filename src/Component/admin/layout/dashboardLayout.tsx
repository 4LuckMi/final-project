import { Outlet } from "react-router-dom"
import SideBar from "../organism/sideBar"
export default function DashboardLayout(){
    return(
        <div className="min-h-screen bg-[#F7FAFC]">
            <SideBar/>
                        <div 
                className={`
                    flex-1 p-6 transition-all duration-300 
                    
                    /* KRITIS: Hapus ml-64 di mobile, terapkan hanya di layar besar (lg) */
                    lg:ml-64 
                `}
            >
                <Outlet />
            </div>
        </div>
    );
}