import { useState, useEffect } from "react";
import Register from "./components/Register";
import Login from "./components/Login";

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

  return <Register />;
}