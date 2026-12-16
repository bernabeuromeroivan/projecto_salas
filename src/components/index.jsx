import { useState } from "react";

export default function Inicio() {
  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
  const nombreArriba = usuarioActivo ? usuarioActivo.nombre : "Invitado";

  const [salas, setSalas] = useState(
    () => JSON.parse(localStorage.getItem("salas")) || []
  );

  if (salas.length === 0) {
    localStorage.removeItem("salaActiva");
  }

  function cerrarSesion() {
    localStorage.removeItem("usuarioActivo");
    window.location.hash = "#/login";
  }

  function verificarSala(sala) {
    if (sala.privacidad === "privada") {
      window.location.hash = "#/unirse_tipo";
    } else {
      localStorage.setItem("salaActiva", JSON.stringify(sala));
      window.location.hash = "#/sala";
    }
  }

  function quitarSalas(indexBorrar) {
    const nuevasSalas = salas.filter((_, i) => i !== indexBorrar);
    setSalas(nuevasSalas);
    localStorage.setItem("salas", JSON.stringify(nuevasSalas));

    if (nuevasSalas.length === 0) {
      localStorage.removeItem("salaActiva");
    }
  }

  return (
    <div className="bg-bgPrimary text-textPrimary font-body min-h-screen flex flex-col">
      <header className="w-full bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-textPrimary text-white font-heading font-bold flex items-center justify-center text-lg">
              L
            </div>
            <span className="font-heading font-bold text-xl">Logo</span>
          </div>

          <h1 className="font-heading text-2xl md:text-3xl font-bold text-center">
            Título del juego
          </h1>

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-textSecondary">
              Usuario: <strong className="text-textPrimary">{nombreArriba}</strong>
            </span>
            <button
              onClick={cerrarSesion}
              className="px-3.5 py-2 rounded-xl bg-red-600 text-white font-semibold text-sm cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <a
              href="#/crear_sala"
              className="block w-full p-7 rounded-2xl bg-accent hover:bg-accentHover text-white shadow-sm transition group"
            >
              <h2 className="font-heading text-2xl font-bold mb-1">Crear una sala</h2>
              <p className="text-blue-100 text-sm">
                Configura una partida pública o privada para tus amigos.
              </p>
            </a>

            <a
              href="#/unirse_tipo"
              className="block w-full p-7 rounded-2xl bg-textPrimary hover:bg-slate-800 text-white shadow-sm transition"
            >
              <h2 className="font-heading text-2xl font-bold mb-1">Unirse a una sala</h2>
              <p className="text-slate-300 text-sm">
                Explora salas disponibles o entra mediante código.
              </p>
            </a>

            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h3 className="font-heading text-base font-semibold mb-3 flex items-center justify-between">
                <span>Lista de jugadores</span>
                <span className="w-2.5 h-2.5 rounded-full bg-success"></span>
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center justify-between px-3 py-2 rounded-lg bg-bgPrimary">
                  <span className="font-medium">{nombreArriba}</span>
                  <span className="text-xs text-success font-medium">En línea</span>
                </li>
              </ul>
            </div>
          </div>

          <section className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-heading text-2xl font-bold">Lista de las salas</h2>
              <span className="text-xs font-semibold uppercase tracking-wider text-textSecondary bg-bgPrimary px-3 py-1 rounded-full">
                {salas.length} activas
              </span>
            </div>

            {salas.length === 0 ? (
              <p className="text-sm text-textSecondary text-center py-8">
                No hay salas creadas todavía.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {salas.map((sala, index) => (
                  <div
                    key={index}
                    className="py-4 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-heading font-semibold text-lg">{sala.nombre}</p>
                      <p className="text-xs text-textSecondary">{sala.privacidad}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => verificarSala(sala)}
                        className="px-4 py-2 rounded-xl bg-accent text-white font-semibold text-sm cursor-pointer"
                      >
                        Unirse
                      </button>
                      <button
                        onClick={() => quitarSalas(index)}
                        className="px-4 py-2 rounded-xl bg-red-600 text-white font-semibold text-sm cursor-pointer"
                      >
                        Salir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}