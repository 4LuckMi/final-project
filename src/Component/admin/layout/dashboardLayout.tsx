import { Outlet } from "react-router-dom"
import SideBar from "../organism/sideBar"

export default function DashboardLayout(){
    return(
        <div>
            <div className="flex">
                <SideBar/>
                <div className="flex-1 ml-64 p-6">
                    <Outlet />
                </div>
            </div>
    </div>
    )
}