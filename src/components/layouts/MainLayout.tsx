import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"

const MainLayout: React.FC = () => {
    return (
        <div className="flex h-screen">
            {/* 20% Sidebar */}
            <aside className="w-[320px] border-r shrink-0">
                <Sidebar />
            </aside>

            {/* 80% Content */}
            <main className="flex-1 overflow-hidden">
                <Outlet />
            </main>
        </div>
    )
}

export default MainLayout