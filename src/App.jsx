import {
  BrowserRouter as Router, // Ensure BrowserRouter is imported
} from "react-router-dom";
import './App.css'
import React from "react";
import PublicRoute from "./routes/PublicRoute";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./themes";

function App() {
  return (
    <Router>
      <ThemeProvider theme={theme}>

      <PublicRoute />
      </ThemeProvider>
    </Router>
  );
}

export default App
