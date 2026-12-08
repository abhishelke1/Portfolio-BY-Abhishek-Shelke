import React from "react";
import ReactDOM from "react-dom/client";
import './index.css';
import App from "./App";
import MotionProvider from "./components/MotionProvider";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MotionProvider>
      <App />
    </MotionProvider>
  </React.StrictMode>,
);
