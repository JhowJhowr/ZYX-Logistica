import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";

import Inbound from "./pages/Inbound/Inbound";
import Inventario from "./pages/Inventario/Inventario";
import Expedicao from "./pages/Expedicao/Expedicao";
import Relatorios from "./pages/Relatorios/Relatorios";

import "./App.scss";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />

        <main className="container">
          <Routes>
            <Route path="/" element={<Inbound />} />
            <Route path="/inventario" element={<Inventario />} />
            <Route path="/expedicao" element={<Expedicao />} />
            <Route path="/relatorios" element={<Relatorios />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
