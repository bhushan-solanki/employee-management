import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "./app/store";
import App from "./App";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  React.createElement(
    Provider,
    { store },
    React.createElement(BrowserRouter, null, React.createElement(App)),
  ),
);
