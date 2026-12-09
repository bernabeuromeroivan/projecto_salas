export default function Register() {
  return (
    <div className="bg-bgPrimary text-textPrimary font-body min-h-screen flex flex-col">
      <header className="w-full max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-textPrimary text-white font-heading font-bold flex items-center justify-center text-lg">
            L
          </div>
          <span className="font-heading font-bold text-xl tracking-tight">Logo</span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 pb-12">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200/80 p-8">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-center mb-2">Register</h1>
          <p className="text-textSecondary text-sm text-center mb-8">Crea tu cuenta para empezar a jugar</p>

          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-1.5">Usuario:</label>
              <input
                type="text"
                placeholder="Ej. xavi_gamer"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-bgPrimary focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-1.5">Email:</label>
              <input
                type="email"
                placeholder="tu@email.com"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-bgPrimary focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-1.5">Contraseña:</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-bgPrimary focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 px-5 rounded-xl bg-accent hover:bg-accentHover text-white font-semibold text-[15px] shadow-sm transition cursor-pointer"
            >
              Registrarse
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}