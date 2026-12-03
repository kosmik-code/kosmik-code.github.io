// Kosmik tools site: Spanish / English, and download buttons that point straight at the newest installer.

const ES = {
  "nav.faq": "Preguntas",
  "intro.title": "Herramientas gratis que se encargan de las tareas de OBS alrededor de un stream.",
  "intro.lede": "Tres apps chiquitas para Windows que esperan en la bandeja: una muestra tu llamada de Discord en el stream, otra reacomoda tu escena para cada juego, y otra abre tus programas de stream. Gratis, de código abierto, y todo corre en tu propia PC.",
  "voice.short": "Quién habla en tu llamada de Discord, en el stream",
  "layouts.short": "Acomoda tus fuentes de OBS para cada juego",
  "stagehand.short": "Abre tus programas de stream cuando abrís OBS",
  "dl": "Descargar para Windows",
  "guide": "Cómo configurarla",
  "src": "Código fuente",

  "voice.tagline": "Muestra quién habla en tu llamada de Discord, directo en tu stream, con el estilo que elijas.",
  "voice.p1t": "Tus imágenes, o los avatares de Discord",
  "voice.p1": "Una imagen distinta para hablando, en silencio, muteado y ensordecido, así que también sirve para PNGtubers.",
  "voice.p2t": "Plantillas que podés ajustar",
  "voice.p2": "Una fila abajo, una columna al costado, una grilla de squad, globos de diálogo o solo quien habla, en cinco estilos.",
  "voice.p3t": "A OBS con un botón",
  "voice.p3": "<em>Agregar a OBS</em> crea la fuente de navegador en tu escena con el tamaño justo.",
  "voice.p4t": "Ningún bot en tu llamada",
  "voice.p4": "Lee tu canal de voz a través de tu propia app de Discord, en tu PC.",
  "voice.needs": "Windows 10 u 11, Discord de escritorio y OBS.",
  "voice.cap": "El editor, con la vista previa simulando una llamada.",

  "layouts.tagline": "Una sola escena que se reacomoda para cada juego, en vez de una copia por juego para mantener al día.",
  "layouts.p1t": "Una sola escena en vivo",
  "layouts.p1": "Abrís un juego y tu cámara, chat y alertas se deslizan a donde las pusiste para ese juego. Lo cerrás y volvés a tu layout de charla.",
  "layouts.p2t": "La captura sigue al juego",
  "layouts.p2": "La captura de juego o de ventana se prende y apunta al juego correcto.",
  "layouts.p3t": "Seguís acomodando todo en OBS",
  "layouts.p3": "Ubicás todo como siempre y tocás <em>Guardar desde OBS</em>. No hay otro editor que aprender.",
  "layouts.p4t": "No toca tu colección de escenas",
  "layouts.p4": "Mueve fuentes y cambia a qué apuntan. Nunca crea, borra ni renombra nada.",
  "layouts.needs": "Windows 10 u 11, y OBS 28 o más nuevo.",
  "layouts.cap": "Se acaba de abrir Elden Ring, así que su layout está en pantalla.",

  "stagehand.tagline": "Abre OBS y todo lo demás que necesita tu stream, en orden, para que no se te olvide nada.",
  "stagehand.p1t": "En orden",
  "stagehand.p1": "Cada programa arranca cuando el anterior está listo. Los que ya están abiertos los deja tranquilos.",
  "stagehand.p2t": "Un tablero de estado",
  "stagehand.p2": "Qué está corriendo, hace cuánto y qué falló, con Iniciar, Reiniciar y Cerrar.",
  "stagehand.p3t": "Un chequeo previo",
  "stagehand.p3": "OBS, su servidor WebSocket, Discord, espacio en disco e internet, antes de salir en vivo.",
  "stagehand.p4t": "Perfiles y botones de Stream Deck",
  "stagehand.p4": "Un grupo para stream, otro para solo grabar, y cambiás con un botón.",
  "stagehand.needs": "Windows 10 u 11. Cualquier versión de OBS.",
  "stagehand.cap": "Se abrió OBS; todo lo del perfil Stream está arriba.",

  "together.title": "Se conocen entre sí",
  "together.p": "No necesitás las tres, pero encajan. Poné el overlay de Voice en <em>Caja libre</em> y cada layout de Layouts lo puede ubicar en otro lado. Stagehand trae a las dos como presets y las puede abrir cuando abrís OBS. Comparten el mismo estilo (Studio, Daylight o Pixel) y los dos idiomas, usan puertos distintos (7429, 7430, 7431) y sus atajos por defecto no se pisan.",

  "faq.title": "Lo que suelen preguntar",
  "faq.q1": "Windows dice que «protegió su PC». ¿Es seguro?",
  "faq.a1": "Los instaladores todavía no están firmados, así que SmartScreen no los reconoce y muestra ese aviso. Tocá <strong>Más información → Ejecutar de todas formas</strong>. Si preferís revisar antes: cada instalador lo arma GitHub Actions directo desde el código público, y el registro de cada build está en la pestaña <em>Actions</em> del repo.",
  "faq.q2": "¿Cuál es la trampa?",
  "faq.a2": "Ninguna. Sin cuentas, sin publicidad, sin suscripción, sin telemetría. El código tiene licencia MIT: lo podés leer, cambiar o compilar vos. Si te gustan y querés aportar algo, hay un <a href='https://ko-fi.com/kosmikgg'>Ko-fi</a>, pero no hay nada bloqueado detrás de eso.",
  "faq.q3": "¿Sale algo de mi PC?",
  "faq.a3": "Solo la búsqueda de actualizaciones: cada unas horas cada app descarga un <code>latest.json</code> chiquito de su release en GitHub, y lo podés apagar. Las páginas se sirven desde <code>127.0.0.1</code> y rechazan a otros sitios web. Voice habla con la app de Discord de tu PC; Layouts y Stagehand hablan con OBS en tu PC.",
  "faq.q4": "¿Por qué tengo que crear una app de Discord para Voice?",
  "faq.a4": "Discord solo deja que el dueño de una app lea su canal de voz de forma local; StreamKit se salva porque es de Discord. Crear la tuya lleva unos cinco minutos, es gratis y nadie más la ve. El editor te guía paso a paso.",
  "faq.q5": "¿Por qué una página en el navegador y no una ventana?",
  "faq.a5": "Para que no quede nada pesado cargado mientras streameás. Esperando en la bandeja, cada app usa unos pocos MB de memoria; la página solo corre mientras la tenés abierta.",
  "faq.q6": "¿Mac o Linux?",
  "faq.a6": "Por ahora no. Dependen de Windows para cosas como ver qué juego o programa está abierto y arrancar con la PC.",
  "faq.q7": "Algo se rompió, o tengo una idea.",
  "faq.a7": "Abrí un issue en la página de GitHub de esa app y contá qué pasó. Cada app guarda un registro de su última ejecución en <code>%APPDATA%\\Kosmik &lt;nombre de la app&gt;</code>, que ayuda un montón.",

  "foot.made": "Hecho por Kosmik. Licencia MIT.",
  "foot.kofi": "Apoyar en Ko-fi",
  "foot.site": "Código de esta página",
};

const EN = {};
for (const el of document.querySelectorAll("[data-i18n]")) EN[el.dataset.i18n] = el.innerHTML;
const TITLE = document.title;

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
  document.title = lang === "es" ? "Herramientas Kosmik" : TITLE;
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
    for (const v of document.querySelectorAll(`[data-ver="${repo}"]`)) v.textContent = `v${r.version}`;
    const link = document.querySelector(`.get[data-repo="${repo}"] .dl`);
    if (!link) continue;
    link.href = r.url;
    const mb = (r.size / 1048576).toLocaleString(lang, { maximumFractionDigits: 1 });
    link.querySelector(".dl-meta").textContent = `v${r.version} · ${mb} MB · ${date}`;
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
for (const box of document.querySelectorAll(".get[data-repo]")) loadRelease(box.dataset.repo).catch(() => {});
