import { useState } from "react";

export default function CrearSala() {
  const [nombreSala, setNombreSala] = useState("");
  const [privacidad, setPrivacidad] = useState("publica");
  const [codigoSala, setCodigoSala] = useState("");

  function crearNuevaSala(e) {
    e.preventDefault();

    const salas = JSON.parse(localStorage.getItem("salas")) || [];

    const nuevaSala = {
      nombre: nombreSala.trim(),
      privacidad: privacidad,
      codigo: privacidad,
    };
    
    localStorage.setItem("salas", JSON.stringify([...salas, nuevaSala]));
    localStorage.setItem("salaActiva", JSON.stringify(nuevaSala));
    window.location.hash = "#/sala";
  }

  function irSalas(){
    window.location.hash = "#/sala";
  }

  return (
    <div className="bg-bgPrimary text-textPrimary font-body min-h-screen flex flex-col">
      <header className="w-full max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-textPrimary text-white font-heading font-bold flex items-center justify-center text-lg">
            L
          </div>
          <span className="font-heading font-bold text-xl">Logo</span>
        </div>

        <a
          href="#/index"
          className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 font-semibold text-[15px] transition"
        >
          Volver
        </a>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 pb-12">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <h1 className="font-heading text-3xl font-bold text-center mb-6">Crear una sala</h1>

          <form className="space-y-6" onSubmit={crearNuevaSala}>
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-1.5">
                Nombre de sala:
              </label>
              <input
                type="text"
                required
                value={nombreSala}
                onChange={(e) => setNombreSala(e.target.value)}
                placeholder="Ej. Partida de los viernes"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-bgPrimary focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent transition"
              />
            </div>

            <div>
              <span className="block text-sm font-medium text-textPrimary mb-2">
                Privacidad de la sala:
              </span>
              <div className="grid grid-cols-2 gap-3">
                <label className="cursor-pointer">
                  <input
                    type="radio"
                    name="privacidad"
                    value="publica"
                    checked={privacidad === "publica"}
                    onChange={(e) => setPrivacidad(e.target.value)}
                    className="peer sr-only"
                  />
                  <div className="text-center py-3 px-4 rounded-xl border border-slate-300 bg-bgPrimary font-semibold text-[15px] peer-checked:bg-textPrimary peer-checked:text-white peer-checked:border-textPrimary transition">
                    Pública
                  </div>
                </label>

                <label className="cursor-pointer">
                  <input
                    type="radio"
                    name="privacidad"
                    value="privada"
                    checked={privacidad === "privada"}
                    onChange={(e) => setPrivacidad(e.target.value)}
                    className="peer sr-only"
                  />
                  <div className="text-center py-3 px-4 rounded-xl border border-slate-300 bg-bgPrimary font-semibold text-[15px] peer-checked:bg-textPrimary peer-checked:text-white peer-checked:border-textPrimary transition">
                    Privada
                  </div>
                </label>
              </div>
            </div>

            {privacidad === "privada" && (
              <div className="p-4 rounded-xl bg-bgPrimary border border-slate-200">
                <p className="text-xs text-textSecondary mb-2">
                  Introduce el código de acceso para la sala privada:
                </p>
                <label className="block text-sm font-medium text-textPrimary mb-1.5">
                  Código de la sala:
                </label>
                <input
                  type="text"
                  required
                  value={codigoSala}
                  onChange={(e) => setCodigoSala(e.target.value)}
                  placeholder="Ej. 4829"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-accent transition"
                />
              </div>
            )}

            <button
              onClick={irSalas}
              type="submit"
              className="w-full py-3 px-5 rounded-xl bg-accent hover:bg-accentHover text-white font-semibold text-[15px] shadow-sm transition cursor-pointer"
            >
              Crear sala
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}