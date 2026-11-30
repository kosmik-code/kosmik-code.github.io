// Kosmik tools site: Spanish / English, and download buttons that point straight at the newest installer.

const ES = {
  "hero.eyebrow": "Herramientas gratis para streamers",
  "hero.title": "Apps chiquitas que te sacan el laburo de salir en vivo.",
  "hero.lede": "Tres apps de bandeja para Windows que trabajan con OBS. Corren en tu propia PC: sin cuentas, sin nube, nada que alojar. Cada una pesa 2,5 MB y se actualiza sola con un clic.",
  "voice.short": "Quién habla en tu llamada de Discord, en el stream",
  "layouts.short": "Tu escena de OBS se acomoda sola para cada juego",
  "stagehand.short": "Abre tus programas de stream cuando abrís OBS",
  "dl": "Descargar para Windows",
  "guide": "Cómo configurarla",
  "voice.tagline": "Mostrá quién habla en tu llamada de Discord, directo en tu stream.",
  "voice.p1": "<strong>Tus propias imágenes</strong> o los avatares de Discord, con una imagen distinta para hablando, en silencio, muteado y ensordecido. También sirve para PNGtubers.",
  "voice.p2": "<strong>Diseños listos:</strong> una fila abajo, una columna al costado, una grilla de squad, globos de diálogo, solo quien habla… en cinco estilos.",
  "voice.p3": "<strong>A OBS con un clic:</strong> <em>Agregar a OBS</em> crea la fuente en tu escena, con el tamaño justo.",
  "voice.p4": "<strong>Privada:</strong> habla con tu propia app de Discord. Ningún bot entra a tu llamada y no se sube nada.",
  "voice.needs": "Necesita Windows 10 u 11, Discord de escritorio y OBS.",
  "layouts.tagline": "Tu escena de OBS se reacomoda sola para cada juego que jugás.",
  "layouts.p1": "<strong>Una sola escena en vivo.</strong> Abrís un juego y tu cámara, chat y alertas se deslizan a donde las pusiste para ese juego. Lo cerrás y volvés a tu «just chatting».",
  "layouts.p2": "<strong>Las capturas siguen al juego:</strong> la Captura de juego o de ventana se prende y apunta al juego correcto.",
  "layouts.p3": "<strong>Acomodás todo en OBS, como siempre.</strong> La app recuerda cada acomodo como un layout.",
  "layouts.p4": "<strong>Segura:</strong> nunca crea, borra ni renombra nada en OBS.",
  "layouts.needs": "Necesita Windows 10 u 11 y OBS 28 o más nuevo.",
  "stagehand.tagline": "Tus programas de stream, abiertos por vos cuando abrís OBS.",
  "stagehand.p1": "<strong>En orden:</strong> Streamer.bot, Speaker.bot, StreamLinkr y lo que agregues, cada uno cuando el anterior está listo.",
  "stagehand.p2": "<strong>Un tablero de estado</strong> que muestra qué está corriendo y qué falló, con Iniciar, Reiniciar y Cerrar.",
  "stagehand.p3": "<strong>Un chequeo previo</strong> antes de salir en vivo: OBS, su servidor WebSocket, Discord, espacio en disco, internet.",
  "stagehand.p4": "<strong>Perfiles y botones de Stream Deck</strong> para stream, solo grabar o pruebas.",
  "stagehand.needs": "Necesita Windows 10 u 11. Funciona con cualquier versión de OBS.",
  "together.title": "Mejor juntas",
  "together.c1.t": "Voice se mueve con tus layouts",
  "together.c1.p": "Poné el overlay de Kosmik Voice en <em>Caja libre</em> y cada layout de Kosmik Layouts lo puede ubicar en otro lado.",
  "together.c2.t": "Stagehand abre las otras dos",
  "together.c2.p": "Las dos vienen como presets que encuentran la app instalada solos, con un botón <em>Abrir página</em> en el tablero.",
  "together.c3.t": "Un mismo estilo, dos idiomas",
  "together.c3.p": "El mismo estilo de página (Studio, Daylight, Pixel) en español o inglés, y atajos de teclado que no se pisan.",
  "install.title": "Instalación",
  "install.s1": "Descargá el instalador y ejecutalo. No hace falta ser administrador.",
  "install.s2": "Windows puede decir <em>«Windows protegió su PC»</em> porque el instalador todavía no está firmado. Tocá <strong>Más información → Ejecutar de todas formas</strong>.",
  "install.s3": "La página de la app se abre en tu navegador y la app queda en la bandeja, al lado del reloj. Arranca con Windows y te ofrece las actualizaciones sola.",
  "foot.made": "Hecho por Kosmik, un streamer al que le gusta construir cosas. Gratis y de código abierto con licencia MIT.",
};

const EN = {};
for (const el of document.querySelectorAll("[data-i18n]")) EN[el.dataset.i18n] = el.innerHTML;
const META = { title: document.title, lede: document.querySelector('meta[name="description"]').content };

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
  document.title = lang === "es" ? "Herramientas Kosmik" : META.title;
  showDownloads();
}

let lang = store("kosmik-lang") || (/^es\b/i.test(navigator.language || "") ? "es" : "en");
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "es" ? "en" : "es";
  store("kosmik-lang", lang);
  setLanguage(lang);
});

// ---------------------------------------------------------------- downloads
// Each button starts as a link to the release page; once GitHub says which installer is newest,
// it downloads that file directly and shows its version and size.
const releases = {};

function showDownloads() {
  for (const box of document.querySelectorAll(".get[data-repo]")) {
    const r = releases[box.dataset.repo];
    if (!r) continue;
    const link = box.querySelector(".dl");
    link.href = r.url;
    const mb = (r.size / 1048576).toLocaleString(lang, { maximumFractionDigits: 1 });
    link.querySelector(".dl-meta").textContent = `v${r.version} · ${mb} MB`;
  }
}

async function loadRelease(repo) {
  const res = await fetch(`https://api.github.com/repos/kosmik-code/${repo}/releases/latest`, { headers: { Accept: "application/vnd.github+json" } });
  if (!res.ok) return;
  const data = await res.json();
  const exe = (data.assets || []).find((a) => /-setup\.exe$/i.test(a.name));
  if (!exe) return;
  releases[repo] = { url: exe.browser_download_url, size: exe.size, version: String(data.tag_name || "").replace(/^v/, "") };
  showDownloads();
}

setLanguage(lang);
for (const box of document.querySelectorAll(".get[data-repo]")) loadRelease(box.dataset.repo).catch(() => {});
