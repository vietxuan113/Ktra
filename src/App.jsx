import React from "react";
import "./App.css";
import { BrowserRouter } from "react-router-dom";
import AppRouters from "./router/AppRouters";
import "./assets/css/form.css"
import "./assets/css/table.css"


function App() {
  return (
    <BrowserRouter>
      <AppRouters/>
    </BrowserRouter>
  );
}

export default App;
