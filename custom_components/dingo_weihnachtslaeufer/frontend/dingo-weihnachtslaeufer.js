// Dingo Weihnachtsläufer – Frontend
// Ein Dackel mit Mütze oder der Weihnachtsmann mit Sack läuft ab und zu oben durch die Kopfleiste.
// Die Einstellungen kommen live aus der Integration (Websocket "dingo_weihnachtslaeufer/subscribe").
// Zum Testen in der Browser-Konsole: dingoWeihnachtslaeufer.lauf("dackel") oder dingoWeihnachtslaeufer.lauf("weihnachtsmann")
(() => {
  if (window.__dingoWeihnachtslaeufer) return;
  window.__dingoWeihnachtslaeufer = true;

  const ERSTER_LAUF = 15 * 1000; // erster Auftritt 15 s nach dem Öffnen
  const NEU_PRUEFEN = 10 * 60 * 1000; // außerhalb des Zeitraums alle 10 min nachsehen

  const FIGUREN = {
    dackel: {
      breite: 84,
      hoehe: 51,
      svg: `
  <svg viewBox="0 0 232 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="120" cy="134" rx="80" ry="4" fill="rgba(0,0,0,.18)"/>
    <path class="wl-wedel" d="M45,72 Q22,62 14,40" stroke="#7A3E12" stroke-width="7" stroke-linecap="round" fill="none"/>
    <rect class="wl-bein wl-a" x="62"  y="92" width="13" height="32" rx="6" fill="#6B350F"/>
    <rect class="wl-bein wl-b" x="150" y="92" width="13" height="32" rx="6" fill="#6B350F"/>
    <rect x="38" y="62" width="150" height="46" rx="23" fill="#9C5219"/>
    <ellipse cx="115" cy="97" rx="55" ry="9" fill="#B8692A"/>
    <rect class="wl-bein wl-b" x="48"  y="92" width="14" height="33" rx="6" fill="#8A4616"/>
    <rect class="wl-bein wl-a" x="164" y="92" width="14" height="33" rx="6" fill="#8A4616"/>
    <ellipse cx="178" cy="72" rx="18" ry="22" fill="#9C5219"/>
    <ellipse cx="188" cy="58" rx="22" ry="20" fill="#9C5219"/>
    <ellipse cx="209" cy="64" rx="17" ry="10" fill="#A85A1E"/>
    <ellipse cx="223" cy="60.5" rx="5" ry="4.5" fill="#1A1A1A"/>
    <path d="M206,70 Q212,73 218,69" stroke="#3A1A05" stroke-width="1.5" fill="none"/>
    <ellipse cx="199.5" cy="52" rx="3.5" ry="4" fill="#1A1A1A"/>
    <circle cx="199.3" cy="50.3" r="1.25" fill="#fff"/>
    <ellipse cx="178" cy="68" rx="10" ry="18" fill="#5E2E0C" transform="rotate(12 178 54)"/>
    <path d="M166,74 Q178,86 194,78" stroke="#1E7A34" stroke-width="6" fill="none"/>
    <circle cx="181" cy="87" r="5" fill="gold" stroke="#B8860B" stroke-width="1"/>
    <path d="M168,44 Q182,8 210,4 Q222,14 214,30 Q206,16 200,22 L208,42 Z" fill="#D62828"/>
    <rect x="164" y="36" width="48" height="12" rx="6" fill="#fff"/>
    <circle cx="214" cy="31" r="7" fill="#fff"/>
  </svg>`,
    },
    weihnachtsmann: {
      breite: 46,
      hoehe: 53,
      svg: `
  <svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="62" cy="145" rx="32" ry="3.5" fill="rgba(0,0,0,.18)"/>
    <!-- Sack auf dem Rücken -->
    <path d="M30,38 Q6,62 14,96 Q30,116 52,104 Q64,84 56,48 Q46,34 30,38 Z" fill="#8D5A2B"/>
    <path d="M22,60 Q30,76 24,94" stroke="#6E4520" stroke-width="2.5" fill="none" opacity=".6"/>
    <rect x="20" y="22" width="16" height="16" rx="2" fill="#2E7D32" transform="rotate(-14 28 30)"/>
    <rect x="26.5" y="22" width="3" height="16" fill="#FDD835" transform="rotate(-14 28 30)"/>
    <rect x="34" y="16" width="14" height="14" rx="2" fill="#1565C0" transform="rotate(10 41 23)"/>
    <rect x="34" y="21.5" width="14" height="3" fill="#E53935" transform="rotate(10 41 23)"/>
    <path d="M28,40 Q40,34 52,42" stroke="#5B3A1A" stroke-width="5" stroke-linecap="round" fill="none"/>
    <!-- hinteres Bein -->
    <g class="wl-bein wl-b">
      <rect x="52" y="104" width="14" height="30" fill="#B71C1C"/>
      <rect x="50" y="128" width="22" height="12" rx="5" fill="#222"/>
    </g>
    <!-- Mantel -->
    <rect x="42" y="56" width="50" height="58" rx="22" fill="#D32F2F"/>
    <rect x="42" y="104" width="50" height="11" rx="5.5" fill="#fff"/>
    <rect x="64" y="58" width="7" height="50" fill="#fff"/>
    <rect x="42" y="84" width="50" height="8" fill="#222"/>
    <rect x="62" y="82" width="12" height="12" rx="2" fill="none" stroke="#FBC02D" stroke-width="2.5"/>
    <!-- vorderes Bein -->
    <g class="wl-bein wl-a">
      <rect x="68" y="104" width="14" height="30" fill="#C62828"/>
      <rect x="66" y="128" width="22" height="12" rx="5" fill="#222"/>
    </g>
    <!-- Arm hält den Sack -->
    <path d="M62,66 Q48,58 46,44" stroke="#C62828" stroke-width="12" stroke-linecap="round" fill="none"/>
    <circle cx="46" cy="42" r="7" fill="#222"/>
    <!-- Kopf -->
    <circle cx="74" cy="42" r="14" fill="#F6C9A8"/>
    <path d="M58,42 Q58,72 76,76 Q94,72 92,42 Q76,52 58,42 Z" fill="#fff"/>
    <ellipse cx="80" cy="48" rx="8" ry="4" fill="#fff"/>
    <circle cx="87" cy="44" r="3.8" fill="#E8967A"/>
    <circle cx="81" cy="38" r="1.9" fill="#222"/>
    <circle cx="74" cy="46" r="3" fill="#F2A7A0" opacity=".6"/>
    <!-- Mütze -->
    <path d="M58,34 Q62,8 88,8 Q104,14 102,28 Q96,20 90,22 L92,32 Z" fill="#D32F2F"/>
    <rect x="56" y="28" width="38" height="9" rx="4.5" fill="#fff"/>
    <circle cx="102" cy="29" r="6" fill="#fff"/>
  </svg>`,
    },
    wichtel: {
      breite: 38,
      hoehe: 50,
      svg: `
  <svg viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="51" cy="125" rx="26" ry="3" fill="rgba(0,0,0,.18)"/>
    <!-- hinteres Bein -->
    <g class="wl-bein wl-b">
      <rect x="40" y="96" width="10" height="20" fill="#2F5D2A"/>
      <rect x="36" y="112" width="18" height="9" rx="4.5" fill="#5D3A1A"/>
    </g>
    <!-- Arm -->
    <path d="M60,70 Q70,76 74,86" stroke="#2E7D32" stroke-width="8" stroke-linecap="round" fill="none"/>
    <circle cx="75" cy="88" r="5" fill="#C62828"/>
    <!-- Kittel -->
    <path d="M29,102 Q29,62 50,58 Q72,62 72,102 Z" fill="#2E7D32"/>
    <rect x="30" y="86" width="41" height="6" fill="#5D3A1A"/>
    <rect x="47" y="85" width="8" height="8" rx="1.5" fill="none" stroke="#FBC02D" stroke-width="2"/>
    <!-- vorderes Bein -->
    <g class="wl-bein wl-a">
      <rect x="54" y="96" width="10" height="20" fill="#3E7A35"/>
      <rect x="51" y="112" width="18" height="9" rx="4.5" fill="#6D4421"/>
    </g>
    <!-- Bart -->
    <path d="M30,58 Q32,92 52,98 Q72,92 74,58 Z" fill="#F5F5F5"/>
    <path d="M42,70 Q46,84 52,88 M58,70 Q60,82 56,90" stroke="#DADADA" stroke-width="1.5" fill="none"/>
    <!-- Mütze bis über die Augen -->
    <path d="M24,62 Q28,24 54,6 Q66,0 66,8 Q70,30 80,62 Q52,68 24,62 Z" fill="#D32F2F"/>
    <path d="M24,62 Q52,68 80,62" stroke="#B71C1C" stroke-width="3" fill="none"/>
    <circle cx="63" cy="6" r="4.5" fill="#fff"/>
    <!-- Nase -->
    <ellipse cx="62" cy="64" rx="8.5" ry="7.5" fill="#F2A88F"/>
    <ellipse cx="64" cy="62" rx="2.5" ry="2" fill="#fff" opacity=".5"/>
  </svg>`,
    },
    elch: {
      breite: 70,
      hoehe: 54,
      svg: `
  <svg viewBox="0 0 220 170" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="104" cy="164" rx="72" ry="4" fill="rgba(0,0,0,.18)"/>
    <!-- Beine hinten (dunkler) -->
    <g class="wl-bein wl-a">
      <rect x="62" y="98" width="12" height="54" rx="5" fill="#4E2C14"/>
      <rect x="61" y="148" width="14" height="10" rx="3" fill="#1E120A"/>
    </g>
    <g class="wl-bein wl-b">
      <rect x="140" y="98" width="12" height="54" rx="5" fill="#4E2C14"/>
      <rect x="139" y="148" width="14" height="10" rx="3" fill="#1E120A"/>
    </g>
    <!-- Schwänzchen -->
    <ellipse cx="40" cy="76" rx="6" ry="9" fill="#6B3E1E"/>
    <!-- Körper mit Buckel -->
    <ellipse cx="102" cy="86" rx="64" ry="32" fill="#7B4A24"/>
    <ellipse cx="138" cy="64" rx="28" ry="18" fill="#7B4A24"/>
    <ellipse cx="102" cy="106" rx="44" ry="8" fill="#8D5A2F"/>
    <!-- Beine vorne -->
    <g class="wl-bein wl-b">
      <rect x="50" y="98" width="13" height="56" rx="5" fill="#6B3E1E"/>
      <rect x="49" y="148" width="15" height="10" rx="3" fill="#2B1A0E"/>
    </g>
    <g class="wl-bein wl-a">
      <rect x="152" y="98" width="13" height="56" rx="5" fill="#6B3E1E"/>
      <rect x="151" y="148" width="15" height="10" rx="3" fill="#2B1A0E"/>
    </g>
    <!-- Hals -->
    <path d="M136,58 L168,46 L184,74 L152,102 Z" fill="#7B4A24"/>
    <!-- Geweih -->
    <path d="M168,50 Q154,42 146,28 L140,16 L150,24 L148,10 L157,22 L160,8 L166,22 L172,14 L174,36 Z" fill="#C9A878"/>
    <path d="M182,48 Q186,34 196,24 L198,10 L202,22 L210,14 L207,28 L214,24 L204,40 Q196,50 186,54 Z" fill="#D9BC8F"/>
    <!-- Ohr -->
    <ellipse cx="170" cy="54" rx="9" ry="4" fill="#6B3E1E" transform="rotate(-30 170 54)"/>
    <!-- Kopf mit langer Schnauze -->
    <ellipse cx="182" cy="66" rx="15" ry="12" fill="#7B4A24"/>
    <ellipse cx="197" cy="78" rx="13" ry="10" fill="#8A5530"/>
    <ellipse cx="205" cy="79" rx="2.2" ry="2.6" fill="#2B1A0E"/>
    <circle cx="185" cy="61" r="2.7" fill="#1A1A1A"/>
    <circle cx="185.8" cy="60.2" r=".9" fill="#fff"/>
    <path d="M178,82 Q180,98 186,100 Q191,92 188,82 Z" fill="#6B3E1E"/>
    <!-- roter Schal -->
    <path d="M160,72 Q170,84 186,80" stroke="#C62828" stroke-width="9" stroke-linecap="round" fill="none"/>
    <g transform="rotate(14 165 78)">
      <rect x="161" y="76" width="9" height="22" rx="2" fill="#C62828"/>
      <rect x="161" y="83" width="9" height="3" fill="#fff"/>
      <rect x="161" y="90" width="9" height="3" fill="#fff"/>
    </g>
  </svg>`,
    },
    engel: {
      breite: 46,
      hoehe: 54,
      svg: `
  <svg viewBox="0 0 110 130" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="56" cy="126" rx="18" ry="2.5" fill="rgba(0,0,0,.12)"/>
    <!-- hinterer Flügel -->
    <path class="wl-fluegel" d="M48,54 Q14,22 6,46 Q10,68 46,66 Z" fill="#DDE7EE" stroke="#B0BEC5" stroke-width="1.5"/>
    <!-- Kleid -->
    <path d="M44,52 Q57,46 70,52 L86,110 Q57,120 28,110 Z" fill="#FFFBEA" stroke="#EED9A0" stroke-width="1.5"/>
    <path d="M28,110 Q57,120 86,110" stroke="#FBC02D" stroke-width="4" fill="none"/>
    <path d="M50,56 L46,108 M64,56 L70,108" stroke="#F3E6C0" stroke-width="1.5" fill="none"/>
    <!-- Arm mit Stern -->
    <path d="M66,60 Q80,70 87,62" stroke="#FFFBEA" stroke-width="8" stroke-linecap="round" fill="none"/>
    <circle cx="88" cy="60" r="4" fill="#FCD9B8"/>
    <polygon points="94,41 96.4,46.8 102.6,47.2 97.8,51.2 99.3,57.3 94,54 88.7,57.3 90.2,51.2 85.4,47.2 91.6,46.8" fill="#FFD54F" stroke="#F9A825" stroke-width="1"/>
    <!-- Kopf -->
    <circle cx="58" cy="34" r="13" fill="#FCD9B8"/>
    <path d="M45,36 Q43,18 58,18 Q73,18 72,32 Q66,24 58,26 Q50,27 48,40 Z" fill="#F9D35B"/>
    <circle cx="46" cy="42" r="5" fill="#F9D35B"/>
    <circle cx="49" cy="48" r="4" fill="#F9D35B"/>
    <circle cx="64" cy="33" r="1.7" fill="#3A2A1A"/>
    <circle cx="65" cy="39" r="2.6" fill="#F8A5A5" opacity=".6"/>
    <path d="M61,41 Q65,44 69,40" stroke="#B5523B" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <!-- Heiligenschein -->
    <ellipse cx="57" cy="11" rx="13" ry="4" fill="none" stroke="#FFD54F" stroke-width="3"/>
    <!-- vorderer Flügel -->
    <path class="wl-fluegel wl-b" d="M50,58 Q20,36 14,60 Q22,80 50,70 Z" fill="#FFFFFF" stroke="#B0BEC5" stroke-width="1.5"/>
  </svg>`,
    },
  };

  const style = document.createElement("style");
  style.textContent = `
    #wl-bahn {
      position: fixed; left: 0; right: 0;
      top: env(safe-area-inset-top, 0px);
      height: var(--header-height, 56px);
      pointer-events: none; z-index: 9999; overflow: hidden; display: none;
    }
    #wl-figur { position: absolute; left: 0; bottom: 1px; will-change: transform; }
    #wl-figur svg { width: 100%; height: 100%; overflow: visible; animation: wl-hops .22s ease-in-out infinite alternate; }
    #wl-figur.wl-links svg { animation-name: wl-hops-links; }
    #wl-figur .wl-bein { transform-box: fill-box; transform-origin: 50% 0; animation: wl-bein .22s ease-in-out infinite alternate; }
    #wl-figur .wl-bein.wl-b { animation-direction: alternate-reverse; }
    #wl-figur .wl-wedel { transform-box: view-box; transform-origin: 45px 72px; animation: wl-wedel .15s ease-in-out infinite alternate; }
    #wl-figur .wl-fluegel { transform-box: fill-box; transform-origin: 100% 70%; animation: wl-flattern .28s ease-in-out infinite alternate; }
    #wl-figur .wl-fluegel.wl-b { animation-delay: -.08s; }
    @keyframes wl-flattern { from { transform: rotate(-18deg); } to { transform: rotate(12deg); } }
    @keyframes wl-bein  { from { transform: rotate(-22deg); } to { transform: rotate(22deg); } }
    @keyframes wl-wedel { from { transform: rotate(-15deg); } to { transform: rotate(20deg); } }
    @keyframes wl-hops  { from { transform: translateY(0); } to { transform: translateY(-2px); } }
    @keyframes wl-hops-links { from { transform: scaleX(-1) translateY(0); } to { transform: scaleX(-1) translateY(-2px); } }
  `;

  let config = null;
  let bahn = null;
  let figur = null;
  let laeuft = false;
  let timer = null;
  let ersterLauf = true;

  function aufbauen() {
    if (bahn) return;
    document.head.appendChild(style);
    bahn = document.createElement("div");
    bahn.id = "wl-bahn";
    figur = document.createElement("div");
    figur.id = "wl-figur";
    bahn.appendChild(figur);
    document.body.appendChild(bahn);
  }

  function heute() {
    const d = new Date();
    const zwei = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${zwei(d.getMonth() + 1)}-${zwei(d.getDate())}`;
  }

  function imZeitraum() {
    if (!config || !config.aktiv) return false;
    const t = heute();
    return t >= config.start && t <= config.ende;
  }

  function planen(ms) {
    clearTimeout(timer);
    if (!config) return;
    if (!imZeitraum()) {
      timer = setTimeout(() => planen(), NEU_PRUEFEN);
      return;
    }
    const min = Math.max(1, Number(config.pause_min) || 3) * 60000;
    const max = Math.max(min, (Number(config.pause_max) || 8) * 60000);
    timer = setTimeout(() => lauf(), ms ?? min + Math.random() * (max - min));
  }

  function lauf(welche, erzwingen = false) {
    if (laeuft) return;
    if (!erzwingen) {
      if (!imZeitraum()) return planen();
      if (document.hidden) return planen();
    }
    aufbauen();
    laeuft = true;

    let name = welche || (config && config.figur) || "dackel";
    if (name === "abwechselnd" || !FIGUREN[name]) {
      const alle = Object.keys(FIGUREN);
      name = alle[Math.floor(Math.random() * alle.length)];
    }
    const f = FIGUREN[name];
    figur.innerHTML = f.svg;
    figur.style.width = f.breite + "px";
    figur.style.height = f.hoehe + "px";

    const breite = window.innerWidth;
    const nachRechts = Math.random() < 0.5;
    const start = nachRechts ? -f.breite - 20 : breite + 20;
    const ziel = nachRechts ? breite + 20 : -f.breite - 20;
    figur.classList.toggle("wl-links", !nachRechts);
    bahn.style.display = "block";

    const tempo = Math.max(10, Number(config && config.tempo) || 110);
    const dauer = ((breite + f.breite + 40) / tempo) * 1000;
    const anim = figur.animate(
      [{ transform: `translateX(${start}px)` }, { transform: `translateX(${ziel}px)` }],
      { duration: dauer, easing: "linear", fill: "forwards" }
    );
    anim.onfinish = anim.oncancel = () => {
      bahn.style.display = "none";
      figur.innerHTML = "";
      laeuft = false;
      planen();
    };
  }

  function nachricht(msg) {
    if (msg && "config" in msg) {
      config = msg.config;
      if (!config) {
        clearTimeout(timer);
        return;
      }
      planen(ersterLauf ? ERSTER_LAUF : undefined);
      ersterLauf = false;
    }
    if (msg && msg.run) lauf(undefined, true);
  }

  async function verbinden() {
    for (;;) {
      const conn = document.querySelector("home-assistant")?.hass?.connection;
      if (conn) {
        try {
          await conn.subscribeMessage(nachricht, { type: "dingo_weihnachtslaeufer/subscribe" });
        } catch (err) {
          console.warn("Dingo Weihnachtsläufer: Verbindung fehlgeschlagen", err);
        }
        return;
      }
      await new Promise((r) => setTimeout(r, 1000));
    }
  }

  // Für Tests in der Konsole
  window.dingoWeihnachtslaeufer = {
    lauf: (welche) => lauf(welche, true),
    figuren: Object.keys(FIGUREN),
    _svg: (name) => FIGUREN[name]?.svg,
    get config() {
      return config;
    },
    _setConfig: (c) => nachricht({ config: c }),
  };

  verbinden();
})();
