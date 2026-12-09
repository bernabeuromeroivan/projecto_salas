export default function UnirseListaSalas() {
  return (
    <div className="bg-bgPrimary text-textPrimary font-body min-h-screen flex flex-col">
      <header className="w-full max-w-6xl mx-auto px-6 py-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-textPrimary text-white font-heading font-bold flex items-center justify-center text-lg">
            L
          </div>
          <span className="font-heading font-bold text-xl tracking-tight">Logo</span>
        </div>

        <h1 className="font-heading text-2xl md:text-4xl font-bold text-center">
          Unirte a una sala
        </h1>

        <a
          href="#"
          className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-textPrimary font-semibold text-[15px] transition"
        >
          Volver
        </a>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-4 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          <section className="md:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-100">
              <h2 className="font-heading text-xl md:text-2xl font-bold">Lista de salas</h2>
              <span className="text-xs font-semibold text-textSecondary bg-bgPrimary px-3 py-1 rounded-full">
                2 disponibles
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-xl bg-bgPrimary border border-slate-200/80 hover:border-accent/50 transition">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-success" title="Sala pública"></span>
                  <div>
                    <h3 className="font-heading font-semibold text-lg leading-tight">Sala</h3>
                    <p className="text-xs text-textSecondary mt-0.5">Pública • 2/6 jugadores</p>
                  </div>
                </div>
                <button className="px-4 py-2 rounded-xl bg-accent hover:bg-accentHover text-white font-semibold text-[15px] shadow-sm transition cursor-pointer">
                  Unirse
                </button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-bgPrimary border border-slate-200/80 hover:border-accent/50 transition">
                <div className="flex items-center gap-3">
                  <svg
                    className="w-4 h-4 text-textSecondary shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <rect x="5" y="11" width="14" height="10" rx="2"></rect>
                    <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
                  </svg>
                  <div>
                    <h3 className="font-heading font-semibold text-lg leading-tight">Sala 2</h3>
                    <p className="text-xs text-textSecondary mt-0.5">Privada • 4/6 jugadores</p>
                  </div>
                </div>
                <button className="px-4 py-2 rounded-xl bg-accent hover:bg-accentHover text-white font-semibold text-[15px] shadow-sm transition cursor-pointer">
                  Unirse
                </button>
              </div>
            </div>
          </section>

          <aside className="md:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
            <div className="space-y-6">
              <div className="pb-3 border-b border-slate-100">
                <h2 className="font-heading text-xl md:text-2xl font-bold">Filtros</h2>
              </div>

              <div>
                <label className="block text-sm font-semibold text-textPrimary mb-2">Tamaño</label>
                <select className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-bgPrimary text-sm text-textPrimary focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent transition">
                  <option value="todos">Todos los tamaños</option>
                  <option value="pequena">Pequeña (2 - 4 jugadores)</option>
                  <option value="mediana">Mediana (5 - 8 jugadores)</option>
                  <option value="grande">Grande (+8 jugadores)</option>
                </select>
              </div>

              <div>
                <span className="block text-sm font-semibold text-textPrimary mb-2.5">Tipo</span>
                <div className="space-y-2.5 text-sm">
                  <label className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 bg-bgPrimary/60 hover:bg-bgPrimary cursor-pointer transition">
                    <input
                      type="radio"
                      name="tipo"
                      value="todas"
                      defaultChecked
                      className="w-4 h-4 accent-[#3B82F6] cursor-pointer"
                    />
                    <span className="font-medium">Todas</span>
                  </label>

                  <label className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 bg-bgPrimary/60 hover:bg-bgPrimary cursor-pointer transition">
                    <input
                      type="radio"
                      name="tipo"
                      value="publica"
                      className="w-4 h-4 accent-[#3B82F6] cursor-pointer"
                    />
                    <span className="font-medium">Pública</span>
                  </label>

                  <label className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 bg-bgPrimary/60 hover:bg-bgPrimary cursor-pointer transition">
                    <input
                      type="radio"
                      name="tipo"
                      value="privada"
                      className="w-4 h-4 accent-[#3B82F6] cursor-pointer"
                    />
                    <span className="font-medium">Privada</span>
                  </label>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="w-full mt-6 py-2.5 px-4 rounded-xl bg-textPrimary hover:bg-slate-800 text-white font-semibold text-sm transition cursor-pointer"
            >
              Aplicar filtros
            </button>
          </aside>
        </div>
      </main>
    </div>
  );
}