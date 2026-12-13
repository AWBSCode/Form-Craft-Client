import { Outlet } from "react-router";
import Navbar from "./Navbar";
import { AuthProvider } from "../hooks/AuthContext";

export default function MainLayout() {
    return (
        <AuthProvider>
            <div className="bg-surface flex min-h-screen flex-col m-0 p-0">
                <Navbar />
                <main className="flex flex-col gap-1">
                    <Outlet />
                </main>
            </div>
        </AuthProvider>
    );
}
