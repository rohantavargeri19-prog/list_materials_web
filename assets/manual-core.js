// Shared code for manual.html and part.html: phases, categories, pin diagram and the board drawing engine.
(function () {
const M = window.M = {};
M.PHASES = [
  [1, "Door node and hub on the breadboard", "Start now", "When the door opens, the reed switch and the radar tell the door node. It sends that to the hub over ESP-NOW, and the hub lights the ring, shows it on the tab and sends a Telegram alert."],
  [2, "Door lights and alerts that keep working", "After phase 1 runs for a week", "The door frame lights up as a welcome light and flashes red as the alarm. The alert still goes out by 4G SMS when broadband drops, and the UPS keeps the router and hub on through a power cut."],
  [3, "Node PCB and a tidy wall install", "When the breadboard circuit is proven", "The breadboard circuit becomes your own node PCB, so each unit is one board with plug-in leads. The tab goes on the wall, and the power and wiring are latched, labelled and sleeved."],
  [4, "The Drone Guard", "After the hub and door are on PCBs", "When the alarm fires, the drone lifts off the pad above the PC, turns to the door, sends a photo, and lands back on the pad."],
  [5, "Room lights, long range and later upgrades", "Whenever you want them", "The smart lights join the hub's scenes. A LoRa pair reaches a far node or a pocket pager, and a Raspberry Pi can run Home Assistant so the PC can sleep."]
];
M.CATS = [["brain","Brains","microcontroller boards"],["sense","Sensors","what the system notices"],["radio","Radios and links","how units talk"],["power","Power","supplies, converters, batteries, protection"],["light","Lights and screens","what people see"],["logic","Small parts","logic, transistors, passives"],["wire","Wiring and connectors","how it all plugs together"],["mech","Frames and mechanics","the drone's body and the wall install"],["smart","Smart home devices","finished products the hub controls"],["tools","Tools","bench and crimping"]];
M.TYPES = {p:["Power","var(--amber)","Power"],g:["Ground","var(--gnd)","Ground"],io:["GPIO / signal","var(--mint)","GPIO"],c:["Bus (UART, I2C, SPI)","var(--sky)","Bus"],a:["Analog-capable GPIO","var(--lilac)","Analog"],x:["Control / strapping","var(--red)","Control"],n:["Reserved / other","rgba(238,244,255,.45)","Other"]};
// parts.js row index -> manual entry. Rows are only ever appended, so indexes are stable.
M.ROWMAP = ["s3mini","mount","crowpanel","s3devkit","c3","c3","adapter12","lm2596","mp1584","ring","tapo","wipro","wiz","qwiic","nodepcb","bench","max3485","rpi4","ld2410c","mc38","ups","caps","protect","wire2c","strip","adapter5","ahct125","channel","a7670c","flowdeck","xiao","s3mini","mpu6050","motors","props","ao3400","lipo","q100","pad","litewing","tft","cell18650","breadboard","jumpers","lvl","bc558","c3","lvl","lvl","ld2410c","vl53l1x","us100","ld2450","jstxh","ujumper","wago","kf301","silicone","sleeve","crimper","e22","antenna","heltec"];

M.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const esc = M.esc;
M.imgSrc = k => !k ? "" : /^https?:/.test(k) ? k : "assets/img/" + k + (/\.\w+$/.test(k) ? "" : ".jpg");
M.ph = (k, alt) => k ? `<span class="ph"><img src="${esc(M.imgSrc(k))}" alt="${esc(alt)}" loading="lazy" onerror="this.parentNode.className='ph none';this.parentNode.textContent='no photo'"></span>` : `<span class="ph none">no photo</span>`;

// Which parts.js rows use each entry; unknown rows get a basic entry
M.build = function () {
  const P = window.PARTS || [], K = window.K || {}, USES = {};
  P.forEach((r, i) => {
    let id = M.ROWMAP[i];
    if (!id || !K[id]) { id = "row" + i; K[id] = K[id] || { n: r.n, cat: "logic", img: r.img, sum: r.p, specs: [], parts: [], d: { k: "none" }, pins: [], qa: [], src: [] }; }
    (USES[id] = USES[id] || []).push({ phase: r.phase, r, i });
  });
  M.USES = USES; M.K = K; M.P = P;
  // reading order: by phase, then category, then first appearance
  const order = [];
  M.PHASES.forEach(([k]) => M.CATS.forEach(([c]) => P.forEach((r, i) => { const id = K[M.ROWMAP[i]] ? M.ROWMAP[i] : "row" + i; if (r.phase === k && K[id].cat === c && !order.includes(id)) order.push(id); })));
  M.ORDER = order;
  return USES;
};

// ---------- pin diagram ----------
M.diagram = function (m) {
  const TYPES = M.TYPES, d = m.d || {};
  if (d.k === "none" || !m.pins.length) return `<div class="none">No electrical pins: this part is mechanical or a finished product.</div>`;
  const pitch = d.pitch || 26, cw = 7.9, stub = 18;
  const S = { L: [], R: [], B: [] };
  m.pins.forEach((p, i) => S[p[0]].push([p, i]));
  const lab = arr => Math.max(0, ...arr.map(([p]) => p[1].length)) * cw + 14;
  const lines = String(d.label || m.n).split("\n");
  const lw = lab(S.L), rw = lab(S.R), bh = S.B.length ? lab(S.B) : 0;
  const isDip = d.k === "dip";
  const bw = Math.max(isDip ? 120 : 150, S.B.length * pitch + 40, Math.max(...lines.map(l => l.length)) * 9 + 30);
  const rowsN = Math.max(S.L.length, S.R.length), tabH = d.top ? 26 : 0;
  const bhgt = Math.max(rowsN * pitch + 28, lines.length * 19 + 40) + tabH;
  const ox = (S.L.length ? lw + stub : 20), oy = 14 + (d.top ? 12 : 0);
  const W = ox + bw + (S.R.length ? stub + rw : 20), H = oy + bhgt + (S.B.length ? stub + bh : 16);
  const col = t => (TYPES[t] || TYPES.n)[1];
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="Pin diagram of ${esc(m.n)}">`;
  s += `<rect class="brd" x="${ox}" y="${oy}" width="${bw}" height="${bhgt}" rx="${isDip ? 4 : 8}"/>`;
  if (isDip) s += `<path d="M${ox + bw / 2 - 12} ${oy} a12 12 0 0 0 24 0" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>`;
  if (d.top) { const tw = Math.max(70, d.top.length * 8 + 20); s += `<rect class="tab" x="${ox + bw / 2 - tw / 2}" y="${oy - 12}" width="${tw}" height="24" rx="3"/><text class="tl" x="${ox + bw / 2}" y="${oy + 4}">${esc(d.top)}</text>`; }
  const cy = oy + tabH + (bhgt - tabH) / 2 - (lines.length - 1) * 9.5;
  lines.forEach((l, i) => s += `<text class="bl" x="${ox + bw / 2}" y="${cy + i * 19 + 5}">${esc(l)}</text>`);
  const y0 = oy + tabH + 14 + pitch / 2;
  S.L.forEach(([p, i], j) => { const y = y0 + j * pitch, c = col(p[2]);
    s += `<g class="pin" data-i="${i}"><rect class="hit" x="0" y="${y - pitch / 2}" width="${ox + 10}" height="${pitch}"/><line class="lead" x1="${ox - stub}" y1="${y}" x2="${ox}" y2="${y}" stroke="${c}"/><rect class="pad" x="${ox - stub - 5}" y="${y - 5}" width="10" height="10" fill="${c}"/><text class="pn" x="${ox - stub - 10}" y="${y + 4}" text-anchor="end" fill="${c}">${esc(p[1])}</text>${isDip ? `<text class="pnum" x="${ox + 6}" y="${y + 3}">${j + 1}</text>` : ""}</g>`; });
  S.R.forEach(([p, i], j) => { const y = y0 + j * pitch, c = col(p[2]), x = ox + bw;
    s += `<g class="pin" data-i="${i}"><rect class="hit" x="${x - 10}" y="${y - pitch / 2}" width="${W - x + 10}" height="${pitch}"/><line class="lead" x1="${x}" y1="${y}" x2="${x + stub}" y2="${y}" stroke="${c}"/><rect class="pad" x="${x + stub - 5}" y="${y - 5}" width="10" height="10" fill="${c}"/><text class="pn" x="${x + stub + 10}" y="${y + 4}" fill="${c}">${esc(p[1])}</text>${isDip ? `<text class="pnum" x="${x - 6}" y="${y + 3}" text-anchor="end">${S.L.length + S.R.length - j}</text>` : ""}</g>`; });
  const bx0 = ox + bw / 2 - (S.B.length - 1) * pitch / 2, by = oy + bhgt;
  S.B.forEach(([p, i], j) => { const x = bx0 + j * pitch, c = col(p[2]);
    s += `<g class="pin" data-i="${i}"><rect class="hit" x="${x - pitch / 2}" y="${by - 10}" width="${pitch}" height="${H - by + 10}"/><line class="lead" x1="${x}" y1="${by}" x2="${x}" y2="${by + stub}" stroke="${c}"/><rect class="pad" x="${x - 5}" y="${y5(by, stub)}" width="10" height="10" fill="${c}"/><text class="pn" transform="translate(${x + 4} ${by + stub + 10}) rotate(90)" fill="${c}">${esc(p[1])}</text><text class="pnum" x="${x}" y="${by - 6}" text-anchor="middle">${j + 1}</text></g>`; });
  return s + "</svg>";
};
const y5 = (by, stub) => by + stub - 5;

// ---------- board drawing engine ----------
// art: { b: [[x, y, w, h, colour, {holes}]...], it: [[type, x, y, w, h, ref, opts]...] }
// ref: number = index into the entry's parts list, "P" = header pins, null = decoration; opts.n/opts.d name a part not in the list.
const PCB = { green: ["#1f6b3c", "#164f2c"], blue: ["#1d4f9a", "#163c76"], black: ["#1d2127", "#121519"], purple: ["#4a2f7a", "#37225c"], red: ["#9d2b2b", "#7a1f1f"], white: ["#e6e9ec", "#c3c8cd"], flex: ["#f2f2ee", "#d8d8d2"], none: ["none", "none"] };
M.TYPEINFO = {
  chip: ["Integrated circuit (IC)", "A silicon chip in a plastic package with legs or pads on its edges. The text printed on top is the part number; the dot marks pin 1. This is where the actual logic lives."],
  soic: ["IC in a leaded package", "A chip with gull-wing legs on two sides (SOIC, SOT-223 or TO-263). Big ones like this are usually power parts that need copper area to shed heat."],
  sot: ["Small SMD package (SOT-23 / SOT-89)", "A tiny three to six leg package. Regulators, MOSFETs, small transistors and protection chips all hide in these; the two or three letters printed on top are a marking code you look up in the datasheet."],
  can: ["Shielded module", "A metal can soldered over a group of chips. It blocks radio interference and is part of the radio certification, so never remove it."],
  module: ["Radio module", "A small board with the chip, flash, crystal and a printed antenna under a metal shield, pre-certified so your own board doesn't need radio certification. Keep copper and metal away from the antenna end."],
  xtal: ["Crystal", "A slice of quartz that vibrates at an exact frequency and gives the chip its clock. Wi-Fi and Bluetooth need it to be accurate to a few parts per million."],
  usbc: ["USB-C socket", "Reversible connector carrying 5 V, ground and the USB data pair. On boards without a USB-to-serial chip the data lines go straight to the microcontroller's own USB."],
  btn: ["Tactile push button", "A momentary switch. On ESP32 boards one is BOOT (holds GPIO0 or GPIO9 low so the chip starts in download mode) and one is RESET (pulls EN low to restart)."],
  led: ["Indicator LED", "A small surface-mount LED with a current-limiting resistor beside it. It shows power, charging or a GPIO state."],
  rgb: ["Addressable RGB LED", "A WS2812-style LED with its own tiny controller inside. One data wire sets its colour, and it passes the rest of the data on to the next LED."],
  r: ["SMD resistor", "A tiny resistor; the number printed on it is its value code (103 = 10 kΩ, 4702 = 47 kΩ). Used for pull-ups, current limits and voltage dividers."],
  c: ["SMD ceramic capacitor", "An unmarked tan or grey capacitor. It sits next to chips as decoupling: a local reservoir that supplies fast current spikes and filters noise."],
  ecap: ["Electrolytic capacitor", "A can-shaped capacitor with large capacitance for bulk storage and smoothing. It is polarised: the striped side is negative."],
  ind: ["Power inductor", "A coil that stores energy in a magnetic field; it is the heart of a buck converter. Its value (e.g. 33 µH) is printed or coded on top."],
  toroid: ["Toroidal inductor", "Copper wire wound on a ring core. Larger inductors like this let a buck converter handle more current with less ripple."],
  pot: ["Trimmer potentiometer", "A small adjustable resistor turned with a screwdriver. In a buck converter it sets the output voltage."],
  hdr: ["Pin header", "2.54 mm pitch pins or pads. This is where the board's signals come out: each one is listed in the pin table below."],
  chipant: ["Chip antenna", "A small ceramic antenna. It radiates the 2.4 GHz signal; nearby metal, a hand or a ground plane under it shortens the range."],
  pcbant: ["PCB antenna", "A copper trace shaped into an antenna. The board edge under it must have no copper."],
  term: ["Screw terminal", "A clamp for bare wire. Good for power inputs and anything that carries more current than a jumper pin should."],
  jst: ["Wire-to-board connector", "A latched, polarised plastic housing (JST, Qwiic, HY2.0). It only fits one way round and doesn't shake loose like a Dupont jumper."],
  disp: ["Display", "The glass panel and its controller. The controller chip is usually bonded to the glass itself and talks to the board over SPI, I2C or a parallel bus."],
  win: ["Sensor window", "An optical sensor's opening: a lens or filter glass behind which the emitter and detector sit. Keep it clean and uncovered."],
  lens: ["Camera lens", "The lens on a small image sensor module. It focuses light onto the sensor; turning it changes the focus."],
  diode: ["Diode", "Lets current flow one way only. The band marks the cathode (the side current flows out of)."],
  axd: ["Through-hole diode", "An axial diode with leads at both ends. The painted band marks the cathode."],
  axr: ["Through-hole resistor", "An axial resistor; the coloured bands give its value (orange-orange-brown = 330 Ω)."],
  sma: ["SMA RF connector", "A threaded 50 Ω connector for an external antenna. Tighten it finger-tight."],
  ufl: ["U.FL / IPEX RF connector", "A tiny snap-on antenna socket. It's rated for only a few dozen connections, so plug it carefully and leave it."],
  sim: ["SIM card holder", "Spring contacts for the SIM. Only insert or remove the SIM with the board unpowered."],
  patch: ["Patch antennas", "Gold squares printed on the board that act as antennas at microwave frequencies. The radar sends and receives through them, so nothing metallic should cover this face."],
  sd: ["microSD slot", "A push-push or slide-in socket for a microSD card, wired to the chip over SPI or SDIO."],
  batt: ["Battery cell", "A rechargeable lithium cell. Never short it, never over-discharge it, and charge it only with a lithium charger."],
  holder: ["Battery holder", "Spring contacts that hold a cell. The flat end is negative."],
  body: ["Housing / part", "The physical body of this part."],
  reed: ["Reed switch", "Two springy ferromagnetic contacts sealed in glass. A magnet pulls them together; no power is needed."],
  wire: ["Wire / lead", "The connecting leads. Colour usually tells polarity: red positive, black negative."],
  dip: ["DIP package", "A through-hole IC with two rows of legs at 2.54 mm, so it fits a breadboard. The notch marks the pin 1 end."],
  to92: ["TO-92 package", "The classic half-round three-leg package used for small transistors and regulators."],
  die: ["The silicon inside", "Inside the black package is a small piece of silicon (the die), wired to the legs with gold or copper bond wires."],
  bufs: ["Inside the chip", "The logic blocks inside the package, as drawn in the datasheet."],
  ptc: ["Polyfuse (PTC)", "A resettable fuse: it heats up and goes high-resistance on overcurrent, then recovers once the fault is removed and it cools."],
  disc: ["Ceramic disc capacitor", "A through-hole ceramic capacitor. 104 printed on it means 100 nF."],
  foot: ["Empty footprint", "Pads for a part that wasn't fitted at the factory; you can solder one on later."],
  film: ["Protective film", "A peel-off cover that protects the optics in transit. Remove it before use."],
  xdcr: ["Ultrasonic transducer", "A piezo element behind a mesh. One sends a 40 kHz ping, the other listens for the echo."],
  whip: ["Whip antenna", "The radiating element of the antenna; it works best vertical and high up."],
  plug: ["DC barrel plug", "5.5 × 2.1 mm plug. The inside contact is the centre pin (positive on these adapters)."],
  jack: ["DC barrel jack", "The socket the barrel plug goes into: centre pin positive, sleeve negative."],
  flex: ["Flexible PCB", "A thin bendable circuit board carrying the power and data copper."],
  lever: ["Lever", "Lift to open the clamp, insert the stripped wire, press down to lock."],
  ribbon: ["Ribbon cable", "Colour-coded conductors, one per signal."],
  crimp: ["Crimp terminal", "A metal contact that is squeezed onto the stripped wire, then clicked into the housing."],
  motor: ["Coreless DC motor", "A brushed motor with a light, iron-free rotor that speeds up and slows down very quickly, which a drone needs for control."],
  prop: ["Propeller", "Each blade is a small wing. CW and CCW props are mirror images, so the drone's four torques cancel out."],
  shape: ["Part", "The physical part."],
  bl: ["Backlight", "White LEDs at the edge of the panel light it from behind; a TFT is invisible without it."],
  holes: ["Contact strips", "Rows of spring contacts under the holes. Every hole in a strip is connected."],
  bb: ["Breadboard", "A grid of spring contacts for building circuits without solder."]
};

function rr(x, y, w, h, r, f, s, sw, ex = "") { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${sw || 1}"` : ""} ${ex}/>`; }
function tx(x, y, t, size, fill, anchor = "middle", w = 700) { return t ? `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${w}" font-family="Courier Prime, monospace">${esc(t)}</text>` : ""; }
const MET = "url(#gMet)";

function draw(t, x, y, w, h, o, ctx) {
  const cx = x + w / 2, cy = y + h / 2, mn = Math.min(w, h); let s = "";
  switch (t) {
    case "chip": case "soic": case "sot": case "dip": {
      const legs = (side, n, len) => { let r = ""; for (let i = 0; i < n; i++) {
        const a = (i + 1) / (n + 1);
        if (side === "t") r += rr(x + w * a - 1.4, y - len, 2.8, len, 0.4, "#c9ccd2");
        if (side === "b") r += rr(x + w * a - 1.4, y + h, 2.8, len, 0.4, "#c9ccd2");
        if (side === "l") r += rr(x - len, y + h * a - 1.4, len, 2.8, 0.4, "#c9ccd2");
        if (side === "r") r += rr(x + w, y + h * a - 1.4, len, 2.8, 0.4, "#c9ccd2"); } return r; };
      if (t === "chip") { const n = Math.max(3, Math.floor(mn / 7)); s += ["t", "b", "l", "r"].map(sd => legs(sd, n, 3)).join(""); }
      if (t === "soic") { const n = o.legs || Math.max(2, Math.floor(w / 9)); s += legs("t", n, 4) + legs("b", n, 4); }
      if (t === "sot") { s += legs("b", o.legs || 2, 3) + legs("t", o.top || 1, 3); }
      if (t === "dip") { const n = o.legs || 7; s += legs("l", n, 9) + legs("r", n, 9); }
      s += rr(x, y, w, h, t === "dip" ? 3 : 1.5, "url(#gChip)", "#000", 0.8);
      if (t === "dip") s += `<path d="M${cx - 7} ${y} a7 7 0 0 0 14 0" fill="#0b0b0c"/>`;
      if (t === "chip") s += `<circle cx="${x + 5}" cy="${y + 5}" r="1.8" fill="#555"/>`;
      s += tx(cx, cy + Math.min(10, w / 7) / 3, o.t, Math.min(10, Math.max(6, w / 7)), "#d6d8dc");
      break; }
    case "can": s += rr(x, y, w, h, 3, MET, "#7d838b", 1.2) + rr(x + 4, y + 4, w - 8, h - 8, 2, "none", "rgba(0,0,0,.18)", 1) + tx(cx, cy + 4, o.t, Math.min(11, w / 9), "#2b2f35"); break;
    case "module": { const ah = h * 0.24;
      s += rr(x, y, w, h, 3, ctx.pcb[1], "#0a0a0a", 1);
      let p = `M${x + 8} ${y + ah - 6}`; for (let i = 0; i < 6; i++) p += ` v-${ah - 14} h${(w - 16) / 12} v${ah - 14} h${(w - 16) / 12}`;
      s += `<path d="${p}" fill="none" stroke="#d4af37" stroke-width="2"/>`;
      s += rr(x + 5, y + ah, w - 10, h - ah - 6, 2, MET, "#7d838b", 1.2) + tx(cx, y + ah + (h - ah) / 2 + 4, o.t, Math.min(10, w / 11), "#2b2f35"); break; }
    case "xtal": s += rr(x, y, w, h, h / 2.5, MET, "#7d838b") + rr(x + 3, y + 3, w - 6, h * 0.25, h / 6, "rgba(255,255,255,.5)"); break;
    case "usbc": s += rr(x, y, w, h, Math.min(w, h) / 3, MET, "#6c727a", 1.2) + rr(x + w * 0.16, y + h * 0.3, w * 0.68, h * 0.4, h * 0.2, "#16181b"); if (o.t) s += tx(cx, y + h + 11, o.t, 9, ctx.silk); break;
    case "btn": s += rr(x, y, w, h, 2, MET, "#6c727a") + `<circle cx="${cx}" cy="${cy}" r="${mn * 0.3}" fill="#202226" stroke="#000"/>` + (o.t ? tx(cx, y + h + 10, o.t, 8, ctx.silk) : ""); break;
    case "led": s += rr(x, y, w, h, 1, "#f2efe4", "#9b9a90", 0.6) + rr(x + w * 0.25, y + h * 0.2, w * 0.5, h * 0.6, 1, o.c || "#ff5050", null, 0, `opacity=".85"`); break;
    case "rgb": s += rr(x, y, w, h, 1.5, "#f6f6f2", "#a9a99f", 0.8) + `<circle cx="${cx}" cy="${cy}" r="${mn * 0.36}" fill="#e3e3dc" stroke="#bdbdb4"/>` + rr(cx - mn * 0.12, cy - mn * 0.12, mn * 0.24, mn * 0.24, 0.5, "#9aa"); break;
    case "r": s += rr(x, y, w, h, 0.6, "#151515") + rr(x, y, w * 0.2, h, 0.6, "#cfd2d6") + rr(x + w * 0.8, y, w * 0.2, h, 0.6, "#cfd2d6") + (o.t ? tx(cx, cy + 2.2, o.t, Math.min(6, h * 0.8), "#ddd") : ""); break;
    case "c": s += rr(x, y, w, h, 0.6, "#c9a66b") + rr(x, y, w * 0.2, h, 0.6, "#cfd2d6") + rr(x + w * 0.8, y, w * 0.2, h, 0.6, "#cfd2d6"); break;
    case "ecap": s += `<circle cx="${cx}" cy="${cy}" r="${mn / 2}" fill="${o.c || "#20242c"}" stroke="#0b0d10"/><path d="M${cx} ${cy - mn / 2} A${mn / 2} ${mn / 2} 0 0 0 ${cx} ${cy + mn / 2}" fill="#c9cdd3" opacity=".75"/><circle cx="${cx}" cy="${cy}" r="${mn * 0.36}" fill="url(#gMet)" opacity=".9"/><path d="M${cx - mn * 0.22} ${cy} h${mn * 0.44} M${cx} ${cy - mn * 0.22} v${mn * 0.44}" stroke="#555" stroke-width="1.2"/>`; break;
    case "ind": s += rr(x, y, w, h, 3, "#3b3d42", "#1d1e21") + `<circle cx="${cx}" cy="${cy}" r="${mn * 0.36}" fill="#4d5056" stroke="#2a2b2f"/>` + tx(cx, cy + 3, o.t, Math.min(9, w / 5), "#cfd2d6"); break;
    case "toroid": { const r = mn / 2; s += `<circle cx="${cx}" cy="${cy}" r="${r * 0.78}" fill="none" stroke="#2c2c2c" stroke-width="${r * 0.42}"/>`; for (let a = 0; a < 360; a += 15) { const rad = a * Math.PI / 180; s += `<line x1="${cx + Math.cos(rad) * r * 0.55}" y1="${cy + Math.sin(rad) * r * 0.55}" x2="${cx + Math.cos(rad) * r}" y2="${cy + Math.sin(rad) * r}" stroke="#c07a3c" stroke-width="2.2"/>`; } break; }
    case "pot": s += rr(x, y, w, h, 2, "#2c5fd0", "#173a88") + `<circle cx="${cx}" cy="${cy}" r="${mn * 0.32}" fill="#e7c76a" stroke="#9c7f2c"/><line x1="${cx - mn * 0.22}" y1="${cy}" x2="${cx + mn * 0.22}" y2="${cy}" stroke="#6b5317" stroke-width="2"/>`; break;
    case "hdr": { const n = o.n || 4, rows = o.r || 1, v = o.v || h > w, step = (v ? h : w) / n, ps = Math.min(step, (v ? w : h) / rows) * 0.78;
      for (let i = 0; i < n; i++) for (let k = 0; k < rows; k++) {
        const px = v ? x + (w / rows) * (k + 0.5) : x + step * (i + 0.5), py = v ? y + step * (i + 0.5) : y + (h / rows) * (k + 0.5);
        s += rr(px - ps / 2, py - ps / 2, ps, ps, i === 0 && k === 0 ? 0.5 : ps / 2, "#d4af37", "#8c6d14", 0.6) + `<circle cx="${px}" cy="${py}" r="${ps * 0.22}" fill="#111"/>`; }
      break; }
    case "chipant": s += rr(x, y, w, h, 1.5, "#ece0c2", "#b6a679") + rr(x, y, w * 0.12, h, 1, "#c9ccd2") + rr(x + w * 0.88, y, w * 0.12, h, 1, "#c9ccd2"); break;
    case "term": { const n = o.k || 2, v = h > w, c = o.c || "#2b6fd8", st = (v ? h : w) / n;
      s += rr(x, y, w, h, 3, c, "#0f2e66", 1);
      for (let i = 0; i < n; i++) { const px = v ? cx : x + st * (i + 0.5), py = v ? y + st * (i + 0.5) : cy; const r = Math.min(st, v ? w : h) * 0.3;
        s += `<circle cx="${px}" cy="${py}" r="${r}" fill="url(#gMet)" stroke="#555"/><line x1="${px - r * 0.7}" y1="${py}" x2="${px + r * 0.7}" y2="${py}" stroke="#444" stroke-width="1.6"/>`; }
      break; }
    case "jst": { const n = o.k || 4, c = o.c || "#f1ece0"; s += rr(x, y, w, h, 2, c, "#a59f8f");
      for (let i = 0; i < n; i++) s += rr(x + (w / n) * (i + 0.25), y + h * 0.3, (w / n) * 0.5, h * 0.45, 0.5, "#3a3a3a");
      s += tx(cx, y - 3, o.t, 8, ctx.silk); break; }
    case "disp": s += rr(x, y, w, h, 3, "#0d0f12", "#000") + rr(x + w * 0.04, y + h * 0.06, w * 0.92, h * 0.84, 2, "url(#gGlass)") + `<path d="M${x + w * 0.06} ${y + h * 0.1} L${x + w * 0.4} ${y + h * 0.1} L${x + w * 0.15} ${y + h * 0.85} L${x + w * 0.06} ${y + h * 0.85}Z" fill="rgba(255,255,255,.06)"/>` +
      (o.seg ? tx(cx, cy + h * 0.2, o.t, h * 0.55, "#ff5a4a") : tx(cx, cy + 4, o.t, Math.min(12, w / 12), "rgba(180,220,255,.55)", "middle", 400)); break;
    case "win": s += rr(x, y, w, h, 2, "#141518", "#000") + `<circle cx="${x + w * (o.one ? 0.5 : 0.32)}" cy="${cy}" r="${mn * 0.28}" fill="#1c2a44" stroke="#3b4c70"/>` + (o.one ? "" : `<circle cx="${x + w * 0.7}" cy="${cy}" r="${mn * 0.2}" fill="#2a1c2c" stroke="#5a3b60"/>`) + tx(cx, y + h + 10, o.t, 8, ctx.silk); break;
    case "lens": s += rr(x, y, w, h, 3, "#1a1a1c", "#000") + `<circle cx="${cx}" cy="${cy}" r="${mn * 0.4}" fill="#2a2c31" stroke="#55585f" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${mn * 0.24}" fill="url(#gLens)"/><circle cx="${cx - mn * 0.08}" cy="${cy - mn * 0.08}" r="${mn * 0.05}" fill="rgba(255,255,255,.6)"/>` + tx(cx, y + h + 11, o.t, 9, ctx.silk); break;
    case "diode": s += rr(x, y, w, h, 1, "#1b1b1d") + rr(x + w * 0.1, y, w * 0.14, h, 0, "#b9bcc2") + tx(x + w * 0.6, cy + 3, o.t, Math.min(8, h * 0.6), "#ccc"); break;
    case "axd": case "axr": { const body = t === "axd" ? "#1b1b1d" : "#d9c39a";
      s += `<line x1="${x}" y1="${cy}" x2="${x + w}" y2="${cy}" stroke="#b9bcc2" stroke-width="2"/>` + rr(x + w * 0.3, y, w * 0.4, h, h / 3, body, "#444", 0.6);
      if (t === "axd") s += rr(x + w * 0.62, y, w * 0.05, h, 0, "#c9ccd2");
      else (o.bands || ["#f08a24", "#f08a24", "#7a4b1e", "#d4af37"]).forEach((b, i) => s += rr(x + w * (0.35 + i * 0.075), y, w * 0.035, h, 0, b));
      break; }
    case "sma": { let p = ""; for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i; p += (i ? "L" : "M") + (cx + Math.cos(a) * mn / 2) + " " + (cy + Math.sin(a) * mn / 2); }
      s += `<path d="${p}Z" fill="#e2c35b" stroke="#8c6d14"/><circle cx="${cx}" cy="${cy}" r="${mn * 0.28}" fill="#c9a640" stroke="#8c6d14"/><circle cx="${cx}" cy="${cy}" r="${mn * 0.08}" fill="#fff4c2"/>`; break; }
    case "ufl": s += `<circle cx="${cx}" cy="${cy}" r="${mn / 2}" fill="url(#gMet)" stroke="#666"/><circle cx="${cx}" cy="${cy}" r="${mn * 0.22}" fill="#d4af37"/>` + rr(x - 2, cy - 2, mn * 0.25, 4, 1, "#aaa"); break;
    case "sim": s += rr(x, y, w, h, 3, MET, "#6c727a") + Array.from({ length: 4 }, (_, i) => `<line x1="${x + 6}" y1="${y + h * (0.25 + i * 0.16)}" x2="${x + w - 6}" y2="${y + h * (0.25 + i * 0.16)}" stroke="rgba(0,0,0,.25)"/>`).join("") + tx(cx, cy + 3, "SIM", 9, "#333"); break;
    case "patch": { const n = o.k || 4, cols = o.cols || n, rows = Math.ceil(n / cols), pw = w / cols, phh = h / rows;
      for (let i = 0; i < n; i++) { const c = i % cols, r2 = Math.floor(i / cols); s += rr(x + pw * c + pw * 0.15, y + phh * r2 + phh * 0.15, pw * 0.7, phh * 0.7, 1, "#d8b244", "#8c6d14") + `<line x1="${x + pw * (c + 0.5)}" y1="${y + phh * (r2 + 0.85)}" x2="${x + pw * (c + 0.5)}" y2="${y + phh * (r2 + 1)}" stroke="#d8b244" stroke-width="2"/>`; }
      break; }
    case "sd": s += rr(x, y, w, h, 2, MET, "#6c727a") + rr(x + w * 0.08, y + h * 0.6, w * 0.84, h * 0.22, 1, "#222") + (w > h ? tx(cx, y + h * 0.45, "microSD", Math.min(8, h * 0.35), "#333") : ""); break;
    case "batt": s += rr(x, y, w, h, h / 2.2, o.c || "#2a6fd6", "#0e2c61", 1.2) + rr(x + w - h * 0.25, y + h * 0.25, h * 0.2, h * 0.5, 2, MET) + rr(x + h * 0.3, y + 4, w - h * 0.8, h * 0.18, 3, "rgba(255,255,255,.18)") + tx(cx, cy + 4, o.t, Math.min(13, h * 0.32), "#fff"); break;
    case "holder": s += rr(x, y, w, h, 4, "#1b1b1d", "#000") + rr(x + 4, y + 4, 10, h - 8, 2, MET) + rr(x + w - 14, y + 4, 10, h - 8, 2, MET); break;
    case "body": s += rr(x, y, w, h, o.rx ?? 6, o.c || "#eceff2", o.s || "rgba(0,0,0,.35)", 1.2) + tx(cx, cy + 4, o.t, o.fs || Math.min(13, w / 9), o.tc || (/^#(f|e|d|c)/i.test(o.c || "#e") ? "#2b2f35" : "#eef2f6")); break;
    case "reed": s += rr(x, y, w, h, h / 2, "rgba(200,230,255,.35)", "rgba(220,240,255,.8)") + `<line x1="${x + 4}" y1="${cy - 1.5}" x2="${cx + 6}" y2="${cy - 1.5}" stroke="#b9bcc2" stroke-width="2.4"/><line x1="${cx - 6}" y1="${cy + 1.5}" x2="${x + w - 4}" y2="${cy + 1.5}" stroke="#b9bcc2" stroke-width="2.4"/>`; break;
    case "wire": { const c = o.c || "#d33"; s += `<path d="${o.d || `M${x} ${cy} L${x + w} ${cy}`}" fill="none" stroke="${c}" stroke-width="${o.sw || 4}" stroke-linecap="round"/>`; break; }
    case "die": s += rr(x, y, w, h, 1, "#7d7f9e", "#d4af37", 1.5) + Array.from({ length: 4 }, (_, i) => `<line x1="${x + w * (0.2 + i * 0.2)}" y1="${y + 3}" x2="${x + w * (0.2 + i * 0.2)}" y2="${y + h - 3}" stroke="rgba(255,255,255,.25)"/>`).join("") + tx(cx, y + h + 11, "die", 9, ctx.silk); break;
    case "to92": s += `<path d="M${x} ${y + h * 0.6} L${x} ${y + h * 0.2} A${w / 2} ${h * 0.25} 0 0 1 ${x + w} ${y + h * 0.2} L${x + w} ${y + h * 0.6}Z" fill="#1b1b1d" stroke="#000"/>` + [0.25, 0.5, 0.75].map(a => rr(x + w * a - 1.5, y + h * 0.6, 3, h * 0.4, 0.5, "#b9bcc2")).join("") + tx(cx, y + h * 0.42, o.t, Math.min(10, w / 6), "#ccc"); break;
    case "bufs": for (let i = 0; i < 4; i++) { const yy = y + (h / 4) * i + 6, hh = h / 4 - 12; s += `<path d="M${x + 10} ${yy} L${x + w - 18} ${yy + hh / 2} L${x + 10} ${yy + hh}Z" fill="none" stroke="${ctx.silk}" stroke-width="1.5"/><circle cx="${x + w * 0.42}" cy="${yy - 2}" r="3" fill="none" stroke="${ctx.silk}"/><line x1="${x}" y1="${yy + hh / 2}" x2="${x + 10}" y2="${yy + hh / 2}" stroke="${ctx.silk}"/><line x1="${x + w - 18}" y1="${yy + hh / 2}" x2="${x + w}" y2="${yy + hh / 2}" stroke="${ctx.silk}"/>`; } break;
    case "ptc": s += `<line x1="${cx - w * 0.2}" y1="${y + h * 0.8}" x2="${cx - w * 0.2}" y2="${y + h}" stroke="#b9bcc2" stroke-width="2"/><line x1="${cx + w * 0.2}" y1="${y + h * 0.8}" x2="${cx + w * 0.2}" y2="${y + h}" stroke="#b9bcc2" stroke-width="2"/>` + rr(x, y, w, h * 0.8, 6, "#e4bd2f", "#8a6e10") + tx(cx, y + h * 0.45, o.t, 9, "#3a2c00"); break;
    case "disc": s += `<line x1="${cx - 6}" y1="${y + h * 0.7}" x2="${cx - 6}" y2="${y + h}" stroke="#b9bcc2" stroke-width="2"/><line x1="${cx + 6}" y1="${y + h * 0.7}" x2="${cx + 6}" y2="${y + h}" stroke="#b9bcc2" stroke-width="2"/><ellipse cx="${cx}" cy="${y + h * 0.4}" rx="${w / 2}" ry="${h * 0.38}" fill="#d58a2c" stroke="#8a5313"/>` + tx(cx, y + h * 0.45, "104", 9, "#4a2a05"); break;
    case "foot": s += rr(x, y, w, h, 2, "none", ctx.silk, 1.2, `stroke-dasharray="4 3"`) + tx(cx, cy + 3, o.t, 8, ctx.silk, "middle", 400); break;
    case "film": s += rr(x, y, w, h, 3, "rgba(255,214,60,.55)", "#c9a520") + tx(cx, cy + 3, "peel", 8, "#5a4600"); break;
    case "xdcr": s += `<circle cx="${cx}" cy="${cy}" r="${mn / 2}" fill="url(#gMet)" stroke="#555" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="${mn * 0.38}" fill="url(#gMesh)" stroke="#333"/>` + tx(cx, cy + 4, o.t, 11, "#ddd"); break;
    case "whip": s += rr(x, y, w, h, w / 2, "#18191c", "#000") + rr(x, y + h * 0.82, w, h * 0.06, 1, "#555") + rr(x + w * 0.3, y + 8, w * 0.15, h * 0.7, 2, "rgba(255,255,255,.08)"); break;
    case "plug": s += rr(x, y, w * 0.6, h, 3, "#1b1b1d", "#000") + rr(x + w * 0.6, y + h * 0.22, w * 0.4, h * 0.56, 2, MET, "#666"); break;
    case "jack": s += rr(x, y, w, h, 3, "#1b1b1d", "#000") + `<circle cx="${x + w * 0.35}" cy="${cy}" r="${mn * 0.3}" fill="#000" stroke="#555"/><circle cx="${x + w * 0.35}" cy="${cy}" r="${mn * 0.08}" fill="#c9ccd2"/>`; break;
    case "flex": s += rr(x, y, w, h, 2, "#f4f2ea", "#cfcbb8"); for (let i = 1; i < (o.k || 6); i++) s += `<line x1="${x + (w / (o.k || 6)) * i}" y1="${y + 2}" x2="${x + (w / (o.k || 6)) * i}" y2="${y + h - 2}" stroke="#c98a3a" stroke-dasharray="2 2"/>`; break;
    case "lever": s += rr(x, y, w, h, 4, "#f08a24", "#a05410") + rr(x + w * 0.2, y + 4, w * 0.6, 3, 1, "rgba(255,255,255,.4)"); break;
    case "ribbon": ["#222", "#d33", "#2f6fd8", "#e0c22a"].forEach((c, i) => s += rr(x, y + (h / 4) * i, w, h / 4 - 0.6, 1, c)); break;
    case "crimp": s += `<path d="M${x + w * 0.2} ${y} h${w * 0.6} v${h * 0.45} l${-w * 0.15} ${h * 0.1} v${h * 0.45} h${-w * 0.3} v${-h * 0.45} l${-w * 0.15} ${-h * 0.1}Z" fill="url(#gMet)" stroke="#666"/>`; break;
    case "motor": s += rr(x, y, w, h, w / 3, MET, "#666", 1.2) + rr(x + w * 0.42, y - h * 0.12, w * 0.16, h * 0.14, 1, "#999") + rr(x, y + h * 0.75, w, h * 0.06, 0, "rgba(0,0,0,.25)"); break;
    case "prop": s += `<ellipse cx="${cx}" cy="${cy}" rx="${w / 2}" ry="${h * 0.14}" fill="${o.c || "#e33"}" opacity=".92" transform="rotate(${o.rot || 18} ${cx} ${cy})"/><circle cx="${cx}" cy="${cy}" r="${mn * 0.08}" fill="#222"/>`; break;
    case "shape": s += `<path d="${o.d}" transform="translate(${x} ${y})" fill="${o.c || "#ddd"}" stroke="${o.s || "rgba(0,0,0,.4)"}" stroke-width="${o.sw || 1.2}"/>` + tx(cx, cy + 4, o.t, o.fs || 11, o.tc || "#222"); break;
    case "bl": s += rr(x, y, w, h, 2, "#fffbe8", "#d6d0a8") + Array.from({ length: 4 }, (_, i) => `<circle cx="${cx}" cy="${y + (h / 4) * (i + 0.5)}" r="${Math.min(w, h / 4) * 0.25}" fill="#fff"/>`).join(""); break;
    case "holes": { const cols = o.cols || 10, rows = o.rows || 5, sx = w / cols, sy = h / rows; s += rr(x - 2, y - 2, w + 4, h + 4, 2, o.c || "rgba(0,0,0,.04)");
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) s += rr(x + sx * i + sx * 0.3, y + sy * j + sy * 0.3, sx * 0.4, sy * 0.4, 0.4, "#2c2c2c"); break; }
    case "text": s += tx(x, y, o.t, o.fs || 10, o.c || ctx.silk, o.a || "middle", o.w || 400); break;
    default: s += rr(x, y, w, h, 3, "#888");
  }
  return s;
}

M.comps = function (m) {
  const list = [], key = {};
  (m.art?.it || []).forEach(it => {
    const [t, , , , , ref, o = {}] = it;
    let k = null, c = null;
    if (typeof ref === "number" && m.parts[ref]) { k = "p" + ref; c = { n: m.parts[ref][0], d: m.parts[ref][1], t }; }
    else if (ref === "P") { k = "P"; c = { n: "Header pins", d: m.pins.length ? `${m.pins.length} pins: every one is in the pin table below.` : "Connection points.", t: "hdr", pins: 1 }; }
    else if (o.n) { k = "n:" + o.n; c = { n: o.n, d: o.d || "", t }; }
    if (!k) return;
    if (!(k in key)) { key[k] = list.length; list.push(Object.assign(c, { k, o: typeof ref === "number" ? ref : ref === "P" ? 1e6 : 1e3 + list.length })); }
  });
  // reading order: the parts list order first, named extras next, header pins last
  list.sort((a, b) => a.o - b.o);
  list.forEach((c, i) => key[c.k] = i);
  return { list, key };
};

M.board = function (m, opt = {}) {
  const art = m.art; if (!art) return "";
  const { list, key } = M.comps(m);
  const boards = art.b || [];
  // bounds
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  const grow = (x, y, w, h) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + w); y1 = Math.max(y1, y + h); };
  boards.forEach(b => grow(b[0], b[1], b[2], b[3]));
  art.it.forEach(it => grow(it[1], it[2], it[3], it[4]));
  const pad = 22, VX = x0 - pad, VY = y0 - pad - 14, VW = x1 - x0 + pad * 2, VH = y1 - y0 + pad * 2 + 22;
  const firstCol = boards[0] ? boards[0][4] : "none";
  const ctx = { pcb: PCB[firstCol] || PCB.green, silk: firstCol === "white" || firstCol === "flex" ? "#2b2f35" : "rgba(244,246,248,.85)" };
  const uid = "g" + Math.random().toString(36).slice(2, 7);
  let s = `<svg class="boardsvg${opt.mini ? " mini" : ""}" viewBox="${VX} ${VY} ${VW} ${VH}" role="img" aria-label="Drawing of ${esc(m.n)}"><defs>
<linearGradient id="gMet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef0f2"/><stop offset=".45" stop-color="#b9bec5"/><stop offset="1" stop-color="#8d939b"/></linearGradient>
<linearGradient id="gChip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2b2f"/><stop offset="1" stop-color="#141517"/></linearGradient>
<linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16324a"/><stop offset="1" stop-color="#07131f"/></linearGradient>
<radialGradient id="gLens" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#5a7bd0"/><stop offset=".5" stop-color="#1b2a55"/><stop offset="1" stop-color="#05070f"/></radialGradient>
<pattern id="gMesh" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#3a3d42"/><circle cx="2" cy="2" r="1" fill="#15171a"/></pattern>
<filter id="${uid}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter></defs>`;
  boards.forEach(([x, y, w, h, col, bo = {}]) => {
    const pc = PCB[col] || PCB.green;
    if (col === "none") return;
    if (bo.ring) {
      const cx = x + w / 2, cy = y + h / 2, r = w / 2;
      s += `<circle cx="${cx}" cy="${cy}" r="${r - bo.ring / 2}" fill="none" stroke="${pc[0]}" stroke-width="${bo.ring}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${pc[1]}"/><circle cx="${cx}" cy="${cy}" r="${r - bo.ring}" fill="none" stroke="${pc[1]}"/>`;
      return;
    }
    s += rr(x, y, w, h, bo.rx ?? 8, pc[0], pc[1], 2);
    s += rr(x + 5, y + 5, w - 10, h - 10, Math.max(2, (bo.rx ?? 8) - 3), "none", col === "white" || col === "flex" ? "rgba(0,0,0,.18)" : "rgba(255,255,255,.18)", 1);
    if (bo.holes) [[x + 10, y + 10], [x + w - 10, y + 10], [x + 10, y + h - 10], [x + w - 10, y + h - 10]].forEach(([hx, hy]) => s += `<circle cx="${hx}" cy="${hy}" r="5" fill="#0d2c53" stroke="#d4af37" stroke-width="2.4"/>`);
  });
  // decorative copper traces between neighbouring interactive parts
  if (boards.length && boards[0][4] !== "none" && !boards[0][5]?.ring) {
    const pts = art.it.filter(it => it[5] != null || (it[6] && it[6].n)).map(it => [it[1] + it[3] / 2, it[2] + it[4] / 2]);
    let tr = "";
    for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; tr += `M${a[0]} ${a[1]} L${a[0]} ${(a[1] + b[1]) / 2} L${b[0]} ${(a[1] + b[1]) / 2} L${b[0]} ${b[1]} `; }
    s += `<path d="${tr}" fill="none" stroke="${firstCol === "white" ? "rgba(140,110,40,.35)" : "rgba(255,255,255,.10)"}" stroke-width="2.2" stroke-linejoin="round"/>`;
  }
  // decoration first, then interactive parts (in order) on top
  const deco = [], live = [];
  art.it.forEach(it => { const ref = it[5], o = it[6] || {}; (ref != null || o.n ? live : deco).push(it); });
  deco.forEach(([t, x, y, w, h, , o = {}]) => s += draw(t, x, y, w, h, o, ctx));
  let n = 0;
  live.forEach(([t, x, y, w, h, ref, o = {}]) => {
    const k = typeof ref === "number" ? "p" + ref : ref === "P" ? "P" : "n:" + o.n;
    const ci = key[k];
    s += `<g class="cmp" data-c="${ci}" style="--i:${n++}"${opt.mini ? "" : ` tabindex="0" role="button" aria-label="${esc(list[ci].n)}"`}><ellipse class="cs" cx="${x + w / 2}" cy="${y + h + 4}" rx="${Math.max(8, w * 0.55)}" ry="${Math.max(4, Math.min(12, h * 0.22))}" filter="url(#${uid}b)"/><g class="lift"><rect class="hb" x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="3"/>${draw(t, x, y, w, h, o, ctx)}</g><rect class="hit" x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}"/></g>`;
  });
  return s + "</svg>";
};
})();
