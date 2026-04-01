import React from "react";
import AppRouter from "./routes/AppRouter";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <div>
      <AppRouter />;
      <ToastContainer position="top-center" style={{ zIndex: 9999 }} />
    </div>
  );
}

export default App;
