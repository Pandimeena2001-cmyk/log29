import React from "react";
import { useAuth } from "./context/AuthContext";

const LoginPage = () => {
  const { login } = useAuth();

  return (
    <div className="container">
      <h1>Login Page</h1>
      <button onClick={login}>Login</button>
    </div>
  );
};

export default LoginPage;