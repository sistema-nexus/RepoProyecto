import React, { useState } from "react";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [screen, setScreen] = useState("login");
  const [user, setUser] = useState(null);

  return screen === "login" ? (
    <LoginForm onLogin={(u) => { setUser(u); setScreen("dashboard"); }} />
  ) : (
    <Dashboard user={user} onLogout={() => setScreen("login")} />
  );
}
