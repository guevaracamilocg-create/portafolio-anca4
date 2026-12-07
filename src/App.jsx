import { useEffect, useState } from 'react';

function ContadorAnimado({ prefijo = '', valor = 0, decimales = 0, sufijo = '' }) {
  const [actual, setActual] = useState(0);

  useEffect(() => {
    let frameId;
    const duracion = 1600;
    const inicio = performance.now();

    const animar = (ahora) => {
      const progreso = Math.min((ahora - inicio) / duracion, 1);
      const suavizado = 1 - Math.pow(1 - progreso, 3);
      setActual(valor * suavizado);

      if (progreso < 1) {
        frameId = requestAnimationFrame(animar);
      }
    };

    frameId = requestAnimationFrame(animar);
    return () => cancelAnimationFrame(frameId);
  }, [valor]);

  return (
    <span>
      {prefijo}
      {actual.toFixed(decimales)}
      {sufijo}
    </span>
  );
}

function IconoPaquete({ tipo }) {
  switch (tipo) {
    case 'camara':
      return (
        <svg className="w-8 h-8 text-[#F5B700]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    case 'delivery':
      return (
        <svg className="w-8 h-8 text-[#F5B700]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      );
    case 'menu':
      return (
        <svg className="w-8 h-8 text-[#F5B700]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
        </svg>
      );
    case 'video':
      return (
        <svg className="w-8 h-8 text-[#F5B700]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      );
    case 'mapa':
      return (
        <svg className="w-8 h-8 text-[#F5B700]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    default:
      return (
        <svg className="w-8 h-8 text-[#F5B700]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      );
  }
}

// Placas vectoriales HUD en cristal y oro con movimiento y respuesta al cursor
const ELEMENTOS_HUD = [
  {
    id: 'ventas',
    etiqueta: '+45% VENTAS',
    pos: 'top-24 left-[5%] xl:left-[7%]',
    rotacion: '-rotate-6',
    profundidad: 22,
    anim: 'hud-flota-a',
    dur: '6s',
    svg: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8 text-[#F5B700]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    id: 'analitica',
    etiqueta: 'ANALÍTICA',
    pos: 'top-28 left-[22%] xl:left-[24%] hidden md:flex',
    rotacion: 'rotate-6',
    profundidad: -18,
    anim: 'hud-flota-b',
    dur: '7.2s',
    svg: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8 text-[#FFE27A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    id: 'qr',
    etiqueta: 'MENÚ QR',
    pos: 'top-28 right-[22%] xl:right-[24%] hidden md:flex',
    rotacion: '-rotate-6',
    profundidad: 20,
    anim: 'hud-flota-b',
    dur: '6.8s',
    svg: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8 text-[#FFE27A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
      </svg>
    ),
  },
  {
    id: 'delivery',
    etiqueta: 'DELIVERY',
    pos: 'top-24 right-[5%] xl:right-[7%]',
    rotacion: 'rotate-6',
    profundidad: -24,
    anim: 'hud-flota-a',
    dur: '5.8s',
    svg: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8 text-[#F5B700]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function App() {
  const [perfil, setPerfil] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [errorImagen, setErrorImagen] = useState(false);
  const [videoDisponible, setVideoDisponible] = useState(true);
  const [modalActivo, setModalActivo] = useState(null);
  const [indiceDato, setIndiceDato] = useState(0);
  const [tabIdentidad, setTabIdentidad] = useState('mision');
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  const cargarPerfil = async () => {
    setCargando(true);
    setError(null);

    try {
      const respuesta = await fetch('/perfil.json');
      if (!respuesta.ok) {
        throw new Error(`No se pudo cargar el perfil (Código ${respuesta.status})`);
      }
      const datos = await respuesta.json();
      setPerfil(datos);
    } catch (err) {
      setError(err.message || 'Ocurrió un error inesperado al obtener los datos.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarPerfil();
  }, []);

  useEffect(() => {
    if (!perfil?.datosEnVivo?.length) return;
    const intervalo = setInterval(() => {
      setIndiceDato((prev) => (prev + 1) % perfil.datosEnVivo.length);
    }, 3500);
    return () => clearInterval(intervalo);
  }, [perfil]);

  useEffect(() => {
    const manejarTecla = (e) => {
      if (e.key === 'Escape') setModalActivo(null);
    };
    window.addEventListener('keydown', manejarTecla);
    return () => window.removeEventListener('keydown', manejarTecla);
  }, []);

  const manejarMovimientoMouse = (e) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    setCursor({ x: nx, y: ny });
  };

  if (cargando) {
    return (
      <main className="min-h-screen bg-[#081933] text-white flex flex-col items-center justify-center p-6">
        <div
          className="w-12 h-12 border-4 border-[#F5B700] border-t-transparent rounded-full animate-spin mb-4"
          role="status"
          aria-label="Cargando información"
        />
        <p className="text-sm font-bold tracking-widest uppercase text-[#F5B700]">
          Cargando portafolio ANCA...
        </p>
      </main>
    );
  }

  if (error || !perfil) {
    return (
      <main className="min-h-screen bg-[#081933] text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md bg-[#0E264B] border border-red-500/40 rounded-2xl p-8 shadow-2xl">
          <h1 className="text-2xl font-bold text-red-400 mb-3">
            Error al cargar el portafolio
          </h1>
          <p className="text-sm text-slate-200 mb-6">{error}</p>
          <button
            onClick={cargarPerfil}
            className="bg-[#F5B700] hover:bg-[#FFD038] text-[#07152B] font-extrabold px-6 py-2.5 rounded-full transition cursor-pointer"
          >
            Reintentar carga
          </button>
        </div>
      </main>
    );
  }

  const crearLinkWhatsapp = (textoPersonalizado) => {
    const mensaje = encodeURIComponent(textoPersonalizado || perfil.whatsappMensaje);
    return `https://wa.me/${perfil.whatsappNumero}?text=${mensaje}`;
  };

  const urlWhatsapp = crearLinkWhatsapp();
  const datoActual = perfil.datosEnVivo?.[indiceDato];
  const textoIdentidad =
    tabIdentidad === 'mision'
      ? perfil.mision || perfil.descripcion
      : perfil.vision || perfil.descripcion;

  return (
    <div
      onMouseMove={manejarMovimientoMouse}
      className="min-h-screen bg-[#081933] text-white flex flex-col justify-between overflow-x-hidden relative"
    >
      {/* Animaciones orgánicas de placas HUD y estela dorada */}
      <style>{`
        @keyframes hudFlotaA {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-18px) scale(1.04); }
        }
        @keyframes hudFlotaB {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(16px) scale(1.04); }
        }
        @keyframes estelaPulso {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 0.75; }
        }
        .hud-flota-a {
          animation-name: hudFlotaA;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
        .hud-flota-b {
          animation-name: hudFlotaB;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
        .estela-dorada {
          animation: estelaPulso 5s ease-in-out infinite;
        }
      `}</style>

      {/* CAPA DE FONDO: VIDEO EN BUCLE + ESTELA LUMINOSA + PLACAS HUD */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {perfil.videoFondoUrl && videoDisponible && (
          <video
            src={perfil.videoFondoUrl}
            autoPlay
            loop
            muted
            playsInline
            onError={() => setVideoDisponible(false)}
            className="w-full h-full object-cover opacity-50 scale-105"
          />
        )}

        {/* Degradado azul zafiro luminoso */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#07152B]/80 via-[#0E2952]/65 to-[#07152B]/85" />

        {/* Onda de energía dorada sutil cruzando la zona superior */}
        <svg
          className="estela-dorada absolute top-16 left-0 w-full h-48 opacity-45"
          viewBox="0 0 1440 220"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-40 130 C 320 40, 620 200, 960 95 C 1180 30, 1340 110, 1480 80"
            stroke="url(#gradEstela)"
            strokeWidth="2.5"
          />
          <defs>
            <linearGradient id="gradEstela" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5B700" stopOpacity="0" />
              <stop offset="30%" stopColor="#F5B700" stopOpacity="0.8" />
              <stop offset="70%" stopColor="#FFE27A" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#F5B700" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Placas vectoriales HUD flotando con paralaje */}
        {ELEMENTOS_HUD.map((item) => (
          <div
            key={item.id}
            style={{
              transform: `translate3d(${cursor.x * item.profundidad}px, ${cursor.y * item.profundidad}px, 0)`,
              transition: 'transform 0.25s ease-out',
            }}
            className={`absolute ${item.pos} z-0`}
          >
            <div
              style={{ animationDuration: item.dur }}
              className={`${item.anim} ${item.rotacion} flex flex-col items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-[#F5B700]/35 shadow-[0_12px_32px_rgba(0,0,0,0.45),inset_0_0_16px_rgba(245,183,0,0.12)]`}
            >
              {item.svg}
              <span className="text-[8px] sm:text-[9px] font-extrabold tracking-widest uppercase text-[#FFE27A] mt-1">
                {item.etiqueta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ENCABEZADO: Elementos 1, 2 y 3 */}
      <header className="w-full max-w-[1560px] mx-auto px-6 md:px-10 lg:px-14 pt-6 pb-2 relative z-10">
        <div className="flex items-center justify-between">
          {/* 1. Marca personal */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setModalActivo(null);
            }}
            className="inline-flex items-center gap-3 group"
          >
            <span className="w-9 h-9 rounded-lg bg-[#0E264B] border border-[#F5B700]/75 flex items-center justify-center text-[#F5B700] font-black text-base shadow-[0_0_15px_rgba(245,183,0,0.28)] group-hover:bg-[#F5B700] group-hover:text-[#07152B] transition">
              A
            </span>
            <span className="text-xl md:text-2xl font-black tracking-[0.22em] uppercase bg-gradient-to-r from-[#F5B700] via-[#FFE074] to-[#E0A100] bg-clip-text text-transparent">
              {perfil.marca}
            </span>
          </a>

          {/* 2. Menú de navegación */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 bg-[#0E264B]/85 backdrop-blur-md border border-blue-300/25 px-7 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase text-slate-100 shadow-lg"
          >
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setModalActivo(null);
              }}
              className="hover:text-[#F5B700] transition"
            >
              Inicio
            </a>
            <span className="text-[#F5B700]/50">•</span>
            <button
              type="button"
              onClick={() => setModalActivo('servicios')}
              className="hover:text-[#F5B700] uppercase tracking-widest font-semibold transition cursor-pointer"
            >
              Servicios
            </button>
            <span className="text-[#F5B700]/50">•</span>
            <a
              href={urlWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5B700] transition"
            >
              Contacto
            </a>
          </nav>

          {/* 3. Botón LinkedIn + Menú móvil */}
          <div className="flex items-center gap-3">
            <a
              href={perfil.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[#F5B700] bg-[#0E264B]/85 hover:bg-[#F5B700] hover:text-[#07152B] text-[#F5B700] text-xs font-extrabold tracking-widest uppercase px-5 py-2.5 rounded-full shadow-[0_0_15px_rgba(245,183,0,0.2)] transition"
            >
              <span>LINKEDIN</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            <button
              type="button"
              onClick={() => setMenuAbierto(!menuAbierto)}
              aria-expanded={menuAbierto}
              aria-label="Abrir menú de navegación"
              className="md:hidden p-2 rounded-lg bg-[#0E264B] border border-blue-300/25 text-[#F5B700] focus:outline-none"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuAbierto ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Menú desplegable en Móvil */}
        {menuAbierto && (
          <nav
            aria-label="Navegación móvil"
            className="md:hidden mt-4 bg-[#0E264B]/95 backdrop-blur-md border border-[#F5B700]/35 rounded-2xl p-5 flex flex-col gap-4 text-xs font-bold tracking-widest uppercase shadow-2xl"
          >
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setMenuAbierto(false);
                setModalActivo(null);
              }}
              className="hover:text-[#F5B700] transition"
            >
              Inicio
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuAbierto(false);
                setModalActivo('servicios');
              }}
              className="text-left hover:text-[#F5B700] uppercase tracking-widest font-bold transition"
            >
              Servicios
            </button>
            <a
              href={urlWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuAbierto(false)}
              className="text-[#F5B700] hover:underline"
            >
              Contacto
            </a>
          </nav>
        )}
      </header>

      {/* BLOQUE CENTRAL SUPERIOR: SELECTOR INTERACTIVO MISIÓN / VISIÓN */}
      <section
        aria-label="Misión y Visión ANCA"
        className="w-full max-w-2xl mx-auto px-6 pt-3 pb-2 relative z-10"
      >
        <div className="bg-[#0B2040]/85 backdrop-blur-md border border-[#F5B700]/45 rounded-2xl p-4 sm:px-6 sm:py-4 shadow-[0_12px_35px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-center gap-2 mb-2.5">
            <button
              type="button"
              onClick={() => setTabIdentidad('mision')}
              className={`px-5 py-1.5 rounded-full text-xs font-black tracking-[0.2em] uppercase transition cursor-pointer ${
                tabIdentidad === 'mision'
                  ? 'bg-[#F5B700] text-[#07152B] shadow-[0_0_15px_rgba(245,183,0,0.4)]'
                  : 'bg-[#102C56]/80 text-slate-200 hover:text-[#F5B700]'
              }`}
            >
              MISIÓN
            </button>
            <button
              type="button"
              onClick={() => setTabIdentidad('vision')}
              className={`px-5 py-1.5 rounded-full text-xs font-black tracking-[0.2em] uppercase transition cursor-pointer ${
                tabIdentidad === 'vision'
                  ? 'bg-[#F5B700] text-[#07152B] shadow-[0_0_15px_rgba(245,183,0,0.4)]'
                  : 'bg-[#102C56]/80 text-slate-200 hover:text-[#F5B700]'
              }`}
            >
              VISIÓN
            </button>
          </div>
          <p className="text-xs sm:text-sm text-center text-blue-50/95 leading-relaxed font-medium">
            {textoIdentidad}
          </p>
        </div>
      </section>

      {/* CONTENIDO PRINCIPAL: Columnas laterales ampliadas y foto central */}
      <main className="flex-1 w-full max-w-[1560px] mx-auto px-6 md:px-10 lg:px-14 pt-4 grid grid-cols-1 lg:grid-cols-[minmax(360px,510px)_1fr_minmax(340px,430px)] gap-6 xl:gap-10 items-end relative z-10">
        
        {/* COLUMNA IZQUIERDA: Mayor escala y pegada al costado */}
        <section className="flex flex-col items-start lg:pb-12">
          {/* 4. Estado y ciudad */}
          <div className="inline-flex items-center gap-2.5 bg-[#0E264B]/90 backdrop-blur-md border border-[#F5B700]/40 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase text-blue-50 mb-5 shadow-md">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399] animate-pulse" />
            <span>
              {perfil.disponibilidad} • {perfil.ciudad}
            </span>
          </div>

          {/* 5. Titular principal ampliado */}
          <h1 className="text-4xl sm:text-5xl xl:text-[3.35rem] font-black leading-[1.04] tracking-tight uppercase mb-6 drop-shadow">
            <span className="text-white block text-2xl sm:text-3xl font-extrabold tracking-widest mb-1.5">
              HOLA, SOY
            </span>
            <span className="bg-gradient-to-r from-[#F5B700] via-[#FFE27A] to-[#E0A100] bg-clip-text text-transparent">
              {perfil.nombre}.
            </span>
          </h1>

          {/* 6. Skills principales */}
          <div className="mb-8">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-blue-200 mb-3">
              SKILLS PRINCIPALES
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {perfil.skills.slice(0, 3).map((skill, index) => (
                <li
                  key={index}
                  className="border border-[#F5B700]/50 bg-[#0E264B]/90 text-white text-xs sm:text-sm font-bold tracking-wider uppercase px-5 py-2 rounded-full shadow-sm hover:border-[#F5B700] transition"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* 10. Botón de contacto (WhatsApp) */}
          <a
            href={urlWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#F5B700] to-[#E0A100] hover:from-[#FFD038] hover:to-[#F5B700] text-[#07152B] text-xs sm:text-sm font-black tracking-widest uppercase px-8 py-4 rounded-full shadow-[0_10px_28px_rgba(245,183,0,0.38)] hover:-translate-y-0.5 transition-all"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
            </svg>
            <span>CONTÁCTAME</span>
          </a>

          {/* Bloque adaptativo en Móvil y Tablet (< 1024px) */}
          <div className="lg:hidden mt-8 flex flex-col items-start w-full">
            {datoActual && (
              <div className="w-full max-w-md bg-[#0E264B]/90 backdrop-blur-md border border-[#F5B700]/45 rounded-2xl px-4 py-3 mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[11px] font-extrabold tracking-[0.2em] uppercase text-[#F5B700]">
                    IMPACTO EN RESTAURANTES
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-blue-50">
                  {datoActual}
                </p>
              </div>
            )}

            {perfil.metricas && (
              <div className="grid grid-cols-3 gap-2.5 w-full max-w-md mb-5">
                {perfil.metricas.map((m) => (
                  <div
                    key={m.id}
                    className="bg-[#0E264B]/90 backdrop-blur-md border border-[#F5B700]/35 rounded-2xl px-2 py-3.5 text-center"
                  >
                    <p className="text-lg sm:text-xl font-black text-[#F5B700] leading-none">
                      <ContadorAnimado
                        prefijo={m.prefijo}
                        valor={m.valor}
                        decimales={m.decimales}
                        sufijo={m.sufijo}
                      />
                    </p>
                    <p className="text-[9px] font-bold uppercase tracking-normal text-slate-200 mt-1.5 leading-tight">
                      {m.etiqueta}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <p className="text-sm sm:text-base text-slate-100 leading-relaxed max-w-md mb-6 border-l-2 border-[#F5B700] pl-4">
              {perfil.descripcion}
            </p>
            <button
              type="button"
              onClick={() => setModalActivo('productos')}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F5B700] to-[#E0A100] hover:from-[#FFD038] hover:to-[#F5B700] text-[#07152B] text-xs sm:text-sm font-black tracking-widest uppercase px-8 py-4 rounded-full shadow-[0_10px_28px_rgba(245,183,0,0.38)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.3} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <span>{perfil.botonProductosTexto || 'VER MIS PRODUCTOS'}</span>
            </button>
          </div>
        </section>

        {/* 7. COLUMNA CENTRAL: Retrato centrado y anclado a la base */}
        <section className="flex justify-center items-end self-end w-full pt-4 lg:pt-0 relative">
          <div className="pointer-events-none absolute bottom-0 w-72 h-72 bg-gradient-to-t from-[#F5B700]/25 via-sky-400/15 to-transparent rounded-full blur-2xl" />

          {!errorImagen ? (
            <img
              src={perfil.imagenUrl}
              alt={`Retrato de ${perfil.nombre}`}
              onError={() => setErrorImagen(true)}
              className="relative z-10 w-64 sm:w-72 lg:w-full max-w-[330px] xl:max-w-[360px] aspect-[4/5] object-cover object-bottom block select-none drop-shadow-[0_15px_25px_rgba(0,0,0,0.65)]"
            />
          ) : (
            <div
              aria-label="Espacio para imagen de perfil"
              className="relative z-10 w-64 sm:w-72 lg:w-full max-w-[310px] aspect-[4/5] border border-dashed border-[#F5B700]/45 border-b-0 rounded-t-3xl bg-gradient-to-b from-[#0E264B]/90 to-[#07152B] flex flex-col items-center justify-end overflow-hidden pt-6 px-4 text-center"
            >
              <span className="text-[10px] font-extrabold tracking-[0.2em] uppercase text-[#F5B700] bg-[#F5B700]/10 border border-[#F5B700]/30 px-3 py-1 rounded-full mb-2">
                ANCA • FOTO 4:5
              </span>
              <p className="text-[11px] text-slate-300 mb-auto">
                Guarda tu foto PNG sin fondo como <code className="text-white">public/avatar.png</code>
              </p>
              <svg
                className="w-40 h-40 text-blue-300/25 translate-y-2"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
            </div>
          )}
        </section>

        {/* COLUMNA DERECHA EN COMPUTADOR: Ampliada y pegada al costado */}
        <section className="hidden lg:flex flex-col items-start justify-end pb-12 gap-5 w-full">
          {/* Píldora rotativa de impacto ampliada */}
          {datoActual && (
            <div className="w-full bg-[#0E264B]/90 backdrop-blur-md border border-[#F5B700]/45 rounded-2xl px-5 py-4 shadow-[0_12px_32px_rgba(0,0,0,0.4)]">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-extrabold tracking-[0.22em] uppercase text-[#F5B700]">
                  IMPACTO EN RESTAURANTES
                </span>
              </div>
              <p className="text-sm font-semibold text-blue-50 leading-snug">
                {datoActual}
              </p>
            </div>
          )}

          {/* Cuadrícula de números animados ampliada */}
          {perfil.metricas && (
            <div className="grid grid-cols-3 gap-2.5 w-full">
              {perfil.metricas.map((m) => (
                <div
                  key={m.id}
                  className="bg-[#0E264B]/90 backdrop-blur-md border border-[#F5B700]/30 hover:border-[#F5B700]/80 rounded-2xl px-2 py-4 text-center shadow-lg transition hover:-translate-y-1 flex flex-col justify-center"
                >
                  <p className="text-xl xl:text-2xl font-black text-[#F5B700] leading-none">
                    <ContadorAnimado
                      prefijo={m.prefijo}
                      valor={m.valor}
                      decimales={m.decimales}
                      sufijo={m.sufijo}
                    />
                  </p>
                  <p className="text-[9px] xl:text-[10px] font-extrabold uppercase tracking-normal text-slate-200 mt-2 leading-tight">
                    {m.etiqueta}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* 8. Descripción breve ampliada */}
          <p className="text-sm xl:text-base text-slate-100 leading-relaxed border-l-[3px] border-[#F5B700] pl-4">
            {perfil.descripcion}
          </p>

          {/* 9. Botón de productos ampliado */}
          <button
            type="button"
            onClick={() => setModalActivo('productos')}
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#F5B700] to-[#E0A100] hover:from-[#FFD038] hover:to-[#F5B700] text-[#07152B] text-xs sm:text-sm font-black tracking-widest uppercase px-8 py-4 rounded-full shadow-[0_10px_28px_rgba(245,183,0,0.38)] hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.3} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <span>{perfil.botonProductosTexto || 'VER MIS PRODUCTOS'}</span>
          </button>
        </section>
      </main>

      {/* MODAL INTERACTIVO: 6 PAQUETES DE MARKETING DIGITAL O SERVICIOS */}
      {modalActivo && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setModalActivo(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[88vh] overflow-y-auto bg-[#0E2447] border border-[#F5B700]/45 rounded-3xl p-6 sm:p-8 shadow-2xl relative"
          >
            <div className="flex items-start justify-between gap-4 border-b border-blue-300/20 pb-5 mb-6">
              <div>
                <span className="text-[11px] font-extrabold tracking-[0.22em] uppercase text-[#F5B700]">
                  {modalActivo === 'productos'
                    ? 'ENTREGABLES PARA RESTAURANTES • ANCA'
                    : 'SOLUCIONES Y CONSULTORÍA'}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-1">
                  {modalActivo === 'productos'
                    ? 'Paquetes de Marketing Digital'
                    : 'Mis Servicios'}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setModalActivo(null)}
                aria-label="Cerrar ventana"
                className="p-2 rounded-full bg-[#07152B] border border-blue-300/30 text-slate-200 hover:text-[#F5B700] hover:border-[#F5B700] transition cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {modalActivo === 'productos' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {perfil.productos?.map((item) => (
                  <article
                    key={item.id}
                    className="bg-[#07152B]/90 border border-blue-300/20 hover:border-[#F5B700]/65 rounded-2xl p-5 flex flex-col justify-between transition"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-[#143361] border border-[#F5B700]/35 flex items-center justify-center">
                          <IconoPaquete tipo={item.icono} />
                        </div>
                        <span className="text-[10px] font-extrabold tracking-widest uppercase text-blue-100 bg-[#143361] border border-blue-300/20 px-3 py-1 rounded-full">
                          {item.entregable}
                        </span>
                      </div>

                      <span className="text-[10px] font-extrabold tracking-widest uppercase text-[#F5B700]">
                        {item.categoria}
                      </span>
                      <h3 className="text-lg font-extrabold text-white mt-1 mb-2 leading-snug">
                        {item.nombre}
                      </h3>
                      <p className="text-xs text-slate-200 leading-relaxed mb-4">
                        {item.detalle}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-blue-300/15 flex items-center justify-between gap-2">
                      <span className="text-sm font-black text-[#F5B700]">
                        {item.precio}
                      </span>
                      <a
                        href={crearLinkWhatsapp(
                          `Hola Andrés, me interesa adquirir el paquete "${item.nombre}" (${item.precio}) que vi en ANCA.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#F5B700] hover:bg-[#FFD038] text-[#07152B] text-[11px] font-black tracking-wider uppercase px-4 py-2 rounded-full transition"
                      >
                        Pedir paquete
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {modalActivo === 'servicios' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {perfil.servicios?.map((serv) => (
                  <article
                    key={serv.id}
                    className="bg-[#07152B]/90 border border-blue-300/20 hover:border-[#F5B700]/65 rounded-2xl p-6 flex flex-col justify-between transition"
                  >
                    <div>
                      <span className="inline-block text-[10px] font-extrabold tracking-widest uppercase text-[#F5B700] bg-[#F5B700]/10 border border-[#F5B700]/30 px-3 py-1 rounded-full mb-3">
                        {serv.tag}
                      </span>
                      <h3 className="text-lg font-extrabold text-white mb-2">
                        {serv.titulo}
                      </h3>
                      <p className="text-xs text-slate-200 leading-relaxed mb-6">
                        {serv.detalle}
                      </p>
                    </div>

                    <a
                      href={crearLinkWhatsapp(
                        `Hola Andrés, quiero cotizar el servicio de ${serv.titulo} que vi en ANCA.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full text-center bg-gradient-to-r from-[#F5B700] to-[#E0A100] hover:from-[#FFD038] hover:to-[#F5B700] text-[#07152B] text-xs font-black tracking-widest uppercase py-2.5 rounded-full transition"
                    >
                      Cotizar por WhatsApp
                    </a>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}