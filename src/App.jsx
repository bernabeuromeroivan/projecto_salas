import { useState, useEffect } from "react";
import Register from "./components/register.jsx";
import Login from "./components/login.jsx";
import Inicio from "./components/index.jsx";
import CrearSala from "./components/crear_sala.jsx";
import SalaPagina from "./components/sala.jsx";
import UnirseSalaPrivada from "./components/unirse_tipo.jsx";
import UnirseSalaPublica from "./components/unirseSalaPublica.jsx";

export default function App() {
  const [ruta, setRuta] = useState(window.location.hash);

  useEffect(() => {
    const actualitzar = () => setRuta(window.location.hash);
    window.addEventListener("hashchange", actualitzar);
    return () => window.removeEventListener("hashchange", actualitzar);
  }, []);

  if(ruta === "#/crear_sala"){
    return <CrearSala />;
  }

  if (ruta === "#/login") {
    return <Login />;
  }

  if (ruta === "#/index") {
    return <Inicio />;
  }

  if(ruta === "#/unirse_tipo"){
    return <UnirseSalaPrivada />;
  }

  if(ruta === "#/sala"){
    return <SalaPagina />;
  }

  if(ruta === "#/unirseSalaPublica"){
    return <UnirseSalaPublica />;
  }

  return <Register />;
}