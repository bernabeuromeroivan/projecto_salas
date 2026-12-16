import { useState } from "react";

export default function Register({ onRegister }) {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [passwd, setPasswd] = useState("");

  function registrarUsuario(event) {
    event.preventDefault();

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const emailLimpio = email.trim().toLowerCase();

    const nuevoUsuario = {
      nombre: nombre.trim(),
      email: emailLimpio,
      passwd: passwd,
    };

    localStorage.setItem("usuarios", JSON.stringify([...usuarios, nuevoUsuario]));
    setNombre("");
    setEmail("");
    setPasswd("");

    if (onRegister) {
      onRegister({ nombre: nuevoUsuario.nombre, email: nuevoUsuario.email });
    }

    window.location.hash = "#/login";
  }

  function irLogin(){
    window.location.hash == "#/login";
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
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-center mb-2">Register</h1>
          <p className="text-textSecondary text-sm text-center mb-8">Crea tu cuenta para empezar a jugar</p>

          <form className="space-y-5" onSubmit={registrarUsuario}>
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
              <label htmlFor="email" className="block text-sm font-medium text-textPrimary mb-1.5">Email:</label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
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
              href="#/login"
              onClick={irLogin}
              className="block w-full text-center mt-3 py-3 px-5 rounded-xl border border-slate-300 text-textPrimary hover:bg-bgPrimary font-semibold text-[15px] transition"
            >
              Ya estoy registrado
            </a>

            <button
              type="submit"
              className="w-full mt-2 py-3 px-5 rounded-xl bg-accent hover:bg-accentHover text-white font-semibold text-[15px] shadow-sm transition cursor-pointer"
            >
              Register
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}