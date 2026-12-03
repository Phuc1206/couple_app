import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/globals.css";
import App from "./app/index.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

window.ipcRenderer?.on("main-process-message", (_event, ...args) => {
  console.log(args[0]);
});
