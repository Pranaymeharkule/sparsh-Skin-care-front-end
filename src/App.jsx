import "./App.css";


import {
  BrowserRouter as Router, // Ensure BrowserRouter is imported
} from "react-router-dom";
import "./App.css";
import React from "react";
import PublicRoute from "./routes/PublicRoute";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./themes";
import { AuthProvider } from "./context/AuthContext";
import AuthModal from "./components/auth/AuthModel";

function App() {
  return (
    <Router>
      <ThemeProvider theme={theme}>
        <AuthProvider>
          <PublicRoute />
          <AuthModal />
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
