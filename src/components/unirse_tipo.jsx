import { useState } from "react";

export default function UnirseSalaPrivada() {
  const [nombreSala, setNombreSala] = useState("");
  const [codigoSala, setCodigoSala] = useState("");

  function unirseASala(e) {
    e.preventDefault();

    const salas = JSON.parse(localStorage.getItem("salas")) || [];
    const salaEncontrada = salas.find(
      (s) =>
        s.privacidad === "privada" &&
        s.nombre === nombreSala.trim() &&
        s.codigo === codigoSala.trim()
    );

    if (!salaEncontrada) {
      alert("Nombre de sala o contraseña incorrectos");
      return;
    }

    localStorage.setItem("salaActiva", JSON.stringify(salaEncontrada));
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
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-center mb-6">
            Tipo de sala para unirte
          </h1>

          <div className="grid grid-cols-2 gap-3 mb-8">
            <a
              href="#/unirseSalaPublica"
              className="py-3 px-4 rounded-xl border border-slate-300 bg-bgPrimary hover:border-accent hover:text-accent text-center font-semibold text-[15px] transition"
            >
              Pública
            </a>
            <div className="py-3 px-4 rounded-xl bg-textPrimary text-white text-center font-semibold text-[15px]">
              Privada
            </div>
          </div>

          <form className="space-y-5 pt-6 border-t border-slate-200" onSubmit={unirseASala}>
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-1.5">
                Nombre sala:
              </label>
              <input
                type="text"
                required
                value={nombreSala}
                onChange={(e) => setNombreSala(e.target.value)}
                placeholder="Nombre exacto de la sala"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-bgPrimary focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-1.5">
                Contraseña:
              </label>
              <input
                type="password"
                required
                value={codigoSala}
                onChange={(e) => setCodigoSala(e.target.value)}
                placeholder="Código o contraseña de sala"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-bgPrimary focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent transition"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-5 rounded-xl bg-accent hover:bg-accentHover text-white font-semibold text-[15px] shadow-sm transition cursor-pointer"
            >
              Submit
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}