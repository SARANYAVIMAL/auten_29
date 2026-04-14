import React, { createContext, useState } from "react";

// Create Context
export const AuthContext = createContext();

// Create Provider
export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userToken, setUserToken] = useState(null);

  // Login function
  const login = () => {
    setIsLoggedIn(true);
    setUserToken("dummy-token-123");
  };

  // Logout function
  const logout = () => {
    setIsLoggedIn(false);
    setUserToken(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, userToken, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};