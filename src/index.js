import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // you can keep this minimal or even empty

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

