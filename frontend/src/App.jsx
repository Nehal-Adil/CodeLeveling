import React from "react";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="flex flex-col items-center justify-start">
      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
