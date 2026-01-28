import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse user from local storage", e);
                localStorage.removeItem("user");
            }
        }
        setLoading(false);
    }, []);

    // LOGIN
    const login = async (username, password) => {
        try {
            console.log("🚀 Attempting login with:", { username, password });

            console.log("🚀 Request URL:", `${api.defaults.baseURL}/auth/login`);
            const res = await api.post("/auth/login", { username, password });

            console.log("✅ Login Response Data:", res.data); // DEBUG Response

            // Expected response: { token: "...", username: "...", role: "admin" }
            const { token, username: userName, role } = res.data;

            if (!token || !role) {
                console.error("❌ Mismatch response structure!", res.data);
                throw new Error("Structure response tidak sesuai (Butuh token & role)");
            }

            const userData = { username: userName, role };
            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(userData));
            setUser(userData);

            return { success: true, role: role };
        } catch (error) {
            console.error("❌ Login failed FULL ERROR:", error);
            if (error.response) {
                console.error("❌ Response Data:", error.response.data);
                console.error("❌ Response Status:", error.response.status);
                console.error("❌ Response Headers:", error.response.headers);
            } else if (error.request) {
                console.error("❌ No Response Received (Network Error?)", error.request);
            } else {
                console.error("❌ Request Setup Error", error.message);
            }

            return {
                success: false,
                message: error.response?.data?.message || error.message || "Login failed"
            };
        }
    };

    // LOGOUT
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        window.location.href = "/"; // Force redirect to login
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
