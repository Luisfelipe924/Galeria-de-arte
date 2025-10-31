import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./Pages/Home";
import ArtDetail from "./Pages/ArtDetail";

function App() {

    return (
      <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />}/>
          <Route path="/art/:id" element={<ArtDetail />} />
      </Routes>
    );
}

export default App;
