/* eslint-disable react-refresh/only-export-components */
import React, { useContext, useEffect, useLayoutEffect, useState } from "react";
import api from "../utils/api";

export const AuthContext = React.createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState();
    const [token, setToken] = useState();

    useEffect(() => {
        const fetchMe = async () => {
            try {
                const res = await api.post("/auth/refersh");
                setToken(res.data.token);
                setUser(res.data.user);
            } catch {
                setToken(null);
                setUser(null);
            }
        };

        fetchMe();
    }, []);

    // 2. TRIGGER ON 401 RESPONSES (handles mid-session token expiry)
    useLayoutEffect(() => {
        // Attach current accessToken to every outgoing request
        const requestInterceptor = api.interceptors.request.use((config) => {
            if (token && !config.headers.Authorization) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        });

        let refreshPromise = null;

        const responseInterceptor = api.interceptors.response.use(
            (response) => response,
            async (error) => {
                const originalRequest = error.config;

                // Only intercept 401s, avoid infinite loops on /refresh, and retry once
                if (
                    error.response?.status === 401 &&
                    !originalRequest._retry &&
                    !originalRequest.url.includes("/auth/refresh")
                ) {
                    originalRequest._retry = true;

                    try {
                        // Deduplicate concurrent refresh calls
                        if (!refreshPromise) {
                            refreshPromise = api
                                .post("/auth/refresh")
                                .finally(() => {
                                    refreshPromise = null;
                                });
                        }

                        const { data } = await refreshPromise;
                        setToken(data.token);

                        // Retry the original failed request with the new token
                        originalRequest.headers.Authorization = `Bearer ${data.token}`;
                        return api(originalRequest);
                    } catch (refreshError) {
                        // Refresh token expired or revoked -> log user out
                        setToken(null);
                        setUser(null);
                        return Promise.reject(refreshError);
                    }
                }

                return Promise.reject(error);
            },
        );

        return () => {
            api.interceptors.request.eject(requestInterceptor);
            api.interceptors.response.eject(responseInterceptor);
        };
    }, [token]);

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                isLoggedin: Boolean(user),
                token,
                setToken,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
