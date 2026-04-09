import React from "react";
import { useAuth } from "./context/AuthContext";

function Dashboard() {
  const { isLoggedIn } = useAuth();

  return <h2>{isLoggedIn ? "Welcome Admin" : "Please Login"}</h2>;
}

export default Dashboard;