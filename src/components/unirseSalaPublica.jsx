export default function UnirseSalaPublica() {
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
          href="#"
          className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 font-semibold text-[15px] transition"
        >
          Volver
        </a>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 pb-12">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-success/10 text-success">
              Acceso abierto
            </span>
          </div>
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-center mb-2">
            Unirse a sala pública
          </h1>
          <p className="text-textSecondary text-sm text-center mb-8">
            Escribe el nombre de la sala o entra directamente en una partida abierta
          </p>

          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-1.5">
                Nombre de la sala pública:
              </label>
              <input
                type="text"
                placeholder="Ej. Sala 1"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-bgPrimary focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-5 rounded-xl bg-accent hover:bg-accentHover text-white font-semibold text-[15px] shadow-sm transition cursor-pointer"
            >
              Unirse a la sala
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-200 flex items-center justify-between text-sm">
            <span className="text-textSecondary">¿No sabes el nombre exacto?</span>
            <a
              href="#"
              className="font-semibold text-accent hover:text-accentHover transition"
            >
              Ver lista de salas →
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}