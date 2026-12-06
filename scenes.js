// Flat illustrations for each moment of the day. viewBox 1600 x 900.
// Hotspot positions in data.js are percentages of this same box.

(function () {
  const C = {
    red: '#e62832', redDeep: '#b81e27', redSoft: '#fce4e5',
    teal: '#00afa5', tealDark: '#00857d', tealSoft: '#ddf4f2', tealMid: '#7fd3cd',
    yellow: '#fcc300', yellowSoft: '#fff3cc',
    cream: '#f0f0e6', ink: '#141414', grey: '#5f5c5d',
    wood: '#c9976a', woodDark: '#a5714a', woodLight: '#e2bf98',
    white: '#ffffff',
  };

  // ---------- building blocks ----------
  const room = (wall, floor, opts = {}) => `
    <rect width="1600" height="712" fill="${wall}"/>
    ${opts.pattern ? `<rect width="1600" height="712" fill="url(#${opts.pattern})" opacity=".55"/>` : ''}
    <rect y="700" width="1600" height="14" fill="${opts.board || '#ffffff'}" opacity=".9"/>
    <rect y="712" width="1600" height="188" fill="${floor}"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${-200 + i * 230} 900 L${120 + i * 175} 712" stroke="#000" stroke-opacity=".06" stroke-width="3"/>`).join('')}
    <rect y="712" width="1600" height="40" fill="#000" opacity=".05"/>`;

  const win = (x, y, w, h, sky, extra = '') => `
    <g>
      <defs>
        <linearGradient id="sky${x}${y}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/>
        </linearGradient>
        <clipPath id="clip${x}${y}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/></clipPath>
      </defs>
      <rect x="${x - 14}" y="${y - 14}" width="${w + 28}" height="${h + 28}" rx="10" fill="#fff"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="url(#sky${x}${y})"/>
      <g clip-path="url(#clip${x}${y})"><g transform="translate(${x} ${y}) scale(${w / 400} ${h / 320})">${extra}</g></g>
      <rect x="${x + w / 2 - 5}" y="${y}" width="10" height="${h}" fill="#fff"/>
      <rect x="${x}" y="${y + h * 0.42}" width="${w}" height="10" fill="#fff"/>
      <rect x="${x - 26}" y="${y + h + 12}" width="${w + 52}" height="16" rx="4" fill="#fff"/>
      <rect x="${x - 26}" y="${y + h + 26}" width="${w + 52}" height="6" fill="#000" opacity=".06"/>
    </g>`;

  const curtains = (x, y, w, h, color) => `
    <rect x="${x - 60}" y="${y - 40}" width="${w + 120}" height="10" rx="5" fill="${C.woodDark}"/>
    <path d="M${x - 50} ${y - 32} h90 c-10 ${h * 0.4} 10 ${h * 0.8} -6 ${h + 60} h-84z" fill="${color}"/>
    <path d="M${x + w + 50} ${y - 32} h-90 c10 ${h * 0.4} -10 ${h * 0.8} 6 ${h + 60} h84z" fill="${color}"/>
    <path d="M${x - 20} ${y - 30} v${h + 50} M${x + w + 20} ${y - 30} v${h + 50}" stroke="#000" stroke-opacity=".08" stroke-width="6"/>`;

  const plant = (x, y, s = 1, pot = C.red) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 0 C-60 -40 -70 -120 -30 -170 C-10 -110 -5 -60 0 0z" fill="${C.tealDark}"/>
      <path d="M0 0 C50 -50 90 -110 60 -180 C30 -120 15 -70 0 0z" fill="${C.teal}"/>
      <path d="M0 0 C-20 -70 0 -150 20 -200 C30 -130 20 -60 0 0z" fill="#2fbfb4"/>
      <path d="M0 0 C-90 -10 -120 -60 -110 -100 C-70 -70 -40 -40 0 0z" fill="${C.teal}"/>
      <path d="M-46 0 h92 l-12 70 h-68z" fill="${pot}"/>
      <rect x="-52" y="-8" width="104" height="18" rx="6" fill="${pot}"/>
      <rect x="-52" y="-8" width="104" height="18" rx="6" fill="#000" opacity=".1"/>
    </g>`;

  const frame = (x, y, w, h, inner, fc = C.woodDark) => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fc}"/>
    <rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${h - 20}" fill="#fff"/>
    <g transform="translate(${x + 10} ${y + 10})">${inner(w - 20, h - 20)}</g>`;

  const artHills = (w, h) => `<rect width="${w}" height="${h}" fill="${C.yellowSoft}"/>
    <circle cx="${w * 0.7}" cy="${h * 0.35}" r="${h * 0.14}" fill="${C.yellow}"/>
    <path d="M0 ${h} C${w * 0.3} ${h * 0.5} ${w * 0.5} ${h * 0.6} ${w} ${h * 0.7} V${h}z" fill="${C.teal}"/>
    <path d="M0 ${h} C${w * 0.4} ${h * 0.75} ${w * 0.7} ${h * 0.8} ${w} ${h * 0.9} V${h}z" fill="${C.tealDark}"/>`;
  const artPortrait = (w, h) => `<rect width="${w}" height="${h}" fill="${C.tealSoft}"/>
    <circle cx="${w * 0.5}" cy="${h * 0.42}" r="${w * 0.2}" fill="#e8b48f"/>
    <path d="M${w * 0.3} ${h * 0.36} q${w * 0.2} -${h * 0.3} ${w * 0.4} 0" fill="#d6d6d6"/>
    <path d="M${w * 0.15} ${h} q${w * 0.35} -${h * 0.5} ${w * 0.7} 0z" fill="${C.red}"/>`;
  const artFamily = (w, h) => `<rect width="${w}" height="${h}" fill="${C.redSoft}"/>
    <circle cx="${w * 0.35}" cy="${h * 0.42}" r="${w * 0.12}" fill="#c98c66"/>
    <circle cx="${w * 0.65}" cy="${h * 0.38}" r="${w * 0.13}" fill="#efc4a0"/>
    <path d="M${w * 0.12} ${h} q${w * 0.23} -${h * 0.45} ${w * 0.46} 0z" fill="${C.teal}"/>
    <path d="M${w * 0.42} ${h} q${w * 0.23} -${h * 0.52} ${w * 0.5} 0z" fill="${C.yellow}"/>`;

  const lamp = (x, y, on, shade = C.yellow) => `
    ${on ? `<ellipse cx="${x}" cy="${y + 120}" rx="220" ry="200" fill="url(#lampglow)"/>` : ''}
    <path d="M${x - 60} ${y} h120 l-26 -80 h-68z" fill="${shade}"/>
    <rect x="${x - 4}" y="${y}" width="8" height="${700 - y}" fill="${C.ink}" opacity=".75"/>
    <ellipse cx="${x}" cy="${712}" rx="46" ry="10" fill="${C.ink}" opacity=".7"/>`;

  const rug = (cx, cy, rx, ry, color, stripe = '#fff') => `
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${color}"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx - 28}" ry="${ry - 10}" fill="none" stroke="${stripe}" stroke-opacity=".5" stroke-width="5" stroke-dasharray="16 12"/>`;

  const defs = () => `
    <defs>
      <pattern id="stripes" width="44" height="44" patternUnits="userSpaceOnUse">
        <rect width="22" height="44" fill="#fff" opacity=".35"/>
      </pattern>
      <pattern id="dots" width="40" height="40" patternUnits="userSpaceOnUse">
        <circle cx="20" cy="20" r="3" fill="#fff" opacity=".6"/>
      </pattern>
      <pattern id="tiles" width="60" height="60" patternUnits="userSpaceOnUse">
        <rect width="60" height="60" fill="none" stroke="#fff" stroke-width="3"/>
      </pattern>
      <radialGradient id="lampglow"><stop offset="0" stop-color="#fff3b0" stop-opacity=".75"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>
      <radialGradient id="nightglow"><stop offset="0" stop-color="#ffe9a3" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient>
    </defs>`;

  const sunrise = `<circle cx="270" cy="250" r="60" fill="#ffb347"/><path d="M0 260 C120 220 240 240 400 215 V320 H0z" fill="#9ccfc0"/>`;
  const trees = `<circle cx="70" cy="240" r="60" fill="#8fd1b5"/><circle cx="170" cy="262" r="50" fill="#5fbfa1"/><circle cx="320" cy="232" r="70" fill="#8fd1b5"/><rect x="0" y="275" width="400" height="60" fill="#86c99a"/>`;
  const clouds = `<g fill="#fff" opacity=".9"><ellipse cx="90" cy="70" rx="50" ry="18"/><ellipse cx="130" cy="60" rx="40" ry="20"/><ellipse cx="300" cy="110" rx="60" ry="16"/></g>`;
  const moon = `<circle cx="290" cy="90" r="34" fill="#fff6d8"/><circle cx="304" cy="80" r="30" fill="#1f2b48"/>
    <g fill="#fff">${[[40, 60], [120, 30], [200, 90], [280, 50], [60, 180], [330, 140]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.5"/>`).join('')}</g>`;

  // ---------- objects with aids ----------
  const helpsoq = (x, y) => `
    <g transform="translate(${x} ${y})">
      <ellipse cx="0" cy="58" rx="70" ry="10" fill="#000" opacity=".12"/>
      <rect x="-56" y="-10" width="112" height="66" rx="16" fill="#fff"/>
      <rect x="-56" y="-10" width="112" height="66" rx="16" fill="none" stroke="${C.ink}" stroke-opacity=".15" stroke-width="3"/>
      <rect x="-34" y="-46" width="68" height="44" rx="22" fill="${C.yellowSoft}" stroke="${C.yellow}" stroke-width="6"/>
      <path d="M-20 -40 q-8 -60 18 -70 q26 8 14 70" fill="#f1d7c2" stroke="#d9b79c" stroke-width="3"/>
      <circle cx="34" cy="26" r="8" fill="${C.teal}"/>
    </g>`;

  const eyedrop = (x, y) => `
    <g transform="translate(${x} ${y})">
      <rect x="-14" y="-52" width="28" height="56" rx="8" fill="#fff" stroke="${C.ink}" stroke-opacity=".2" stroke-width="3"/>
      <rect x="-8" y="-66" width="16" height="18" rx="4" fill="${C.teal}"/>
      <path d="M-30 -20 h60 a10 10 0 0 1 0 20 h-60 a10 10 0 0 1 0 -20z" fill="${C.red}"/>
    </g>`;

  const medido = (x, y) => `
    <g transform="translate(${x} ${y})">
      <ellipse cx="0" cy="6" rx="70" ry="8" fill="#000" opacity=".12"/>
      <rect x="-56" y="-118" width="112" height="124" rx="20" fill="#fff" stroke="${C.ink}" stroke-opacity=".12" stroke-width="3"/>
      <rect x="-40" y="-100" width="80" height="34" rx="8" fill="${C.tealSoft}"/>
      <text x="0" y="-77" text-anchor="middle" font-family="Barlow" font-weight="700" font-size="18" fill="${C.tealDark}">09:00</text>
      <circle cx="0" cy="-36" r="16" fill="${C.red}"/>
      <rect x="-24" y="-12" width="48" height="10" rx="5" fill="${C.ink}" opacity=".2"/>
    </g>`;

  const dayclock = (x, y) => `
    <g transform="translate(${x} ${y})">
      <rect x="-110" y="-74" width="220" height="148" rx="14" fill="${C.ink}"/>
      <rect x="-98" y="-62" width="196" height="124" rx="8" fill="#fffdf3"/>
      <text x="0" y="-22" text-anchor="middle" font-family="Barlow" font-weight="800" font-size="30" fill="${C.ink}">Tuesday</text>
      <text x="0" y="14" text-anchor="middle" font-family="Barlow" font-weight="600" font-size="24" fill="${C.redDeep}">morning</text>
      <text x="0" y="44" text-anchor="middle" font-family="Barlow" font-weight="500" font-size="16" fill="${C.grey}">8 December</text>
    </g>`;

  const tessa = (x, y) => `
    <g transform="translate(${x} ${y})">
      <path d="M-34 -36 c-30 -50 -10 -90 10 -100 c4 30 10 60 24 100z" fill="${C.teal}"/>
      <path d="M34 -36 c26 -40 18 -84 -4 -96 c-6 34 -14 64 -30 96z" fill="${C.tealDark}"/>
      <path d="M-44 -40 h88 l-10 44 h-68z" fill="#fff" stroke="${C.ink}" stroke-opacity=".15" stroke-width="3"/>
      <circle cx="-14" cy="-20" r="5" fill="${C.ink}"/><circle cx="14" cy="-20" r="5" fill="${C.ink}"/>
      <path d="M-10 -8 q10 8 20 0" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>`;

  const videoscreen = (x, y) => `
    <g transform="translate(${x} ${y})">
      <rect x="-90" y="-70" width="180" height="120" rx="12" fill="${C.ink}"/>
      <rect x="-80" y="-60" width="160" height="100" rx="6" fill="${C.tealSoft}"/>
      <circle cx="-30" cy="-18" r="18" fill="#efc4a0"/><path d="M-56 30 q26 -40 52 0z" fill="${C.yellow}"/>
      <circle cx="34" cy="-14" r="18" fill="#c98c66"/><path d="M8 34 q26 -40 52 0z" fill="${C.red}"/>
      <path d="M-20 50 h40 l10 22 h-60z" fill="${C.ink}" opacity=".8"/>
    </g>`;

  const robotpet = (x, y) => `
    <g transform="translate(${x} ${y})">
      <ellipse cx="0" cy="0" rx="62" ry="30" fill="#f3e3cf"/>
      <circle cx="-50" cy="-24" r="28" fill="#f3e3cf"/>
      <path d="M-72 -40 l6 -26 l14 18z M-36 -44 l4 -26 l-18 12z" fill="#f3e3cf"/>
      <circle cx="-58" cy="-26" r="4" fill="${C.ink}"/><circle cx="-42" cy="-26" r="4" fill="${C.ink}"/>
      <path d="M58 -4 q30 -10 22 -40" stroke="#f3e3cf" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M-10 -20 q20 -6 40 0" stroke="#d9c3a8" stroke-width="4" fill="none"/>
    </g>`;

  const coatrack = (x) => `
    <g>
      <rect x="${x - 6}" y="250" width="12" height="455" fill="${C.woodDark}"/>
      <ellipse cx="${x}" cy="708" rx="60" ry="10" fill="${C.woodDark}"/>
      <path d="M${x} 270 l-40 -20 M${x} 270 l40 -20" stroke="${C.woodDark}" stroke-width="10" stroke-linecap="round"/>
      <path d="M${x - 40} 254 c-60 20 -70 200 -60 300 h110 c10 -100 0 -260 -50 -300z" fill="${C.teal}"/>
      <path d="M${x - 40} 254 l10 300" stroke="#000" stroke-opacity=".12" stroke-width="4"/>
      <rect x="${x - 82}" y="420" width="50" height="40" rx="8" fill="#000" opacity=".1"/>
      <circle cx="${x - 58}" cy="${452}" r="12" fill="${C.ink}"/>
      <circle cx="${x - 58}" cy="${452}" r="5" fill="${C.teal}"/>
    </g>`;

  const pendant = (x, y) => `
    <g transform="translate(${x} ${y})">
      <rect x="-50" y="-60" width="100" height="16" rx="8" fill="${C.woodDark}"/>
      <path d="M-20 -46 q20 60 40 0" stroke="${C.grey}" stroke-width="3" fill="none"/>
      <circle cx="0" cy="12" r="22" fill="#fff" stroke="${C.ink}" stroke-opacity=".15" stroke-width="3"/>
      <circle cx="0" cy="12" r="12" fill="${C.red}"/>
    </g>`;

  const door = (x) => `
    <g>
      <rect x="${x - 150}" y="150" width="300" height="560" rx="6" fill="#fff"/>
      <rect x="${x - 132}" y="168" width="264" height="540" fill="${C.tealDark}"/>
      <rect x="${x - 104}" y="200" width="208" height="160" rx="6" fill="#0b6c66"/>
      <rect x="${x - 104}" y="400" width="208" height="260" rx="6" fill="#0b6c66"/>
      <rect x="${x - 70}" y="220" width="140" height="80" rx="40" fill="#bfe8f5" opacity=".7"/>
      <rect x="${x + 76}" y="430" width="34" height="80" rx="10" fill="${C.ink}"/>
      <rect x="${x + 82}" y="440" width="22" height="26" rx="4" fill="${C.tealSoft}"/>
      <circle cx="${x + 93}" cy="${490}" r="6" fill="${C.yellow}"/>
      <rect x="${x - 160}" y="700" width="320" height="16" fill="${C.ink}" opacity=".25"/>
    </g>`;

  const nightlight = (x, y) => `
    <g transform="translate(${x} ${y})">
      <ellipse cx="0" cy="40" rx="190" ry="60" fill="url(#nightglow)"/>
      <rect x="-30" y="-14" width="60" height="28" rx="10" fill="#fff"/>
      <rect x="-20" y="-4" width="40" height="10" rx="5" fill="${C.yellow}"/>
    </g>`;

  // ---------- scenes ----------
  const scenes = {
    morning: (sc) => `
      ${room('#f6e7d6', C.woodLight, { pattern: 'stripes', board: '#fffaf2' })}
      ${win(980, 150, 360, 300, sc.sky, sunrise + clouds)}
      ${curtains(980, 150, 360, 300, C.tealMid)}
      ${frame(260, 170, 170, 210, artHills)}
      ${frame(460, 220, 120, 150, artPortrait, '#fff')}
      <!-- bed -->
      <rect x="640" y="430" width="30" height="290" rx="8" fill="${C.woodDark}"/>
      <rect x="600" y="390" width="70" height="80" rx="20" fill="${C.woodDark}"/>
      <rect x="660" y="540" width="640" height="120" rx="24" fill="#fff"/>
      <path d="M760 520 h540 v140 h-560z" fill="${C.teal}" rx="20"/>
      <path d="M760 520 q270 -30 540 0 v40 q-270 -20 -540 0z" fill="#2fbfb4"/>
      <rect x="680" y="490" width="140" height="60" rx="24" fill="#fff" stroke="#e6dccc" stroke-width="4"/>
      <rect x="660" y="650" width="640" height="24" rx="8" fill="${C.woodDark}"/>
      <rect x="1290" y="560" width="22" height="160" rx="6" fill="${C.woodDark}"/>
      <!-- nightstand -->
      <rect x="1350" y="560" width="150" height="150" rx="10" fill="${C.wood}"/>
      <rect x="1362" y="600" width="126" height="44" rx="6" fill="${C.woodDark}" opacity=".35"/>
      <circle cx="1425" cy="622" r="6" fill="${C.yellow}"/>
      <ellipse cx="1425" cy="520" rx="160" ry="140" fill="url(#lampglow)"/>
      <path d="M1375 480 h100 l-22 -66 h-56z" fill="${C.redSoft}"/>
      <rect x="1421" y="480" width="8" height="74" fill="${C.ink}" opacity=".75"/>
      <ellipse cx="1425" cy="558" rx="34" ry="7" fill="${C.ink}" opacity=".6"/>
      ${rug(560, 800, 300, 60, C.yellow)}
      <!-- chair with stockings -->
      <rect x="360" y="560" width="160" height="22" rx="8" fill="${C.red}"/>
      <rect x="360" y="440" width="22" height="140" rx="8" fill="${C.red}"/>
      <rect x="370" y="580" width="12" height="130" fill="${C.redDeep}"/><rect x="500" y="580" width="12" height="130" fill="${C.redDeep}"/>
      <path d="M400 560 q40 -60 90 -10 l-8 10z" fill="#f1d7c2"/>
      ${helpsoq(528, 650)}
      ${plant(160, 650, 1.1, C.yellow)}`,

    bathroom: (sc) => `
      ${room('#d9f0ee', '#e9e4dc', { pattern: 'tiles', board: '#ffffff' })}
      ${win(180, 170, 220, 260, sc.sky, clouds)}
      <!-- mirror -->
      <rect x="860" y="150" width="300" height="250" rx="120" fill="#fff"/>
      <rect x="876" y="166" width="268" height="218" rx="106" fill="#e8f7fb"/>
      <path d="M920 260 l60 -60 M940 310 l90 -90" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
      <!-- shelf -->
      <rect x="880" y="430" width="260" height="16" rx="6" fill="#fff"/>
      ${eyedrop(1008, 430)}
      <rect x="1060" y="390" width="26" height="40" rx="6" fill="${C.yellow}"/>
      <rect x="920" y="396" width="20" height="34" rx="8" fill="${C.redSoft}"/>
      <!-- sink -->
      <path d="M840 520 h360 q0 90 -180 100 q-180 -10 -180 -100z" fill="#fff"/>
      <rect x="830" y="508" width="380" height="24" rx="12" fill="#fff" stroke="#cfe6e4" stroke-width="4"/>
      <path d="M1010 508 v-40 q0 -14 24 -14" stroke="${C.grey}" stroke-width="10" fill="none" stroke-linecap="round"/>
      <rect x="1000" y="610" width="40" height="100" fill="#fff"/>
      <!-- towels -->
      <rect x="1300" y="300" width="160" height="12" rx="6" fill="${C.grey}"/>
      <rect x="1310" y="306" width="70" height="220" rx="8" fill="${C.red}"/>
      <rect x="1384" y="306" width="66" height="180" rx="8" fill="${C.teal}"/>
      <rect x="1310" y="490" width="70" height="10" fill="#fff" opacity=".5"/>
      ${rug(1020, 800, 200, 46, C.tealMid)}
      ${plant(560, 690, .9, '#fff')}`,

    kitchen: (sc) => `
      ${room('#fff5dc', '#d9cbb8', { pattern: 'dots', board: '#fffaf0' })}
      ${win(400, 140, 280, 230, sc.sky, trees + clouds)}
      ${dayclock(830, 270)}
      <!-- upper cabinets -->
      <rect x="1020" y="140" width="420" height="190" rx="10" fill="${C.teal}"/>
      <path d="M1230 150 v170" stroke="#fff" stroke-opacity=".5" stroke-width="4"/>
      <circle cx="1214" cy="290" r="6" fill="#fff"/><circle cx="1246" cy="290" r="6" fill="#fff"/>
      <!-- counter -->
      <rect x="560" y="520" width="900" height="190" rx="8" fill="${C.teal}"/>
      <rect x="540" y="500" width="940" height="26" rx="8" fill="#f4efe6"/>
      ${[700, 900, 1100, 1300].map((x) => `<rect x="${x - 70}" y="550" width="150" height="140" rx="8" fill="#000" opacity=".07"/><rect x="${x - 10}" y="570" width="30" height="8" rx="4" fill="#fff"/>`).join('')}
      ${medido(928, 500)}
      <!-- kettle, bowl -->
      <path d="M1140 500 q0 -70 50 -70 q50 0 50 70z" fill="${C.red}"/><rect x="1176" y="418" width="28" height="12" rx="6" fill="${C.ink}"/>
      <path d="M700 480 q50 30 100 0z" fill="#fff"/><path d="M690 480 h120" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
      <circle cx="730" cy="470" r="10" fill="${C.yellow}"/><circle cx="760" cy="466" r="10" fill="${C.red}"/>
      <!-- table -->
      <rect x="120" y="560" width="300" height="22" rx="10" fill="${C.wood}"/>
      <rect x="150" y="580" width="16" height="130" fill="${C.woodDark}"/><rect x="374" y="580" width="16" height="130" fill="${C.woodDark}"/>
      <circle cx="210" cy="550" r="16" fill="#fff"/><rect x="280" y="520" width="26" height="40" rx="6" fill="${C.yellowSoft}" stroke="${C.yellow}" stroke-width="3"/>
      ${rug(300, 810, 220, 50, C.redSoft, C.red)}`,

    living: (sc) => `
      ${room('#e7efe3', C.woodLight, { pattern: 'stripes', board: '#fffaf2' })}
      ${win(560, 140, 380, 280, sc.sky, trees + clouds)}
      ${curtains(560, 140, 380, 280, C.yellow)}
      ${frame(1220, 160, 150, 180, artFamily)}
      ${frame(1390, 200, 110, 130, artHills, '#fff')}
      ${lamp(150, 380, false, C.teal)}
      <!-- side table with Tessa -->
      <rect x="420" y="560" width="160" height="16" rx="6" fill="${C.wood}"/>
      <rect x="490" y="576" width="20" height="130" fill="${C.woodDark}"/>
      <ellipse cx="500" cy="708" rx="50" ry="8" fill="${C.woodDark}"/>
      ${tessa(496, 560)}
      <!-- sofa -->
      <rect x="640" y="520" width="440" height="120" rx="36" fill="${C.red}"/>
      <rect x="620" y="580" width="480" height="110" rx="30" fill="${C.redDeep}"/>
      <rect x="600" y="560" width="70" height="140" rx="30" fill="${C.red}"/>
      <rect x="1050" y="560" width="70" height="140" rx="30" fill="${C.red}"/>
      <rect x="690" y="560" width="160" height="40" rx="18" fill="${C.red}"/>
      <rect x="870" y="560" width="160" height="40" rx="18" fill="${C.red}"/>
      <rect x="700" y="490" width="90" height="80" rx="20" fill="${C.yellow}" transform="rotate(-8 745 530)"/>
      ${robotpet(832, 594)}
      <!-- dresser with video screen -->
      <rect x="1120" y="520" width="300" height="190" rx="10" fill="${C.wood}"/>
      <rect x="1136" y="540" width="268" height="72" rx="6" fill="${C.woodDark}" opacity=".3"/>
      <rect x="1136" y="624" width="268" height="72" rx="6" fill="${C.woodDark}" opacity=".3"/>
      ${videoscreen(1184, 450)}
      ${plant(1360, 520, .55, C.red)}
      ${rug(860, 805, 360, 64, C.teal)}`,

    door: (sc) => `
      ${room('#f9eee8', '#cdbfae', { pattern: 'dots', board: '#fffaf2' })}
      ${coatrack(410)}
      ${pendant(752, 410)}
      <!-- bench -->
      <rect x="560" y="590" width="300" height="24" rx="10" fill="${C.wood}"/>
      <rect x="580" y="612" width="16" height="96" fill="${C.woodDark}"/><rect x="824" y="612" width="16" height="96" fill="${C.woodDark}"/>
      <path d="M620 590 q10 -40 60 -40 q30 0 40 40z" fill="${C.ink}" opacity=".8"/>
      <rect x="740" y="540" width="80" height="50" rx="10" fill="${C.yellow}"/>
      ${frame(560, 210, 140, 110, artHills)}
      ${door(1170)}
      <!-- sidelight window -->
      ${win(1370, 200, 120, 340, sc.sky, trees)}
      <!-- doormat -->
      <rect x="1060" y="760" width="230" height="60" rx="10" fill="${C.red}"/>
      <rect x="1074" y="772" width="202" height="36" rx="6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-dasharray="10 8"/>
      ${plant(120, 680, 1, C.teal)}`,

    night: (sc) => `
      ${room('#2a3756', '#3c3a44', { pattern: 'stripes', board: '#4a5878' })}
      ${win(260, 160, 300, 280, sc.sky, moon)}
      ${curtains(260, 160, 300, 280, '#2f6f73')}
      ${frame(1180, 200, 150, 180, artHills).replace(/fill="#fff"/g, 'fill="#c8cbd6"')}
      <!-- bed -->
      <rect x="640" y="430" width="30" height="290" rx="8" fill="#6b4b36"/>
      <rect x="600" y="390" width="70" height="80" rx="20" fill="#6b4b36"/>
      <rect x="660" y="540" width="640" height="120" rx="24" fill="#c9cfdb"/>
      <path d="M760 520 h540 v140 h-560z" fill="#1f6f6b"/>
      <path d="M840 520 q120 -90 260 -20 q40 20 0 20z" fill="#1f6f6b"/>
      <rect x="680" y="490" width="140" height="60" rx="24" fill="#d9dde6"/>
      <rect x="660" y="650" width="640" height="24" rx="8" fill="#6b4b36"/>
      <!-- slippers -->
      <ellipse cx="900" cy="760" rx="40" ry="14" fill="${C.red}"/><ellipse cx="960" cy="770" rx="40" ry="14" fill="${C.red}"/>
      ${nightlight(1008, 756)}
      <!-- hallway door ajar -->
      <rect x="1400" y="200" width="180" height="510" fill="#1b2440"/>
      <path d="M1400 200 l70 30 v470 l-70 10z" fill="#3a4a6e"/>
      <g fill="#fff" opacity=".9"><text x="1370" y="150" font-family="Barlow" font-size="40" font-weight="700" opacity=".25">z</text><text x="1340" y="110" font-family="Barlow" font-size="28" font-weight="700" opacity=".2">z</text></g>`,
  };

  window.renderScene = function (scene) {
    return `<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${defs()}${scenes[scene.id](scene)}</svg>`;
  };

  // Foreground layer (moves faster = parallax depth, like the Cartier walk)
  window.renderForeground = function (scene) {
    const dark = scene.id === 'night';
    const leaf = dark ? '#173a3c' : C.tealDark;
    const leaf2 = dark ? '#1d4a4b' : C.teal;
    return `<svg class="fg-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g opacity="${dark ? 0.9 : 1}">
        <path d="M-40 900 C40 760 120 700 220 640 C180 730 140 820 120 900z" fill="${leaf}"/>
        <path d="M-60 900 C0 820 40 720 20 600 C80 700 90 800 60 900z" fill="${leaf2}"/>
        <path d="M1660 900 C1560 780 1500 740 1420 700 C1460 780 1480 840 1490 900z" fill="${leaf2}"/>
      </g>
    </svg>`;
  };

  // Icons for the drawer demo + list view
  const ICONS = {
    helpsoq: helpsoq(0, 0), eyedrop: eyedrop(0, 30), medido: medido(0, 60), dayclock: dayclock(0, 0),
    tessa: tessa(0, 50), video: videoscreen(0, 0), pet: robotpet(10, 20),
    gps: `<g><path d="M0 -60 a42 42 0 0 1 42 42 c0 34 -42 78 -42 78 s-42 -44 -42 -78 a42 42 0 0 1 42 -42z" fill="${C.teal}"/><circle cx="0" cy="-18" r="16" fill="#fff"/></g>`,
    alarm: pendant(0, 0),
    lock: `<g><rect x="-40" y="-70" width="80" height="140" rx="16" fill="${C.ink}"/><rect x="-26" y="-54" width="52" height="56" rx="8" fill="${C.tealSoft}"/><circle cx="0" cy="34" r="12" fill="${C.yellow}"/></g>`,
    light: `<g><ellipse cx="0" cy="30" rx="90" ry="40" fill="url(#nightglowicon)"/><rect x="-36" y="-16" width="72" height="34" rx="12" fill="#fff" stroke="${C.ink}" stroke-opacity=".15" stroke-width="3"/><rect x="-24" y="-4" width="48" height="12" rx="6" fill="${C.yellow}"/></g>`,
  };
  window.renderIcon = function (key, size = 120) {
    return `<svg viewBox="-120 -100 240 200" width="${size}" height="${size * 0.83}" aria-hidden="true">
      <defs><radialGradient id="nightglowicon"><stop offset="0" stop-color="#fcc300" stop-opacity=".55"/><stop offset="1" stop-color="#fcc300" stop-opacity="0"/></radialGradient></defs>
      ${ICONS[key] || ''}</svg>`;
  };

  // The resident and a family member, walking arm in arm
  window.renderWalkers = function () {
    return `<svg viewBox="0 0 220 300" aria-hidden="true">
      <ellipse cx="110" cy="292" rx="96" ry="8" fill="#000" opacity=".14"/>
      <!-- family member (behind) -->
      <g class="person p2">
        <g class="leg l1"><rect x="128" y="190" width="18" height="96" rx="9" fill="#2f3a4a"/><rect x="122" y="278" width="32" height="12" rx="6" fill="#141414"/></g>
        <g class="leg l2"><rect x="150" y="190" width="18" height="96" rx="9" fill="#3a4658"/><rect x="146" y="278" width="32" height="12" rx="6" fill="#141414"/></g>
        <rect x="118" y="96" width="62" height="110" rx="26" fill="#00afa5"/>
        <circle cx="150" cy="70" r="24" fill="#c98c66"/>
        <path d="M126 66 q4 -34 28 -30 q24 2 22 34 q-6 -18 -24 -18 q-16 0 -26 14z" fill="#2b1d16"/>
        <path d="M122 120 q-20 30 -44 40" stroke="#00afa5" stroke-width="16" stroke-linecap="round" fill="none"/>
      </g>
      <!-- resident (front) -->
      <g class="person p1">
        <g class="leg l1"><rect x="56" y="196" width="18" height="90" rx="9" fill="#8a8f98"/><rect x="50" y="278" width="32" height="12" rx="6" fill="#5a3b2b"/></g>
        <g class="leg l2"><rect x="78" y="196" width="18" height="90" rx="9" fill="#9da2ab"/><rect x="74" y="278" width="32" height="12" rx="6" fill="#5a3b2b"/></g>
        <path d="M44 112 q32 -20 64 0 l8 100 h-80z" fill="#e62832"/>
        <path d="M60 108 h32 v20 q-16 10 -32 0z" fill="#fff" opacity=".9"/>
        <circle cx="76" cy="80" r="24" fill="#efc4a0"/>
        <path d="M52 78 q-2 -36 26 -34 q26 0 24 34 q-4 -14 -22 -18 q-18 4 -28 18z" fill="#e6e6e6"/>
        <circle cx="68" cy="82" r="2.5" fill="#141414"/><circle cx="84" cy="82" r="2.5" fill="#141414"/>
        <path d="M70 92 q6 5 12 0" stroke="#141414" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M104 130 q14 20 0 40" stroke="#e62832" stroke-width="16" stroke-linecap="round" fill="none"/>
      </g>
    </svg>`;
  };
})();
