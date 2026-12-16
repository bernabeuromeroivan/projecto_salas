import { useState } from "react";

export default function UnirseListaSalas() {
  const salasGuardadas = JSON.parse(localStorage.getItem("salas")) || [];
  const [filtroTipo, setFiltroTipo] = useState("todas");
  const [tipoSeleccionado, setTipoSeleccionado] = useState("todas");

  const salasFiltradas = salasGuardadas.filter((sala) => {
    if (filtroTipo === "todas") return true;
    return sala.privacidad === filtroTipo;
  });

  function aplicarFiltros(e) {
    e.preventDefault();
    setFiltroTipo(tipoSeleccionado);
  }

  function entrarASala(sala) {
    if (sala.privacidad === "privada") {
      const codigoIntroducido = prompt("Esta sala es privada. Introduce el código:");
      if (codigoIntroducido === null) return;

      if (codigoIntroducido.trim() !== sala.codigo) {
        alert("Código incorrecto");
        return;
      }
    }

    localStorage.setItem("salaActiva", JSON.stringify(sala));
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

        <h1 className="font-heading text-2xl md:text-3xl font-bold">Unirte a una sala</h1>

        <a
          href="#/index"
          className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 font-semibold text-[15px] transition"
        >
          Volver
        </a>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-heading text-xl font-bold">Lista de salas</h2>
              <span className="text-xs font-semibold text-textSecondary bg-bgPrimary px-3 py-1 rounded-full">
                {salasFiltradas.length} disponibles
              </span>
            </div>

            {salasFiltradas.length === 0 ? (
              <p className="text-sm text-textSecondary text-center py-8">
                No hay salas disponibles.
              </p>
            ) : (
              <div className="space-y-3">
                {salasFiltradas.map((sala, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border flex items-center justify-between gap-4 ${
                      sala.privacidad === "privada"
                        ? "border-accent/40 bg-accent/5"
                        : "border-slate-200 bg-bgPrimary"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {sala.privacidad === "privada" && (
                        <span className="text-textSecondary text-base">🔒</span>
                      )}
                      <div>
                        <p className="font-heading font-bold text-base">{sala.nombre}</p>
                        <p className="text-xs text-textSecondary">
                          {sala.privacidad === "privada" ? "Privada" : "Pública"}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => entrarASala(sala)}
                      className="px-4 py-2 rounded-xl bg-accent hover:bg-accentHover text-white font-semibold text-sm transition cursor-pointer"
                    >
                      Unirse
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <aside className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="font-heading text-xl font-bold pb-4 mb-5 border-b border-slate-100">
              Filtros
            </h2>

            <form className="space-y-5" onSubmit={aplicarFiltros}>
              <div>
                <label className="block text-sm font-semibold mb-2">Tamaño</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-bgPrimary text-sm focus:outline-none focus:ring-2 focus:ring-accent">
                  <option>Todos los tamaños</option>
                </select>
              </div>

              <div>
                <span className="block text-sm font-semibold mb-2">Tipo</span>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 cursor-pointer hover:bg-bgPrimary">
                    <input
                      type="radio"
                      name="tipo"
                      checked={tipoSeleccionado === "todas"}
                      onChange={() => setTipoSeleccionado("todas")}
                    />
                    <span className="text-sm font-medium">Todas</span>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 cursor-pointer hover:bg-bgPrimary">
                    <input
                      type="radio"
                      name="tipo"
                      checked={tipoSeleccionado === "publica"}
                      onChange={() => setTipoSeleccionado("publica")}
                    />
                    <span className="text-sm font-medium">Pública</span>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 cursor-pointer hover:bg-bgPrimary">
                    <input
                      type="radio"
                      name="tipo"
                      checked={tipoSeleccionado === "privada"}
                      onChange={() => setTipoSeleccionado("privada")}
                    />
                    <span className="text-sm font-medium">Privada</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-5 rounded-xl bg-textPrimary hover:bg-slate-800 text-white font-semibold text-sm transition cursor-pointer"
              >
                Aplicar filtros
              </button>
            </form>
          </aside>
        </div>
      </main>
    </div>
  );
}