import { useState } from "react";
import Input from "../components/Input";
import validatePassword from "../utils/validatePassword";
import { NavLink, useNavigate } from "react-router";
import api from "../utils/api";

export default function Signup() {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [passwordValid, setPasswordValid] = useState(false); // bool or object
    const [errorMsg, setErrorMsg] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    let navigate = useNavigate();

    const handleChange = (e, field) => {
        setFormData({ ...formData, [field]: e.target.value });

        if (field === "password") {
            const passObj = validatePassword(e.target.value);
            console.log(passObj);

            setPasswordValid(passObj);
        }
    };

    const handleConfirmPassword = (e) => {
        if (e.target.value !== formData.password) {
            setErrorMsg("The password is different form password confirmation");
        } else {
            setErrorMsg("");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await api.post("/auth/register", {
                ...formData,
            });

            if (res.data.status == "success") {
                navigate("/login");
            }
        } catch ({ response }) {
            setErrorMsg(response.data.message);
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-[80vh] items-center justify-center bg-surface flex-col gap-4">
            <h1 className="text-4xl font-bold text-ink">Signup</h1>
            <p className="text-lg text-gray-400">
                Create an account to start building your forms!
            </p>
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
                    label="Username"
                    type="text"
                    placeholder="Enter your username"
                    onChange={(e) => handleChange(e, "username")}
                />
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
                {/* monitor password validity */}
                {passwordValid && (
                    <ul className="w-full border px-3">
                        {Object.keys(passwordValid).map((term) => {
                            return (
                                <li
                                    key={term}
                                    className={`${
                                        passwordValid[term].isValid
                                            ? "text-green-500"
                                            : "text-red-500"
                                    } list-disc`}
                                >
                                    {passwordValid[term].message}
                                </li>
                            );
                        })}
                    </ul>
                )}
                <Input
                    label="Confirm Password"
                    type="password"
                    placeholder="Confirm your password"
                    onChange={(e) => handleChange(e, "confirmPassword")}
                    onBlur={handleConfirmPassword}
                />
                <button
                    type="submit"
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:bg-black"
                    disabled={isLoading}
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
