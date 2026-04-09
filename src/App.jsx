import React from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import LoginPage from "./LoginPage";
import Dashboard from "./Dashboard";
import "./App.css";

const MainApp = () => {
  const { isLoggedIn } = useAuth();

  return isLoggedIn ? <Dashboard /> : <LoginPage />;
};

function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

export default App;