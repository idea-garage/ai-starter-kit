import { useState } from "react";
import { AuthPage } from "@/components/AuthPage";
import { MainApp } from "@/components/MainApp";

const Index = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <AuthPage onLogin={handleLogin} />;
  }

  return <MainApp onLogout={handleLogout} />;
};

export default Index;
