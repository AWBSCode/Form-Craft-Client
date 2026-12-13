/* eslint-disable react-refresh/only-export-components */
import React, { useContext, useLayoutEffect, useState } from "react";
import api from "../utils/api";

const PUBLIC_AUTH_ROUTES = [
    "/auth/login",
    "/auth/signup",
    "/auth/register",
    "/auth/refresh",
];

export const AuthContext = React.createContext();

export function useAuth() {
    return useContext(AuthContext);
}
let initialRefreshPromise = null;
export function AuthProvider({ children }) {
    const [user, setUser] = useState();
    const [token, setToken] = useState();
    const [isLoading, setIsLoading] = useState(true);

    useLayoutEffect(() => {
        let isMounted = true;

        const initAuth = async () => {
            try {
                // Reuse the in-flight request if Strict Mode double-invokes this effect
                if (!initialRefreshPromise) {
                    initialRefreshPromise = api
                        .post("/auth/refresh")
                        .finally(() => {
                            initialRefreshPromise = null;
                        });
                }

                const { data } = await initialRefreshPromise;

                if (isMounted) {
                    setToken(data.accessToken);
                    if (data.user) setUser(data.user);
                }
            } catch {
                if (isMounted) {
                    setToken(null);
                    setUser(null);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        initAuth();

        return () => {
            isMounted = false;
        };
    }, []);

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

                const isPublicAuthRoute = PUBLIC_AUTH_ROUTES.some((route) =>
                    originalRequest?.url?.includes(route),
                );

                console.log(isPublicAuthRoute, originalRequest?.url);
                console.log("tesst");

                // Only attempt token refresh on protected routes
                if (
                    error.response?.status === 401 &&
                    !originalRequest._retry &&
                    !isPublicAuthRoute
                ) {
                    console.log("entered");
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
                isLoading,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
