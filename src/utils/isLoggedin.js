import axios from "axios";
import { createContext, useContext, useState, useEffect } from "react";
import { API_URL } from "./constants";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function checkAuth() {
            try {
                const res = await axios(`${API_URL}/auth/me`, {
                    withCredentials: true,
                });

                if (res.ok) {
                    setUser(res.data.data);
                } else {
                    setUser(null);
                }
                // eslint-disable-next-line no-unused-vars
            } catch (err) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        }

        checkAuth();
    }, []);

    return (
        <AuthContext.Provider value={{ user, setUser, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
