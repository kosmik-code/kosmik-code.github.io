// Kosmik Suite site: Spanish / English, and download buttons that point straight at the newest installer.

const ES = {
  "stream.p1t": "Leé y respondé en un solo lugar",
  "stream.p1": "Respondé en una plataforma o escribí en todas. <em>Para responder</em> junta los mensajes que te esperan.",
  "stream.p2t": "Título y categoría de una",
  "stream.p2": "Guardá un preset por juego y actualizá las tres plataformas con un botón. Antes ves qué va a cambiar.",
  "stream.p3t": "Seguidores, subs, raids y propinas",
  "stream.p3": "Quedan en su propia lista hasta que les agradeciste a todos.",
  "stream.p4t": "Herramientas para el vivo",
  "stream.p4": "Una encuesta en el chat, una cuenta regresiva, contadores y <em>Momento</em>, que guarda la hora y un marcador de Twitch. Puede tener su propio atajo de teclado.",
  "stream.needs": "Funciona a través de Streamer.bot, que es gratis. También puede ir en OBS como panel.",
  "stream.tagline": "Un solo chat para Twitch, Kick y YouTube, con el título y la categoría de los tres al lado.",
  "styles.cap": "Los mismos tres overlays en los nueve estilos. Los cambios del editor se ven en OBS al instante.",
  "overlays.p1t": "Qué trae",
  "overlays.p1": "Chat, mensaje destacado, encuestas, alertas, metas, últimos nombres, qué está sonando, cuenta regresiva, pantallas de inicio y pausa, créditos, marco de cámara y más.",
  "overlays.p2t": "Nueve estilos, y después tu toque",
  "overlays.p2": "Cada overlay elige el suyo: un chat Pixel puede ir al lado de un “qué está sonando” Bubble. Después cambiá colores, letra, opacidad, esquinas y animación.",
  "overlays.p3t": "Un idioma para cada uno",
  "overlays.p3": "Español, inglés o los dos, y lo elegís en cada overlay.",
  "overlays.p4t": "A OBS con un botón",
  "overlays.p4": "<em>Agregar a OBS</em> crea las fuentes en la escena que elijas. Vos solo las acomodás.",
  "overlays.tagline": "Dieciocho overlays que combinan entre sí.",
  "layouts.cap": "Se acaba de abrir Minecraft, así que su layout está en pantalla.",
  "layouts.p1t": "Abrís un juego y se acomoda",
  "layouts.p1": "Tu cámara, chat y alertas se deslizan a donde las pusiste para ese juego. Lo cerrás y volvés a tu layout de charla.",
  "layouts.p2t": "La captura sigue al juego",
  "layouts.p2": "La captura de juego o de ventana se prende y apunta al juego correcto.",
  "layouts.p3t": "Seguís acomodando todo en OBS",
  "layouts.p3": "Ubicás todo como siempre y tocás <em>Guardar desde OBS</em>. No hay otro editor que aprender.",
  "layouts.tagline": "Una sola escena que se reacomoda para cada juego, en vez de una copia por juego para mantener al día.",
  "voice.cap": "El editor, con la vista previa simulando una llamada.",
  "voice.p1t": "Tus imágenes, o los avatares de Discord",
  "voice.p1": "Una imagen distinta para hablando, en silencio, muteado y ensordecido, así que también sirve para PNGtubers.",
  "voice.p2t": "Plantillas que podés ajustar",
  "voice.p2": "Una fila abajo, una columna al costado, una grilla de squad, globos de diálogo o solo quien habla.",
  "voice.p3t": "Ningún bot en tu llamada",
  "voice.p3": "Lee tu canal de voz a través de tu propia app de Discord, en tu PC.",
  "voice.needs": "Necesita Discord de escritorio.",
  "voice.tagline": "Muestra quién habla en tu llamada de Discord, directo en tu stream.",
  "programs.cap": "46 minutos en vivo y todo lo del perfil Stream está abierto.",
  "programs.p1t": "En orden",
  "programs.p1": "Cada programa arranca cuando el anterior está listo. Los que ya están abiertos los deja tranquilos.",
  "programs.p2t": "Un chequeo previo",
  "programs.p2": "OBS, Discord, espacio en disco, internet y tus programas, antes de salir en vivo.",
  "programs.p3t": "Salud del stream",
  "programs.p3": "La escena al aire, el bitrate, los cuadros perdidos y qué capturas y overlays están activos.",
  "programs.name": "Programas",
  "programs.tagline": "Abre todo lo que necesita tu stream cuando abrís OBS, y lo vigila mientras estás en vivo.",
  "faq.q1": "¿Manda mi stream a varias plataformas?",
  "faq.a1": "No. Seguí mandando el video como hasta ahora, con un plugin de OBS o un servicio de restream. Kosmik Suite se ocupa de todo lo demás: chat, títulos, overlays, escenas y programas.",
  "faq.q2": "Ya uso Kosmik Voice, Layouts o Stagehand. ¿Qué pasa con ellas?",
  "faq.a2": "La suite las reemplaza. La primera vez que la abrís encuentra su configuración y te ofrece <em>Traer todo acá</em>. Cierra las apps viejas, copia su configuración y deja las carpetas viejas como están. Tus fuentes y paneles de OBS siguen con las mismas direcciones. Las apps separadas siguen en GitHub: <a href=\"https://github.com/kosmik-code/kosmik-voice\">Voice</a>, <a href=\"https://github.com/kosmik-code/kosmik-layouts\">Layouts</a>, <a href=\"https://github.com/kosmik-code/kosmik-stagehand\">Stagehand</a>.",
  "faq.q3": "¿Necesito todo?",
  "faq.a3": "No. Apagá en <em>Ajustes</em> las secciones que no uses. Su configuración queda guardada por si las querés después.",
  "faq.q4": "Windows dice que «protegió su PC». ¿Es seguro?",
  "faq.a4": "El instalador todavía no está firmado, así que SmartScreen no lo reconoce y muestra ese aviso. Tocá <strong>Más información → Ejecutar de todas formas</strong>. Si preferís revisar antes: el instalador lo arma GitHub Actions directo desde el código público, y el registro de cada build está en la pestaña <em>Actions</em> del repo.",
  "faq.q5": "¿Cuál es la trampa?",
  "faq.a5": "Ninguna. Sin cuenta de Kosmik, sin publicidad, sin suscripción, sin telemetría. El código tiene licencia MIT: lo podés leer, cambiar o compilar vos. Si te gusta y querés aportar algo, hay un <a href=\"https://ko-fi.com/kosmikgg\">Ko-fi</a>, pero no hay nada bloqueado detrás de eso.",
  "faq.q6": "¿Sale algo de mi PC?",
  "faq.a6": "Solo lo que necesita cada función. Tus mensajes y cambios de título salen por tu propio Streamer.bot. Los emotes y avatares se cargan de sus sitios, Voice inicia sesión en Discord, el chequeo previo prueba tu internet y la app busca versiones nuevas en GitHub. Tu configuración queda en tu PC, y las páginas solo les responden a programas de tu PC.",
  "faq.q7": "¿Por qué tengo que crear una app de Discord para Voice?",
  "faq.a7": "Discord solo deja que el dueño de una app lea su canal de voz de forma local; StreamKit se salva porque es de Discord. Crear la tuya lleva unos minutos, es gratis y nadie más la ve. El editor te guía paso a paso.",
  "faq.q8": "¿Mac o Linux?",
  "faq.a8": "Por ahora no. Depende de Windows para cosas como ver qué juego está abierto y arrancar con la PC.",
  "faq.q9": "Algo se rompió, o tengo una idea.",
  "faq.a9": "<a href=\"https://github.com/kosmik-code/kosmik-suite/issues\">Abrí un issue</a> y contá qué pasó. El registro en <code>%APPDATA%\\Kosmik Suite\\kosmik-suite.log</code> ayuda un montón; leelo antes de compartirlo, por si muestra algo privado.",
  "stream.short": "Un chat, título y categoría para Twitch, Kick y YouTube, más 18 overlays",
  "layouts.short": "Acomoda tus fuentes de OBS para cada juego",
  "voice.short": "Quién habla en tu llamada de Discord, en el stream",
  "programs.short": "Abre tus programas de stream cuando abrís OBS",
  "nav.faq": "Preguntas",
  "intro.title": "Todo tu stream en una sola ventana.",
  "intro.lede": "Kosmik Suite junta el chat de Twitch, Kick y YouTube, cambia el título en los tres y se ocupa de tus overlays, tus layouts de OBS, tu llamada de Discord y tus programas de stream. Gratis, de código abierto, para Windows.",
  "dl": "Descargar para Windows",
  "guide": "Cómo configurarla",
  "src": "Código fuente",
  "intro.needs": "Windows 10 u 11, y OBS 28 o más nuevo. En español e inglés.",
  "live.cap": "Tres chats en una sola lista, con el título, la actividad y las herramientas al lado. Cada panel se puede mover, agrandar u ocultar.",
  "together.title": "Uno solo de cada cosa",
  "together.p": "Un ícono en la bandeja, una conexión con OBS, una lista de atajos, una actualización. Si una sección falla, arranca de nuevo sola y las demás siguen. Las actualizaciones esperan a que toques el botón, y se bloquean mientras OBS diga que estás en vivo o grabando.",
  "faq.title": "Lo que suelen preguntar",
  "foot.made": "Hecho por Kosmik. Licencia MIT.",
  "foot.kofi": "Apoyar en Ko-fi",
  "foot.site": "Código de esta página",
};

const EN = {};
for (const el of document.querySelectorAll("[data-i18n]")) EN[el.dataset.i18n] = el.innerHTML;

function store(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch { return null; }
}

function setLanguage(lang) {
  const dict = lang === "es" ? ES : EN;
  document.documentElement.lang = lang;
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const html = dict[el.dataset.i18n];
    if (html != null) el.innerHTML = html;
  }
  const button = document.getElementById("lang");
  button.textContent = lang === "es" ? "EN" : "ES";
  button.setAttribute("aria-label", lang === "es" ? "English" : "Español");
  showReleases();
}

let lang = store("kosmik-lang") || (/^es\b/i.test(navigator.language || "") ? "es" : "en");
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "es" ? "en" : "es";
  store("kosmik-lang", lang);
  setLanguage(lang);
});

// ---------------------------------------------------------------- releases
// Each button starts as a link to the release page; once GitHub says which installer is newest,
// it downloads that file directly and shows its version, size and date.
const releases = {};

function showReleases() {
  for (const [repo, r] of Object.entries(releases)) {
    const date = new Date(r.date).toLocaleDateString(lang, { day: "numeric", month: "short", year: "numeric" });
    const mb = (r.size / 1048576).toLocaleString(lang, { maximumFractionDigits: 1 });
    for (const link of document.querySelectorAll(`.get[data-repo="${repo}"] .dl`)) {
      link.href = r.url;
      link.querySelector(".dl-meta").textContent = `v${r.version} · ${mb} MB · ${date}`;
    }
  }
}

async function loadRelease(repo) {
  const res = await fetch(`https://api.github.com/repos/kosmik-code/${repo}/releases/latest`, { headers: { Accept: "application/vnd.github+json" } });
  if (!res.ok) return;
  const data = await res.json();
  const exe = (data.assets || []).find((a) => /-setup\.exe$/i.test(a.name));
  if (!exe) return;
  releases[repo] = {
    url: exe.browser_download_url,
    size: exe.size,
    version: String(data.tag_name || "").replace(/^v/, ""),
    date: data.published_at,
  };
  showReleases();
}

setLanguage(lang);
for (const repo of new Set([...document.querySelectorAll(".get[data-repo]")].map((box) => box.dataset.repo))) loadRelease(repo).catch(() => {});
