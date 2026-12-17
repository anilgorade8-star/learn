const { useContext } = require("react");
import React from 'react';
import { useState } from 'react';

const AuthContext = useContext();



export const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(localStorage.getItem("token"));

    const login = (newtoken) => {
        localStorage.setItem(token, "newToken")
        setToken(newtokentoken)
    }
    const logout = () => {

        localStorage.removeItem("token");

        setToken(null);
    };

    return (
        <AuthContext.Provider
            value={{
                token,
                login,
                logout,
                isAuthenticated: !!token
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};