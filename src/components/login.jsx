import { useState } from "react";

export default function Login({ onLogin }) {
  const [nombre, setNombre] = useState("");
  const [passwd, setPasswd] = useState("");

  function iniciarSesion(event) {
    event.preventDefault();

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const nombreLimpio = nombre.trim();

    const usuarioEncontrado = usuarios.find(
      (u) => u.nombre === nombreLimpio && u.passwd === passwd
    );

    if (!usuarioEncontrado) {
      alert("Usuario o contraseña incorrectos");
      return;
    }

    localStorage.setItem("usuarioActivo", JSON.stringify(usuarioEncontrado));

    if (onLogin) {
      onLogin(usuarioEncontrado);
    }

    window.location.hash = "#/index";
  }

  function irRegistro(){
    window.location.hash = "#/register";
  }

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
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-center mb-2">Login</h1>
          <p className="text-textSecondary text-sm text-center mb-8">Introduce tus credenciales para entrar</p>

          <form className="space-y-5" onSubmit={iniciarSesion}>
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-textPrimary mb-1.5">Usuario:</label>
              <input
                id="nombre"
                type="text"
                required
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. xavi_gamer"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-bgPrimary focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
              />
            </div>

            <div>
              <label htmlFor="passwd" className="block text-sm font-medium text-textPrimary mb-1.5">Contraseña:</label>
              <input
                id="passwd"
                type="password"
                required
                value={passwd}
                onChange={(e) => setPasswd(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-bgPrimary focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
              />
            </div>

            <a
              href="#/register"
              onClick={irRegistro}
              className="block w-full text-center mt-3 py-3 px-5 rounded-xl border border-slate-300 text-textPrimary hover:bg-bgPrimary font-semibold text-[15px] transition"
            >
              Crear una cuenta
            </a>

            <button
              type="submit"
              className="w-full mt-2 py-3 px-5 rounded-xl bg-accent hover:bg-accentHover text-white font-semibold text-[15px] shadow-sm transition cursor-pointer"
            >
              Logearse
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}