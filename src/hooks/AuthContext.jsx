import {
    createContext,
    useContext,
    useState,
    // useEffect,
    useCallback,
} from "react";
import axios from "axios";
import { API_URL } from "../utils/constants";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Reusable session check (runs on mount, and can be called manually if needed)
    const checkAuth = useCallback(async () => {
        try {
            const res = await axios.get(`${API_URL}/me`);
            setUser(res.data.user ?? res.data); // Adjust based on your API response shape
        } catch {
            setUser(null);
        } finally {
            setLoading(false);
        }
    }, []);

    // useEffect(() => {
    //     checkAuth();
    // }, [checkAuth]);

    const login = async (credentials) => {
        // Backend sets the HttpOnly JWT cookie and returns the user payload
        const res = await axios.post(`${API_URL}/login`, credentials);
        const userData = res.data.user ?? res.data;
        setUser(userData);
        return userData;
    };

    const signup = async (formData) => {
        // Backend creates user, sets the HttpOnly JWT cookie, and returns the user payload
        const res = await axios.post(`${API_URL}/register`, formData, {
            withCredentials: true,
        });
        const userData = res.data.user ?? res.data;
        setUser(userData);
        return userData;
    };

    const logout = async () => {
        await api.post("/logout"); // Backend clears the HttpOnly cookie
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: Boolean(user),
                loading,
                login,
                signup,
                logout,
                checkAuth,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
