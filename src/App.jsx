import { useState, useEffect } from "react";
import Register from "./components/register.jsx";
import Login from "./components/login.jsx";
import Inicio from "./components/index.jsx";

export default function App() {
  const [ruta, setRuta] = useState(window.location.hash || "#/register");

  useEffect(() => {
    const actualitzar = () => setRuta(window.location.hash);
    window.addEventListener("hashchange", actualitzar);
    return () => window.removeEventListener("hashchange", actualitzar);
  }, []);

  if (ruta === "#/login") {
    return <Login />;
  }

  if (ruta === "#/index") {
    return <Inicio />;
  }

  return <Register />;
}