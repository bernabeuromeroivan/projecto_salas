# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

### 1. Colores personalizados

- **bg-bgPrimary**: Fondo principal de la página, un gris muy claro (#F8FAFC).
- **bg-textPrimary**: Fondo azul pizarra muy oscuro (#0F172A), por ejemplo en botones o bloques destacados.
- **bg-accent / hover:bg-accentHover**: Azul vibrante (#3B82F6) como fondo del botón. Al pasar el ratón se oscurece (#2563EB).
- **bg-success / bg-success/10**: Verde esmeralda (#10B981) sólido, o con un 10% de opacidad para un fondo más suave.
- **bg-danger/10 / hover:bg-danger**: Rojo coral (#EF4444) al 10% de opacidad en reposo. Al pasar el ratón se vuelve sólido.
- **text-textPrimary / text-textSecondary**: Color de texto principal (#0F172A) y secundario (#64748B).
- **text-accent / text-success / text-danger / text-white**: Texto en azul de acento, verde de éxito, rojo de error o blanco puro.
- **border-accent/50 / border-danger/30 / peer-checked:border-textPrimary**: Color del borde con algo de transparencia, o cuando se marca un botón radio.
- **accent-[#3B82F6]**: Tiñe de azul el punto interior de los `<input type="radio">`.

### 2. Tipografía

- **font-heading / font-body**: Plus Jakarta Sans en los títulos e Inter en el cuerpo y los botones.
- **text-xs / text-sm / text-[15px] / text-base / text-lg / text-xl / text-2xl / text-3xl / md:text-4xl**: Jerarquía de tamaños, desde notas pequeñas de 12px hasta títulos de 36px en escritorio.
- **font-medium / font-semibold / font-bold**: Grosor de la letra (500, 600 y 700).
- **tracking-tight / tracking-wider**: Espaciado entre letras. Más juntas en logos, más separadas en etiquetas.
- **uppercase**: Convierte el texto a mayúsculas.
- **leading-tight**: Reduce un poco el interlineado de los títulos cortos.
- **text-center**: Centra el texto horizontalmente.

### 3. Estructura, Flexbox y Grid

- **min-h-screen**: La página ocupa como mínimo el 100% de la altura de la pantalla.
- **flex / flex-col / flex-wrap / flex-1**: Activa Flexbox, apila en vertical y deja que los elementos bajen de línea en móvil. Con `flex-1` el contenedor principal ocupa todo el espacio sobrante.
- **items-center / items-start / items-stretch**: Alinea en el eje vertical: centrados, arriba o estirados a la misma altura.
- **justify-center / justify-between**: Centra horizontalmente o reparte dejando espacio entre los extremos.
- **grid / grid-cols-1 / grid-cols-2 / md:grid-cols-12 / lg:grid-cols-12**: Rejillas que se adaptan a la pantalla: 1 columna en móvil y 12 en ordenador.
- **md:col-span-4 / md:col-span-5 / md:col-span-7 / md:col-span-8 / lg:col-span-5 / lg:col-span-7**: Cuántas columnas de las 12 ocupa cada caja.
- **gap-1.5 / gap-2 / gap-2.5 / gap-3 / gap-4 / gap-6**: Separación entre elementos dentro de un flex o un grid.
- **space-y-2 / space-y-2.5 / space-y-3 / space-y-4 / space-y-5 / space-y-6**: Margen vertical automático entre elementos apilados.

### 4. Tamaños, márgenes y rellenos

- **w-full / w-2.5 / w-4 / w-8 / w-10**: Ancho del 100% del contenedor, o tamaños fijos para iconos, puntos de estado y avatares.
- **max-w-sm / max-w-md / max-w-lg / max-w-4xl / max-w-5xl / max-w-6xl**: Ancho máximo de tarjetas y contenedores para que no se estiren en pantallas grandes.
- **h-2.5 / h-4 / h-8 / h-10**: Alturas fijas en iconos y cajas cuadradas.
- **mx-auto**: Centra un bloque horizontalmente con márgenes automáticos.
- **mt-0.5 / mt-2 / mt-6 / mt-8 / mb-1 / mb-1.5 / mb-2 / mb-2.5 / mb-3 / mb-4 / mb-5 / mb-6 / mb-8 / ml-2**: Márgenes superiores (`mt`), inferiores (`mb`) e izquierdos (`ml`).
- **p-2.5 / p-3.5 / p-4 / p-5 / p-6 / p-7 / p-8**: Relleno interior (padding) en los cuatro lados de tarjetas y cajas.
- **px-2 / px-2.5 / px-3 / px-3.5 / px-4 / px-5 / px-6**: Relleno interior horizontal.
- **py-0.5 / py-1 / py-1.5 / py-2 / py-2.5 / py-3 / py-3.5 / py-4 / py-6 / py-8**: Relleno interior vertical.
- **pt-6 / pb-3 / pb-12**: Relleno solo arriba (`pt`) o solo abajo (`pb`).
- **shrink-0**: Evita que un icono se encoja cuando falta espacio.

### 5. Bordes, esquinas y sombras

- **border / border-t / border-b**: Borde alrededor de todo el elemento, solo arriba (`-t`) o solo abajo (`-b`).
- **border-slate-100 / border-slate-200 / border-slate-200/70 / border-slate-200/80 / border-slate-300**: Grises suaves para bordes de tarjetas, separadores e inputs.
- **divide-y / divide-slate-100**: Líneas divisorias horizontales automáticas entre los elementos de una lista.
- **rounded / rounded-lg / rounded-xl / rounded-2xl / rounded-full**: Esquinas redondeadas, desde un redondeo sutil hasta círculos o píldoras con `rounded-full`.
- **shadow-sm**: Sombra sutil para dar profundidad a tarjetas y botones principales.

### 6. Interactividad, estados y accesibilidad

- **hover:bg-slate-100 / hover:bg-slate-800 / hover:bg-bgPrimary / hover:text-white / hover:text-accent / hover:text-danger / hover:border-accent**: Cambian el fondo, el texto o el borde al pasar el ratón.
- **focus:bg-white / focus:outline-none / focus:ring-2 / focus:ring-accent / focus:border-accent**: Estilo de los campos de formulario al escribir: sin contorno por defecto y con un anillo azul de enfoque.
- **peer / peer-checked:bg-textPrimary / peer-checked:text-white**: Cambian el estilo de un botón visual cuando su `<input type="radio">` oculto está seleccionado, sin JavaScript.
- **sr-only**: Oculta un elemento visualmente, como el círculo nativo del radio button, pero lo mantiene accesible para lectores de pantalla.
- **transition**: Suaviza los cambios de color o de borde.
- **cursor-pointer**: Muestra la manita sobre botones y etiquetas clicables.
- **block / inline-block**: Cambia cómo se muestra el elemento, como bloque completo o en línea.