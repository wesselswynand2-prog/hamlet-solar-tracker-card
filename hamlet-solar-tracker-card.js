/*
 * Hamlet Solar Tracker Card
 * Home Assistant Lovelace card for the Hamlet ESP32 single-axis solar tracker.
 * (c) Hamlet Elektries – https://github.com/wesselswynand2-prog/hamlet-solar-tracker-card
 *
 * Minimal config:
 *   type: custom:hamlet-solar-tracker-card
 * Optional:
 *   tracker: 3fa2            # the 4-char ID in "Solar Tracker 3fa2" (auto-detected if omitted)
 *   name: Van Wyk tracker    # title
 *   logo: /local/client-logo.png   # another logo instead of the built-in Hamlet logo ("none" to hide)
 *   brand: Van Wyk Boerdery       # text shown when logo: none
 *   show_controls: true
 *   show_settings: true      # the "Settings" drop-down (calibration, tracking, motor, system)
 */

const CARD_VERSION = "1.4.0";

// Hamlet Elektries logo (white, transparent) – same as delta-cp2000-card, built in so no upload is needed.
const HAMLET_LOGO =
  "data:image/png;base64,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";

const T = {
  bg: "#0f1419",
  panel: "#161d24",
  line: "#2a3440",
  text: "#e8edf2",
  dim: "#8a96a3",
  amber: "#f5b301",
  blue: "#2f8cff",
  red: "#e5484d",
  green: "#2fbf71",
};

// Settings shown in the drop-down. Names are the tracker firmware's entity names (HA builds the entity id from them).
const SETTINGS = [
  { title: "Calibration", calib: true, items: [] },
  { title: "Tracking", items: [
    ["switch", "LDR tracking (auto)", "LDR tracking"],
    ["number", "LDR balance band", "LDR balance band"],
    ["switch", "LDR fine trim", "LDR fine trim (sun mode)"],
    ["number", "Night park angle", "Night park angle"],
    ["number", "Wind stow angle", "Wind stow angle"],
  ]},
  { title: "Motor", items: [
    ["number", "Motor run time (0 = no pulsing)", "Run time (0 = continuous)"],
    ["number", "Motor pause time", "Pause time"],
    ["switch", "Invert motor direction", "Invert motor direction"],
    ["number", "Max east travel", "Max east travel"],
    ["number", "Max west travel", "Max west travel"],
  ]},
  { title: "Site & sensor", items: [
    ["number", "Latitude", "Latitude"],
    ["number", "Longitude", "Longitude"],
    ["number", "Tilt sensor offset", "Tilt sensor offset"],
    ["number", "Tilt sensor bus speed", "Sensor bus speed"],
    ["switch", "Invert tilt sensor", "Invert tilt sensor"],
  ]},
  { title: "System", items: [
    ["sensor", "Firmware version", "Firmware"],
    ["sensor", "I2C scan", "Sensor check"],
    ["button", "Restart tracker", "Restart tracker", "Restart the tracker now?"],
    ["button", "Update firmware", "Update firmware", "Download and install the firmware from the Firmware URL now?"],
  ]},
];
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");

class HamletSolarTrackerCard extends HTMLElement {
  static getStubConfig() {
    return { name: "Solar Tracker", show_controls: true };
  }

  setConfig(config) {
    this._config = { show_controls: true, show_settings: true, ...config };
    this._built = false;
    this._lastKey = "";
  }

  getCardSize() {
    return 7;
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._prefix) this._prefix = this._findPrefix();
    if (!this._built) this._build();
    this._update();
  }

  // ------------------------------------------------------------ helpers --
  _findPrefix() {
    if (this._config.tracker) return `solar_tracker_${String(this._config.tracker).toLowerCase()}`;
    const ids = Object.keys(this._hass.states);
    const hit = ids.find((id) => /^sensor\.solar_tracker_[a-z0-9]+_panel_angle$/.test(id));
    return hit ? hit.replace(/^sensor\./, "").replace(/_panel_angle$/, "") : null;
  }

  _e(domain, key) {
    return `${domain}.${this._prefix}_${key}`;
  }

  _find(domain, name) {
    const id = `${domain}.${this._prefix}_${slug(name)}`;
    if (this._hass.states[id]) return id;
    const hit = Object.keys(this._hass.states).find((k) => k.startsWith(`${domain}.${this._prefix}_`) &&
      String(this._hass.states[k].attributes.friendly_name || "").endsWith(name));
    return hit || null;
  }

  _st(domain, key) {
    const s = this._hass.states[this._e(domain, key)];
    return s ? s.state : undefined;
  }

  _num(domain, key) {
    const v = parseFloat(this._st(domain, key));
    return isNaN(v) ? null : v;
  }

  _call(domain, service, data) {
    this._hass.callService(domain, service, data);
  }

  // -------------------------------------------------------------- build --
  _build() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const lg = this._config.logo;
    const logo = lg === false || lg === "none"
      ? (this._config.brand ? `<div class="brand">${this._esc(this._config.brand)}</div>` : "<div></div>")
      : `<img class="logo-img" src="${lg ? this._esc(lg) : HAMLET_LOGO}" alt="Hamlet Elektries">`;

    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; }
        ha-card { background:${T.bg}; color:${T.text}; border-radius:16px; overflow:hidden;
                  font-family: var(--paper-font-body1_-_font-family, Roboto, Arial, sans-serif); }
        .head { display:flex; align-items:center; justify-content:space-between; padding:12px 16px;
                border-bottom:1px solid ${T.line}; }
        .logo { display:flex; align-items:center; gap:8px; }
        .hmark { width:30px; height:30px; }
        .word { display:flex; flex-direction:column; line-height:1; }
        .word b { font-size:15px; letter-spacing:.12em; color:#fff; }
        .word span { font-size:11px; color:${T.dim}; letter-spacing:.06em; margin-top:2px; }
        .logo-img { height:40px; max-width:55%; object-fit:contain; object-position:left center; display:block; }
        .brand { font-size:15px; font-weight:600; letter-spacing:.06em; }
        .title { text-align:right; }
        .title .n { font-size:15px; font-weight:500; }
        .title .s { font-size:12px; color:${T.dim}; margin-top:2px; }
        .dot { display:inline-block; width:8px; height:8px; border-radius:50%; margin-right:6px; vertical-align:middle; }
        .fault { display:none; background:#3a1214; color:#ffd7d8; border-left:4px solid ${T.red};
                 padding:10px 14px; font-size:13px; }
        .fault.on { display:flex; justify-content:space-between; align-items:center; gap:10px; }
        .fault button { background:${T.red}; color:#fff; border:0; border-radius:8px; padding:6px 12px; cursor:pointer; font-size:12px; }
        svg.scene { display:block; width:100%; height:auto; }
        .read { display:grid; grid-template-columns:1fr 1fr; gap:0; border-top:1px solid ${T.line}; }
        .read > div { padding:10px 16px; }
        .read > div:nth-child(odd) { border-right:1px solid ${T.line}; }
        .lbl { font-size:11px; text-transform:uppercase; letter-spacing:.08em; color:${T.dim}; }
        .big { font-size:30px; font-weight:600; font-variant-numeric:tabular-nums; margin-top:2px; }
        .big.t { color:${T.amber}; }
        .chips { display:flex; flex-wrap:wrap; gap:6px; padding:10px 16px; border-top:1px solid ${T.line}; }
        .chip { background:${T.panel}; border:1px solid ${T.line}; border-radius:999px; padding:4px 10px;
                font-size:12px; color:${T.dim}; white-space:nowrap; }
        .chip b { color:${T.text}; font-weight:500; }
        .ctrl { padding:12px 16px 16px; border-top:1px solid ${T.line}; }
        .modes { display:flex; gap:6px; }
        .modes button, .jog button { flex:1; background:${T.panel}; color:${T.text}; border:1px solid ${T.line};
                 border-radius:10px; padding:10px 0; font-size:14px; cursor:pointer; }
        .modes button.on { background:${T.amber}; color:#111; border-color:${T.amber}; font-weight:600; }
        .slider { display:flex; align-items:center; gap:10px; margin-top:12px; }
        .slider span { font-size:12px; color:${T.dim}; width:22px; text-align:center; }
        .slider output { font-size:14px; width:52px; text-align:right; font-variant-numeric:tabular-nums; }
        input[type=range] { flex:1; accent-color:${T.amber}; }
        .jog { display:flex; gap:6px; margin-top:10px; }
        .muted { opacity:.45; pointer-events:none; }
        details.set { border-top:1px solid ${T.line}; }
        details.set > summary { list-style:none; cursor:pointer; padding:12px 16px; font-size:14px; color:${T.dim};
                 display:flex; justify-content:space-between; }
        details.set > summary::-webkit-details-marker { display:none; }
        details.set[open] > summary { color:${T.text}; }
        .sec { padding:4px 16px 12px; }
        .sec h4 { margin:10px 0 6px; font-size:11px; text-transform:uppercase; letter-spacing:.08em; color:${T.amber}; font-weight:600; }
        .row { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:6px 0;
               border-bottom:1px solid ${T.line}; font-size:14px; }
        .row:last-child { border-bottom:0; }
        .row .v { color:${T.dim}; text-align:right; font-size:13px; max-width:60%; }
        .row input[type=number] { width:86px; background:${T.panel}; color:${T.text}; border:1px solid ${T.line};
               border-radius:8px; padding:6px 8px; font-size:14px; text-align:right; }
        .row .u { color:${T.dim}; font-size:12px; margin-left:4px; }
        .tog { width:44px; height:24px; border-radius:12px; background:${T.line}; border:0; position:relative; cursor:pointer; flex:none; }
        .tog::after { content:""; position:absolute; top:3px; left:3px; width:18px; height:18px; border-radius:50%; background:#cfd6dd; transition:left .15s; }
        .tog.on { background:${T.amber}; } .tog.on::after { left:23px; background:#111; }
        .sbtn { background:${T.panel}; color:${T.text}; border:1px solid ${T.line}; border-radius:8px; padding:7px 12px;
                font-size:13px; cursor:pointer; }
        .sbtn.amber { background:${T.amber}; color:#111; border-color:${T.amber}; font-weight:600; }
        .calst { font-size:13px; color:${T.text}; background:${T.panel}; border:1px solid ${T.line}; border-radius:8px;
                 padding:8px 10px; margin-bottom:8px; line-height:1.4; }
        .calbtns { display:grid; grid-template-columns:1fr 1fr; gap:6px; }
        .calhelp { font-size:12px; color:${T.dim}; margin:8px 0 0; line-height:1.5; }
        .missing { padding:24px 16px; color:${T.dim}; font-size:14px; line-height:1.5; }
      </style>
      <ha-card>
        <div class="head">
          ${logo}
          <div class="title"><div class="n" id="name"></div><div class="s" id="sub"></div></div>
        </div>
        <div class="fault" id="fault"><span id="faultTxt"></span><button id="reset">Reset fault</button></div>
        <div id="body"></div>
      </ha-card>`;

    this.shadowRoot.getElementById("reset").addEventListener("click", () =>
      this._call("button", "press", { entity_id: this._e("button", "reset_fault") })
    );
    this._built = true;
    this._bodyBuilt = false;
  }

  _buildBody() {
    const body = this.shadowRoot.getElementById("body");
    body.innerHTML = `
      <svg class="scene" viewBox="0 0 400 220">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop id="sky1" offset="0" stop-color="#1b3a5c"/><stop id="sky2" offset="1" stop-color="#0f1419"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="400" height="220" fill="url(#sky)"/>
        <g id="stars" fill="#fff" opacity="0">
          <circle cx="40" cy="30" r="1"/><circle cx="90" cy="60" r="1.2"/><circle cx="150" cy="22" r=".9"/>
          <circle cx="250" cy="40" r="1.1"/><circle cx="320" cy="25" r="1"/><circle cx="360" cy="70" r="1.2"/>
          <circle cx="200" cy="75" r=".8"/><circle cx="115" cy="100" r=".9"/><circle cx="290" cy="95" r=".9"/>
        </g>
        <path d="M40 180 A160 160 0 0 1 360 180" fill="none" stroke="${T.line}" stroke-width="1.5" stroke-dasharray="4 5"/>
        <g id="sun">
          <circle id="sunGlow" r="20" fill="${T.amber}" opacity=".18"/>
          <circle r="11" fill="${T.amber}"/>
        </g>
        <line id="ray" x1="200" y1="180" x2="200" y2="40" stroke="${T.amber}" stroke-width="1" stroke-dasharray="3 4" opacity=".5"/>
        <rect x="0" y="180" width="400" height="40" fill="#121a12"/>
        <line x1="0" y1="180" x2="400" y2="180" stroke="#2c3a2c" stroke-width="1"/>
        <rect x="194" y="150" width="12" height="32" fill="#56606b"/>
        <rect x="180" y="178" width="40" height="6" rx="2" fill="#56606b"/>
        <g id="tgt" transform="rotate(0 200 150)" opacity=".55">
          <rect x="140" y="144" width="120" height="8" rx="2" fill="none" stroke="${T.amber}" stroke-width="1.5" stroke-dasharray="5 4"/>
        </g>
        <g id="pnl" transform="rotate(0 200 150)">
          <rect x="138" y="143" width="124" height="10" rx="2" fill="${T.blue}"/>
          <g stroke="#0d3b73" stroke-width="1">
            <line x1="169" y1="143" x2="169" y2="153"/><line x1="200" y1="143" x2="200" y2="153"/><line x1="231" y1="143" x2="231" y2="153"/>
          </g>
          <rect x="138" y="143" width="124" height="3" fill="#9cc9ff" opacity=".55"/>
        </g>
        <circle cx="200" cy="150" r="4.5" fill="#cfd6dd"/>
        <text x="22" y="200" fill="${T.dim}" font-size="13" font-weight="600" text-anchor="middle">W</text>
        <text x="378" y="200" fill="${T.dim}" font-size="13" font-weight="600" text-anchor="middle">E</text>
        <text id="clock" x="388" y="18" fill="${T.dim}" font-size="11" text-anchor="end"></text>
      </svg>
      <div class="read">
        <div><div class="lbl">Panel</div><div class="big" id="ang">--</div></div>
        <div><div class="lbl">Target</div><div class="big t" id="tg">--</div></div>
      </div>
      <div class="chips" id="chips"></div>
      ${this._config.show_controls ? `
      <div class="ctrl">
        <div class="modes">
          <button data-m="auto">Auto</button><button data-m="manual">Manual</button><button data-m="stow">Stow flat</button>
        </div>
        <div class="slider" id="sl"><span>W</span><input id="man" type="range" min="-55" max="55" step="1"><span>E</span><output id="manOut"></output></div>
        <div class="jog" id="jog"><button data-j="-5">◀ 5° W</button><button data-j="0">Flat</button><button data-j="5">5° E ▶</button></div>
      </div>` : ""}
      ${this._config.show_settings ? this._settingsHtml() : ""}`;
    if (this._config.show_settings) this._bindSettings(body);

    if (this._config.show_controls) {
      body.querySelectorAll(".modes button").forEach((b) =>
        b.addEventListener("click", () =>
          this._call("select", "select_option", { entity_id: this._e("select", "mode"), option: b.dataset.m })
        )
      );
      const man = body.querySelector("#man");
      man.addEventListener("input", () => (body.querySelector("#manOut").textContent = `${man.value}°`));
      man.addEventListener("change", () => this._setManual(parseFloat(man.value)));
      body.querySelectorAll(".jog button").forEach((b) =>
        b.addEventListener("click", () => {
          const j = parseFloat(b.dataset.j);
          const cur = this._num("sensor", "panel_angle") ?? this._num("sensor", "target_angle") ?? 0;
          this._setManual(j === 0 ? 0 : Math.round(cur + j));
        })
      );
    }
    this._bodyBuilt = true;
  }

  // ------------------------------------------------------------ settings --
  _settingsHtml() {
    const secs = SETTINGS.map((sec, si) => {
      if (sec.calib) return `<div class="sec"><h4>Calibration</h4>
        <div class="calst" id="calst">--</div>
        <div class="calbtns">
          <button class="sbtn" data-press="Nudge west (1 s)">◀ Nudge W</button>
          <button class="sbtn" data-press="Nudge east (1 s)">Nudge E ▶</button>
          <button class="sbtn amber" data-press="Calibrate 1 - panel level" data-confirm="Is the panel LEVEL (spirit level) and standing still?">1. Save level</button>
          <button class="sbtn amber" data-press="Calibrate 2 - tilted east" data-confirm="Is the panel tilted about 20° towards EAST and standing still?">2. Save east</button>
        </div>
        <p class="calhelp">Nudge until the panel is level → <b>1. Save level</b>. Nudge ~20° east (east edge down) → <b>2. Save east</b>. Panel angle must then go up when nudging east.</p></div>`;
      const rows = sec.items.map((it, ii) => {
        const [dom, , label] = it;
        const id = `s${si}_${ii}`;
        const ctl = dom === "number" ? `<span><input type="number" id="${id}"><span class="u" id="${id}u"></span></span>`
          : dom === "switch" ? `<button class="tog" id="${id}"></button>`
          : dom === "button" ? `<button class="sbtn" id="${id}">${label}</button>`
          : `<span class="v" id="${id}">--</span>`;
        return `<div class="row" id="${id}r"><span>${dom === "button" ? "" : label}</span>${ctl}</div>`;
      }).join("");
      return `<div class="sec"><h4>${sec.title}</h4>${rows}</div>`;
    }).join("");
    return `<details class="set" id="set"><summary><span>⚙ Settings &amp; calibration</span><span>▾</span></summary>${secs}</details>`;
  }

  _bindSettings(body) {
    body.querySelectorAll("[data-press]").forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.confirm && !window.confirm(b.dataset.confirm)) return;
      const id = this._find("button", b.dataset.press);
      if (id) this._call("button", "press", { entity_id: id });
    }));
    SETTINGS.forEach((sec, si) => sec.items.forEach((it, ii) => {
      const [dom, name, , confirmTxt] = it;
      const el = body.querySelector(`#s${si}_${ii}`);
      if (!el) return;
      if (dom === "number") el.addEventListener("change", () => {
        const id = this._find("number", name);
        const v = parseFloat(el.value);
        if (id && !isNaN(v)) this._call("number", "set_value", { entity_id: id, value: v });
      });
      if (dom === "switch") el.addEventListener("click", () => {
        const id = this._find("switch", name);
        if (id) this._call("switch", el.classList.contains("on") ? "turn_off" : "turn_on", { entity_id: id });
      });
      if (dom === "button") el.addEventListener("click", () => {
        if (confirmTxt && !window.confirm(confirmTxt)) return;
        const id = this._find("button", name);
        if (id) this._call("button", "press", { entity_id: id });
      });
    }));
  }

  _updateSettings() {
    const sr = this.shadowRoot;
    const cal = sr.getElementById("calst");
    if (cal) {
      const c = this._find("sensor", "Calibration");
      cal.textContent = c ? this._hass.states[c].state : "Calibration needs tracker firmware 1.5.2 or later";
    }
    SETTINGS.forEach((sec, si) => sec.items.forEach((it, ii) => {
      const [dom, name] = it;
      const el = sr.getElementById(`s${si}_${ii}`);
      const row = sr.getElementById(`s${si}_${ii}r`);
      if (!el) return;
      const id = this._find(dom, name);
      row.style.display = id ? "" : "none";            // hide settings the tracker's firmware doesn't have
      if (!id) return;
      const st = this._hass.states[id];
      if (dom === "number") {
        if (sr.activeElement !== el) el.value = st.state;
        const a = st.attributes;
        if (a.min !== undefined) el.min = a.min;
        if (a.max !== undefined) el.max = a.max;
        if (a.step !== undefined) el.step = a.step;
        sr.getElementById(`s${si}_${ii}u`).textContent = a.unit_of_measurement || "";
      } else if (dom === "switch") el.classList.toggle("on", st.state === "on");
      else if (dom === "sensor") el.textContent = st.state;
    }));
  }

  _setManual(v) {
    this._call("number", "set_value", { entity_id: this._e("number", "manual_angle"), value: v });
  }

  // ------------------------------------------------------------- update --
  _update() {
    const sr = this.shadowRoot;
    sr.getElementById("name").textContent = this._config.name || "Solar Tracker";

    if (!this._prefix || !this._hass.states[this._e("sensor", "panel_angle")]) {
      sr.getElementById("sub").textContent = "not found";
      sr.getElementById("body").innerHTML = `<div class="missing">No Hamlet solar tracker found in Home Assistant.<br>
        Check that the tracker shows MQTT: connected, and that "Solar Tracker xxxx" appears under
        Settings → Devices → MQTT. You can also set <code>tracker: xxxx</code> in the card config.</div>`;
      this._bodyBuilt = false;
      return;
    }
    if (!this._bodyBuilt) this._buildBody();

    const panel = this._num("sensor", "panel_angle");
    const target = this._num("sensor", "target_angle");
    const el = this._num("sensor", "sun_elevation");
    const az = this._num("sensor", "sun_azimuth");
    const status = this._st("sensor", "status") || "";
    const faultMsg = this._st("sensor", "fault");
    const faultOn = this._st("binary_sensor", "fault_active") === "on";
    const mode = this._st("select", "mode");
    const avail = this._st("sensor", "status") !== "unavailable";
    const rssi = this._num("sensor", "wi_fi_signal");
    const up = this._num("sensor", "uptime");
    const wind = this._num("sensor", "wind_speed");
    const ldrE = this._num("sensor", "ldr_east");
    const ldrW = this._num("sensor", "ldr_west");
    const ldrT = this._num("sensor", "ldr_trim");
    const motor = this._st("sensor", "motor");
    const calib = this._st("sensor", "calibration");

    // header subtitle
    const col = !avail ? T.dim : faultOn ? T.red : T.green;
    sr.getElementById("sub").innerHTML =
      `<span class="dot" style="background:${col}"></span>${!avail ? "Offline" : this._esc(status)}`;

    // fault banner
    const fb = sr.getElementById("fault");
    fb.classList.toggle("on", faultOn);
    sr.getElementById("faultTxt").textContent =
      "⚠ " + (faultMsg && !["unknown", "unavailable", ""].includes(faultMsg) ? faultMsg : "Tracker fault");

    // numbers
    sr.getElementById("ang").textContent = panel === null ? "--" : `${panel.toFixed(1)}°`;
    sr.getElementById("tg").textContent = target === null ? "--" : `${target.toFixed(1)}°`;

    // scene viewed from the south looking north (SA): WEST left, EAST right.
    // + angle = facing east = east (right) edge DOWN = clockwise = positive SVG rotate.
    const pr = panel === null ? 0 : panel;
    sr.getElementById("pnl").setAttribute("transform", `rotate(${pr} 200 150)`);
    sr.getElementById("pnl").style.opacity = panel === null ? 0.35 : 1;
    sr.getElementById("tgt").setAttribute("transform", `rotate(${target === null ? 0 : target} 200 150)`);

    // sun: place on arc by tracking angle (east on the left)
    const day = el !== null && el > -2;
    const ideal = el !== null && az !== null ? this._trackAngle(az, el) : 0;
    const R = 140, cx = 200, cy = 180, d2r = Math.PI / 180;
    const sx = cx + R * Math.sin(ideal * d2r);           // + ideal = east = right
    const sy = cy - R * Math.cos(ideal * d2r);
    const sun = sr.getElementById("sun");
    sun.setAttribute("transform", `translate(${sx.toFixed(1)} ${Math.min(sy, 172).toFixed(1)})`);
    sun.style.opacity = day ? 1 : 0;
    const ray = sr.getElementById("ray");
    ray.setAttribute("x2", sx.toFixed(1));
    ray.setAttribute("y2", Math.min(sy, 172).toFixed(1));
    ray.setAttribute("y1", "150");
    ray.style.opacity = day ? 0.5 : 0;
    sr.getElementById("stars").setAttribute("opacity", day ? 0 : 0.8);
    sr.getElementById("sky1").setAttribute("stop-color", day ? (el > 15 ? "#2a6fb0" : "#b5622a") : "#0b1626");
    sr.getElementById("clock").textContent = el === null ? "" : `sun ${el.toFixed(0)}°`;

    // chips
    const chip = (l, v) => `<div class="chip">${l} <b>${v}</b></div>`;
    const chips = [
      chip("Sun", el === null ? "--" : `${el.toFixed(1)}° / ${az === null ? "--" : az.toFixed(0)}°`),
      chip("Mode", mode || "--"),
      motor && !["unknown", "unavailable"].includes(motor) ? chip("Motor", this._esc(motor)) : "",
      rssi !== null ? chip("Wi-Fi", `${rssi.toFixed(0)} dBm`) : "",
      up !== null ? chip("Up", up >= 1440 ? `${(up / 1440).toFixed(1)} d` : up >= 60 ? `${(up / 60).toFixed(1)} h` : `${up} min`) : "",
      wind !== null && wind > 0 ? chip("Wind", `${wind.toFixed(0)} km/h`) : "",
      ldrE !== null || ldrW !== null ? chip("LDR E/W", `${ldrE === null ? "--" : ldrE.toFixed(0)} / ${ldrW === null ? "--" : ldrW.toFixed(0)}`) : "",
      ldrT !== null && ldrT !== 0 ? chip("Trim", `${ldrT > 0 ? "+" : ""}${ldrT.toFixed(2)}°`) : "",
    ].join("");
    const calNote = calib && !["unknown", "unavailable"].includes(calib) && !/^calibrated|calibration complete/i.test(calib)
      ? `<div class="chip" style="color:${T.amber};border-color:${T.amber}">⚠ ${this._esc(calib)}</div>` : "";
    sr.getElementById("chips").innerHTML = chips + calNote;

    // controls
    if (this._config.show_controls) {
      sr.querySelectorAll(".modes button").forEach((b) => b.classList.toggle("on", b.dataset.m === mode));
      const man = sr.getElementById("man");
      const numE = this._hass.states[this._e("number", "manual_angle")];
      if (numE && numE.attributes) {
        if (numE.attributes.min !== undefined) man.min = numE.attributes.min;
        if (numE.attributes.max !== undefined) man.max = numE.attributes.max;
      }
      if (this.shadowRoot.activeElement !== man && target !== null) {
        man.value = Math.round(target);
        sr.getElementById("manOut").textContent = `${Math.round(target)}°`;
      }
      const ctrlOff = !avail;
      sr.querySelector(".ctrl").classList.toggle("muted", ctrlOff);
    }
    if (this._config.show_settings) {
      this._updateSettings();
      const set = sr.getElementById("set");
      if (set) set.classList.toggle("muted", !avail);
    }
  }

  _trackAngle(az, el) {
    const d = Math.PI / 180;
    return Math.atan2(Math.cos(el * d) * Math.sin(az * d), Math.sin(el * d)) / d;
  }

  _esc(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }
}

customElements.define("hamlet-solar-tracker-card", HamletSolarTrackerCard);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "hamlet-solar-tracker-card",
  name: "Hamlet Solar Tracker Card",
  description: "Sun arc, panel tilt and controls for the Hamlet ESP32 solar tracker",
  preview: true,
});

console.info(`%c HAMLET-SOLAR-TRACKER-CARD %c v${CARD_VERSION} `,
  "color:#111;background:#f5b301;font-weight:700", "color:#f5b301;background:#111");
