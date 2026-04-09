import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userToken, setUserToken] = useState(null);

  const login = () => {
    setIsLoggedIn(true);
    setUserToken("dummy-token-12345");
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserToken(null);
  };

  return (
    <AuthContext.Provider
      value={{ isLoggedIn, userToken, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);