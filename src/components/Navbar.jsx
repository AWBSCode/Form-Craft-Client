import { NavLink } from "react-router";
import logo from "../../public/logo.png";
import { useAuth } from "../hooks/AuthContext";

export default function Navbar() {
    const auth = useAuth();
    let authContent = (
        <>
            <NavLink to="/login" className="text-ink hover:text-ink-muted">
                Login
            </NavLink>
            <NavLink to="/signup" className="text-ink hover:text-ink-muted">
                Register
            </NavLink>
        </>
    );

    if (auth.isLoggedin) {
        authContent = (
            <>
                <NavLink to="/me" className="text-ink hover:text-ink-muted">
                    {auth.user.username}
                </NavLink>
            </>
        );
    }

    return (
        <nav className="flex justify-between w-full items-center p-4 bg-surface-subtle ">
            {/* Logo */}
            <div className="w-[150px]">
                <img src={logo} alt="Form Craft" loading="lazy" />
            </div>
            {/* Navigation Links */}
            <div className="flex gap-4">
                <NavLink to="/" className="text-ink hover:text-ink-muted">
                    Home
                </NavLink>
                <NavLink
                    to="/new-form"
                    className="text-ink hover:text-ink-muted"
                >
                    Create a Form
                </NavLink>
                <NavLink
                    to="/my-forms"
                    className="text-ink hover:text-ink-muted"
                >
                    Your Forms
                </NavLink>
            </div>
            {/* Login / Register / Profile */}
            <div className="flex gap-4">{authContent}</div>
        </nav>
    );
}
