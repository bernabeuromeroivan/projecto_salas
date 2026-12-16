export default function UnirseListaSalas() {
  const salas = JSON.parse(localStorage.getItem("salas")) || [];
  const salasPublicas = salas.filter((s) => s.privacidad === "publica");

  function entrarASala(sala) {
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

      <main className="flex-1 max-w-2xl w-full mx-auto px-6 py-8">
        <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-heading text-xl font-bold">Salas públicas</h2>
            <span className="text-xs font-semibold text-textSecondary bg-bgPrimary px-3 py-1 rounded-full">
              {salasPublicas.length} disponibles
            </span>
          </div>

          {salasPublicas.length === 0 ? (
            <p className="text-sm text-textSecondary text-center py-8">
              No hay salas públicas disponibles.
            </p>
          ) : (
            <div className="space-y-3">
              {salasPublicas.map((sala, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl border border-slate-200 bg-bgPrimary flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-heading font-bold text-base">{sala.nombre}</p>
                    <p className="text-xs text-textSecondary">Pública</p>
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
      </main>
    </div>
  );
}