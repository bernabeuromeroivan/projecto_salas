export default function SalaPagina() {
  const salaActiva = JSON.parse(localStorage.getItem("salaActiva"));
  const nombreArribaSala = salaActiva ? salaActiva.nombre : "Sala sin nombre";
  const tipoSala = salaActiva?.privacidad === "privada" ? "Privada" : "Pública";

  return (
    <div className="bg-bgPrimary text-textPrimary font-body min-h-screen flex flex-col">
      <header className="w-full max-w-6xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-textPrimary text-white font-heading font-bold flex items-center justify-center text-lg">
            L
          </div>
          <span className="font-heading font-bold text-xl">Logo</span>
          <span className="ml-2 px-3 py-1 rounded-full text-xs font-semibold bg-accent/10 text-accent">
            Tipo: {tipoSala}
          </span>
        </div>

        <h1 className="font-heading text-2xl md:text-3xl font-bold">{nombreArribaSala}</h1>

        <a
          href="#/index"
          className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 font-semibold text-[15px] transition"
        >
          Volver
        </a>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-4 pb-12 flex flex-col justify-between">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <section className="md:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-xl font-bold">Miembros</h2>
              <span className="text-xs text-textSecondary font-medium">3 jugadores</span>
            </div>

            <ul className="space-y-3">
              <li className="flex items-center justify-between p-3.5 rounded-xl bg-bgPrimary border border-slate-200/70">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-success"></span>
                  <span className="font-medium">Paco</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    title="Agregar amigo"
                    className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:border-accent hover:text-accent font-bold text-sm transition cursor-pointer"
                  >
                    +
                  </button>
                  <button
                    title="Bloquear usuario"
                    className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:border-danger hover:text-danger text-xs transition cursor-pointer"
                  >
                    ⊘
                  </button>
                  <button className="px-2.5 py-1.5 rounded-lg bg-danger/10 text-danger hover:bg-danger hover:text-white text-xs font-semibold transition cursor-pointer">
                    Echar
                  </button>
                </div>
              </li>

              <li className="flex items-center justify-between p-3.5 rounded-xl bg-bgPrimary border border-slate-200/70">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-success"></span>
                  <span className="font-medium">Robert</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    title="Agregar amigo"
                    className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:border-accent hover:text-accent font-bold text-sm transition cursor-pointer"
                  >
                    +
                  </button>
                  <button
                    title="Bloquear usuario"
                    className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:border-danger hover:text-danger text-xs transition cursor-pointer"
                  >
                    ⊘
                  </button>
                  <button className="px-2.5 py-1.5 rounded-lg bg-danger/10 text-danger hover:bg-danger hover:text-white text-xs font-semibold transition cursor-pointer">
                    Echar
                  </button>
                </div>
              </li>

              <li className="flex items-center justify-between p-3.5 rounded-xl bg-bgPrimary border border-slate-200/70">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-success"></span>
                  <span className="font-medium">Xavi</span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-textPrimary text-white">
                    Admin
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    title="Agregar amigo"
                    className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:border-accent hover:text-accent font-bold text-sm transition cursor-pointer"
                  >
                    +
                  </button>
                  <button
                    title="Bloquear usuario"
                    className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:border-danger hover:text-danger text-xs transition cursor-pointer"
                  >
                    ⊘
                  </button>
                </div>
              </li>
            </ul>
          </section>

          <aside className="md:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-accent">
              Panel de Administrador
            </span>
            <h3 className="font-heading text-lg font-bold">Permisos de sala</h3>
            <ul className="text-sm text-textSecondary space-y-2">
              <li>
                <strong className="text-textPrimary">+</strong> : Agregar jugador a tu lista.
              </li>
              <li>
                <strong className="text-textPrimary">⊘</strong> : Bloquear acceso a la sala.
              </li>
              <li>
                <strong className="text-danger">Echar</strong> : Expulsar de la partida actual.
              </li>
            </ul>
          </aside>
        </div>

        <div className="mt-8 flex flex-col items-center">
          <button className="w-full max-w-sm py-3.5 px-6 rounded-xl bg-accent hover:bg-accentHover text-white font-heading font-bold text-lg shadow-sm transition cursor-pointer">
            Iniciar partida
          </button>
          <span className="text-xs text-textSecondary mt-2">
            Visible y activo únicamente para el administrador
          </span>
        </div>
      </main>
    </div>
  );
}