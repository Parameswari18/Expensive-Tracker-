import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import styled from "styled-components";

import { GlobalProvider } from "./context/globalContext";
import { AuthProvider } from "./context/authContext";
import { GlobalStyle } from "./styles/GlobalStyle";

import PrivateRoute from "./components/PrivateRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Navbar from "./components/Navbar/Navbar";
import Dashboard from "./components/Dashboard/Dashboard";
import Income from "./components/Income/Income";
import Expense from "./components/Expense/Expense";
import History from "./components/History/History";

// The main app shell shown after login
function AppShell() {
  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "dashboard": return <Dashboard />;
      case "income":    return <Income />;
      case "expense":   return <Expense />;
      case "history":   return <History />;
      default:          return <Dashboard />;
    }
  };

  return (
    <AppStyled>
      <Navbar active={activePage} setActive={setActivePage} />
      <main>{renderPage()}</main>
    </AppStyled>
  );
}

function App() {
  return (
    // AuthProvider wraps everything so auth state is available everywhere
    <AuthProvider>
      <GlobalProvider>
        <GlobalStyle />
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/login"    element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected route — redirects to /login if not authenticated */}
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <AppShell />
                </PrivateRoute>
              }
            />

            {/* Catch-all: redirect unknown paths to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </GlobalProvider>
    </AuthProvider>
  );
}

const AppStyled = styled.div`
  display: flex;
  min-height: 100vh;
  background: var(--bg-primary);

  main {
    flex: 1;
    display: flex;
    overflow: hidden;
  }
`;

export default App;
