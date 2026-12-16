export default function Inicio() {
  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
  const nombreArriba = usuarioActivo ? usuarioActivo.nombre : "Invitado";

  function cerrarSesion() {
    localStorage.removeItem("usuarioActivo");
    window.location.hash = "#/login";
  }

  function crearSala(){
    window.location.hash = "#/crear_sala";
  }

  function unirseSala(){
    window.location.hash = "#/unirse_tipo";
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
              className="px-3.5 py-2 rounded-xl bg-danger/10 text-danger hover:bg-danger hover:text-white font-semibold text-sm transition cursor-pointer"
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
              onClick={crearSala}
              className="block w-full p-7 rounded-2xl bg-accent hover:bg-accentHover text-white shadow-sm transition group"
            >
              <h2 className="font-heading text-2xl font-bold mb-1">Crear una sala</h2>
              <p className="text-blue-100 text-sm">
                Configura una partida pública o privada para tus amigos.
              </p>
            </a>

            <a
              href="#/unirse_tipo"
              onClick={unirseSala}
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
                2 activas
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              <div className="py-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-heading font-semibold text-lg">Nombre sala</p>
                  <p className="text-xs text-textSecondary">Pública • 2/6 jugadores</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-4 py-2 rounded-xl bg-accent hover:bg-accentHover text-white font-semibold text-sm transition cursor-pointer">
                    Unirse
                  </button>
                  <button className="px-4 py-2 rounded-xl border border-slate-300 hover:bg-danger/10 hover:text-danger hover:border-danger/30 text-textSecondary font-semibold text-sm transition cursor-pointer">
                    Salir
                  </button>
                </div>
              </div>

              <div className="py-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-heading font-semibold text-lg">Sala 1</p>
                  <p className="text-xs text-textSecondary">Privada • 4/6 jugadores</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-4 py-2 rounded-xl bg-accent hover:bg-accentHover text-white font-semibold text-sm transition cursor-pointer">
                    Unirse
                  </button>
                  <button className="px-4 py-2 rounded-xl border border-slate-300 hover:bg-danger/10 hover:text-danger hover:border-danger/30 text-textSecondary font-semibold text-sm transition cursor-pointer">
                    Salir
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}