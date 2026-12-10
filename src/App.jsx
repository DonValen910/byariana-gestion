import { BrowserRouter, Routes, Route } from "react-router";
import { lazy } from "react";
const Home = lazy(() => import("./views/Home.jsx"));
const Totales = lazy(() => import("./views/Totales.jsx"));
const Clientes = lazy(() => import("./views/Clientes.jsx"));
const ServiciosPrecios = lazy(() => import("./views/ServiciosPrecios.jsx"));
const Empleadas = lazy(() => import("./views/Empleadas.jsx"));

import Header from "./components/Header";

export default function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/totales" element={<Totales />} />
        <Route path="/clientes" element={<Clientes />} />
        <Route path="/servicio-precios" element={<ServiciosPrecios />} />
        <Route path="/empleadas" element={<Empleadas />} />
      </Routes>
    </BrowserRouter>
  );
}
