import { useState } from "react";
import Input from "../components/Input";
import { NavLink, useNavigate } from "react-router";
import api from "../utils/api";
import { useAuth } from "../hooks/AuthContext";

export default function Login() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const auth = useAuth();
    const [errorMsg, setErrorMsg] = useState("");
    const [isLoading, setLoading] = useState(false);
    let navigate = useNavigate();

    const handleChange = (e, field) => {
        setFormData({ ...formData, [field]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await api.post("/auth/login", {
                ...formData,
            });

            auth.setToken(res.data.accessToken);
            auth.setUser(res.data.user);

            navigate("/");
        } catch ({ response }) {
            setErrorMsg(response.data.message);
            setLoading(false);
        }
    };
    return (
        <div className="flex min-h-[80vh] items-center justify-center bg-surface flex-col gap-4">
            <h1 className="text-4xl font-bold text-ink">Login</h1>
            <p className="text-lg text-gray-400">Welcome again!</p>
            {errorMsg && (
                <p className="p-2 w- rounded text-white bg-red-500 max-w-[500px]">
                    {errorMsg}
                </p>
            )}
            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 w-full max-w-sm"
            >
                <Input
                    label="Email"
                    type="email"
                    placeholder="Enter your email"
                    onChange={(e) => handleChange(e, "email")}
                />
                <Input
                    label="Password"
                    type="password"
                    placeholder="Enter your password"
                    onChange={(e) => handleChange(e, "password")}
                />
                <button
                    type="submit"
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                    disabled={isLoading || auth.isLoading}
                >
                    Sign Up
                </button>
            </form>

            <p>
                Already have an account?{" "}
                <NavLink to="/login" className="text-primary underline">
                    Log in
                </NavLink>
            </p>
        </div>
    );
}
