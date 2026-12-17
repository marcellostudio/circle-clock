// Circle Clock: analog by nature, digital by design. One dial, big and centered, the time where the phone is.
// Measures are those of marcello.design (dial 120): pill 67x34, hour disc 29 on orbit 32.98, ticks at 55.
const PINK = "#FF8DFE", DARK = "#000000", WHITE = "#FFFFFF";   // graphite background like the Apple clock widgets
const GROUND = { linear: ["#18181B", "#0D0D0F"], from: "top", to: "bottom" };
const SHIFT = 0, MEDIUM_MINUTES = 15;   // hours, only to test the night look
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const rad = a => a * Math.PI / 180, pad = n => String(n).padStart(2, "0");
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const toHex = a => "#" + a.map(v => pad(Math.round(Math.max(0, Math.min(255, v))).toString(16))).join("");
const mix = (a, b, t) => { const x = hex(a), y = hex(b); return toHex(x.map((v, i) => v + (y[i] - v) * t)); };
const shift = (c, k) => toHex(hex(c).map(v => v + k));
const lum = c => { const v = hex(c).map(x => { x /= 255; return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
// the third colour of the overlap: as far toward the wanted colour as the tone still lets the number read across the edge
const tonedLens = (grey, want) => { for (let a = 1; a > 0; a -= 0.05) { const c = mix(grey, want, a), hi = Math.max(lum(c), lum(grey)), lo = Math.min(lum(c), lum(grey)); if ((hi + 0.05) / (lo + 0.05) <= 1.45) return c; } return grey; };
const ramp = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a)));
const nightAt = h => { const d = Math.min(ramp(5, 7.5, h), 1 - ramp(17.5, 20.5, h)); return 1 - d * d * (3 - 2 * d); };   // 0 day, 1 night; dusk and dawn are gradients
const clockOf = (ms, tz) => { const p = {}; for (const { type, value } of formatOf("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" }).formatToParts(new Date(ms))) p[type] = +value; return { h: p.hour % 24, m: p.minute, day: Date.UTC(p.year, p.month - 1, p.day) / 864e5, abs: Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute) / 36e5 }; };
const HOME = 2;   // the city shown first: Rome
const CITIES = [["San Francisco", "America/Los_Angeles"], ["New York", "America/New_York"], ["Rome", "Europe/Rome"], ["Tokyo", "Asia/Tokyo"]];   // the cities of the rectangle: change them here
// the numbers are written out whole, so that after a tap they stay on screen instead of turning into a placeholder square
const MIN = ["00","01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40","41","42","43","44","45","46","47","48","49","50","51","52","53","54","55","56","57","58","59"], HRS = ["12", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"];
const r3 = x => Math.round(x * 1000) / 1000;
const TICKS = []; for (let i = 0; i < 60; i++) { const s = Math.sin(rad(i * 6)), k = -Math.cos(rad(i * 6)), L = 2.0; TICKS.push(["M", r3(0.5 + (55 + L / 2) / 120 * s), r3(0.5 + (55 + L / 2) / 120 * k)], ["L", r3(0.5 + (55 - L / 2) / 120 * s), r3(0.5 + (55 - L / 2) / 120 * k)]); }
// the day face is the 12-crest wave (the sun, without animation); the night face is a plain circle
const WAVE = (() => { const N = 24, D = 124.8, r = a => 60 + 2.4 * Math.cos(12 * a), dr = a => -28.8 * Math.sin(12 * a);   // 2 curve pieces per crest, with exact tangents: smooth at any size
  const P = a => [0.5 + r(a) * Math.sin(a) / D, 0.5 - r(a) * Math.cos(a) / D], T = a => [(dr(a) * Math.sin(a) + r(a) * Math.cos(a)) / D, -(dr(a) * Math.cos(a) - r(a) * Math.sin(a)) / D];
  const d = [["M", ...P(0).map(r3)]]; for (let i = 0; i < N; i++) { const a0 = 2 * Math.PI * i / N, a1 = 2 * Math.PI * (i + 1) / N, h = (a1 - a0) / 3, p0 = P(a0), p1 = P(a1), t0 = T(a0), t1 = T(a1); d.push(["C", r3(p0[0] + t0[0] * h), r3(p0[1] + t0[1] * h), r3(p1[0] - t1[0] * h), r3(p1[1] - t1[1] * h), r3(p1[0]), r3(p1[1])]); } d.push(["Z"]); return d; })();
// where the pill edge would cut the hour number: nudge the number away from it, and if there is no room the full grey disc goes on top
const cut = (th, x, y, len, crit) => { const a = -rad(th), c = Math.cos(a), sn = Math.sin(a); let inn = 0, tot = 0; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { const dx = x + i * (5.6 * len / 3), dy = y + j * 2.4, lx = dx * c - dy * sn, ly = dx * sn + dy * c + 0, cy = Math.min(0, Math.max(-33, ly)); tot++; if (Math.hypot(lx, ly - cy) <= 17) inn++; } const f = inn / tot; return f >= crit && f <= 1 - crit; };
const nudge = (th, x, y, len) => { if (!cut(th, x, y, len, 0.1)) return { ox: 0, oy: 0, flat: false }; const lim = 14.5 - Math.hypot(5.6 * len, 7.2) - 0.5; let best = null; for (let ox = -6; ox <= 6; ox += 0.5) for (let oy = -6; oy <= 6; oy += 0.5) { const d = Math.hypot(ox, oy); if (d > lim) continue; if (!cut(th, x + ox, y + oy, len, 0.05) && (!best || d < best.d)) best = { d, ox, oy }; } return best ? { ox: best.ox, oy: best.oy, flat: false } : { ox: 0, oy: 0, flat: true }; };
// the overlap of the hour disc and the minute pill, as ONE polygon (one part instead of two)
const lens = (W, k, phi, px, py, hx, hy, hw, hhh, hh) => {
  const ph = rad(phi), cp = Math.cos(ph), sp = Math.sin(ph), cd = Math.cos(rad(hh)), sd = Math.sin(rad(hh));
  const inPill = (x, y) => { const dx = x - px, dy = y - py, u = dx * cp + dy * sp, v = -dx * sp + dy * cp, cu = Math.max(-16.5 * k, Math.min(16.5 * k, u)); return Math.hypot(u - cu, v) <= 17 * k + 0.001; };
  const inDisc = (x, y) => { const dx = x - hx, dy = y - hy, u = dx * cd + dy * sd, v = -dx * sd + dy * cd; return (u / (hw / 2)) ** 2 + (v / (hhh / 2)) ** 2 <= 1.0001; };
  const disc = t => { const a = hw / 2 * Math.cos(t), b = hhh / 2 * Math.sin(t); return [hx + a * cd - b * sd, hy + a * sd + b * cd]; };
  const LL = 33 * k, AR = Math.PI * 17 * k, TOT = 2 * LL + 2 * AR;
  const pill = f => { let s = f * TOT, u, v; if (s < LL) { u = -16.5 * k + s; v = -17 * k; } else if ((s -= LL) < AR) { const t = -Math.PI / 2 + s / AR * Math.PI; u = 16.5 * k + 17 * k * Math.cos(t); v = 17 * k * Math.sin(t); } else if ((s -= AR) < LL) { u = 16.5 * k - s; v = 17 * k; } else { s -= LL; const t = Math.PI / 2 + s / AR * Math.PI; u = -16.5 * k + 17 * k * Math.cos(t); v = 17 * k * Math.sin(t); } return [px + u * cp - v * sp, py + u * sp + v * cp]; };
  const pts = [], edge = (at, other, n) => { let prev = null; for (let i = 0; i <= n; i++) { const t = i / n, p = at(t), o = other(p[0], p[1]); if (o) pts.push(p); if (prev && prev.o !== o) { let a = prev.t, b = t; for (let q = 0; q < 22; q++) { const m = (a + b) / 2, pm = at(m); if (other(pm[0], pm[1]) === prev.o) a = m; else b = m; } pts.push(at((a + b) / 2)); } prev = { t, o }; } };
  edge(t => disc(2 * Math.PI * t), inPill, 90);
  edge(pill, inDisc, 110);
  if (pts.length < 3) return null;
  const mx = pts.reduce((t, p) => t + p[0], 0) / pts.length, my = pts.reduce((t, p) => t + p[1], 0) / pts.length;
  pts.sort((p, q) => Math.atan2(p[1] - my, p[0] - mx) - Math.atan2(q[1] - my, q[0] - mx));
  const keep = pts.length > 60 ? pts.filter((p, i) => i % (pts.length > 120 ? 3 : 2) === 0) : pts;
  return [...keep.map((p, i) => [i ? "L" : "M", r3(0.5 + p[0] / W), r3(0.5 + p[1] / W)]), ["Z"]];
};
const alpha = (c, a) => c + pad(Math.round(a * 255).toString(16));

// the dial's ticks: stronger by day, a little stronger by night, the dusk stays as it was
const clamp01 = x => Math.max(0, Math.min(1, x));
const tickAlpha = (n, bump) => { const o = 0.22 + 0.4 * bump; return o + clamp01((0.3 - n) / 0.3) * (0.55 - o) + clamp01((n - 0.7) / 0.3) * (0.5 - o); };
// the square's ground follows the dial: lighter grey by day, a little darker by night
const groundAt = n => ({ linear: [mix("#55555F", "#44444C", n), mix("#2E2E36", "#24242A", n)], from: "top", to: "bottom" });
// pulse: after a tap the hour disc squeezes and the minute hand leans, then both bounce back
const dial = (S, font, c, n, pulse, tap = true, anim = true, extra = {}, spin = 0) => {
  const k = S / 120, isN = n >= 0.5, th = c.m * 6, hh = (c.h % 12) * 30, q = pulse ? 0.8 : 0;
  const face = mix("#E5E9EB", "#1E2022", n), hgrey = shift(face, isN ? 140 : -140), wantP = isN ? WHITE : shift(PINK, -140), ink = isN ? WHITE : DARK;
  const bump = Math.max(0, 1 - Math.abs(n - 0.5) / 0.3), tmin = Math.round(c.abs * 60) % 525600, thC = tmin * 6, hhC = hh, phi = th - 90 - (pulse ? 5 : 0), phiC = phi;   // phiC and hhC never wrap, so the hands go forward through 12 and never spin back
  const hx = 32.98 * k * Math.sin(rad(hh)), hy = -32.98 * k * Math.cos(rad(hh)), px = 16.5 * k * Math.sin(rad(th)), py = -16.5 * k * Math.cos(rad(th));
  const hl = String(c.h % 12 || 12).length, nd = nudge(th, 32.98 * Math.sin(rad(hh)), -32.98 * Math.cos(rad(hh)) + 0, hl), vx = hx - px, vy = hy - py, cs = Math.cos(rad(phi)), sn = Math.sin(rad(phi)), hw = 29 * k * (1 + 0.2 * q), hhh = 29 * k * (1 - 0.2 * q);
  const hpurple = nd.flat ? tonedLens(hgrey, wantP) : wantP;   // pure white or purple; only where the number cannot be moved clear of the edge the tone eases toward the grey
  const MT = { font, weight: "medium", design: "rounded", fontWidth: "condensed", tracking: -font * 0.02, scale: font > 20 ? 0.86 : 1, color: DARK, lineLimit: 1, contentTransition: "numericText" };
  const ca = Math.cos(rad(-phi)), sa = Math.sin(rad(-phi)), mx = ca * -px - sa * -py, my = sa * -px + ca * -py;   // the minute number, kept at the dial's center and upright inside the turned hand
  const lensD = lens(S * 124.8 / 120, k, phi, px, py, hx, hy, hw, hhh, hh);
  return ZStack({ width: S * 124.8 / 120, height: S * 124.8 / 120, ...extra },
    isN ? Circle({ fill: face, width: S, height: S }) : Path({ d: WAVE, fill: face, width: S * 124.8 / 120, height: S * 124.8 / 120, rotation: (spin % 11) * 30, animation: spin ? { curve: "easeOut", duration: spin % 11 ? 1.6 : 0, value: spin } : undefined }),
    Path({ d: TICKS, stroke: alpha(ink, tickAlpha(n, bump)), lineWidth: 0.9 * k, lineCap: "butt", width: S, height: S, rotation: (spin % 5) * 60, animation: spin ? { curve: "easeOut", duration: spin % 5 ? 2 : 0, value: spin } : undefined }),
    tap ? Button({ action: "spin", label: "Circle Clock", style: "plain" },   // the pink hand itself is the control: nothing new shows on a tap
      ZStack({ width: 67 * k, height: 34 * k, rotation: phi, offset: { x: px, y: py } }, Capsule({ fill: PINK, width: 67 * k, height: 34 * k, accentable: true }), Text(MIN[c.m], { ...MT, rotation: -phi, offset: { x: mx, y: my } }))) : Capsule({ fill: PINK, width: 67 * k, height: 34 * k, rotation: phi, offset: { x: px, y: py }, accentable: true }),
    tap ? null : Text(MIN[c.m], MT),
    Circle({ fill: hgrey, width: hw, height: hhh, rotation: hhC, offset: { x: hx, y: hy }, }),
    lensD ? Path({ d: lensD, fill: hpurple, width: S * 124.8 / 120, height: S * 124.8 / 120 }) : null,
    Text(HRS[c.h % 12], { font, weight: "medium", design: "rounded", fontWidth: "condensed", tracking: -font * 0.02 * (hl > 1 ? 1 : 0), scale: font > 20 ? 0.86 : 1, color: isN ? DARK : WHITE, lineLimit: 1, contentTransition: "numericText", offset: { x: hx + nd.ox * k, y: hy + nd.oy * k } }),
    null);
};

widget = {
  layout: 2,
  initialState: { city: HOME, spin: 0, place: null },
  refreshMinutes: 15,
  async load(ctx) { try { const p = await location.current({ place: true }); ctx.state.place = (p.place && (p.place.city || p.place.name)) || null; } catch (e) { ctx.state.place = null; } },   // the home slot shows the city where the person is (about 1 km is enough)
  leftOut: { small: ["next"], large: ["next"], extraLarge: ["next"] },   // the city cycle lives in the rectangle
  actions: { spin(ctx) { ctx.state.spin = (ctx.state.spin ?? 0) + 1; }, next(ctx) { ctx.state.city = ((ctx.state.city ?? HOME) + 1) % CITIES.length; } },
  timeline(ctx) { const t0 = Math.floor(ctx.now / 60000) * 60000, n = 60; return Array.from({ length: n }, (_, i) => ({ at: t0 + (i + 1) * 60000, state: {} })); },   // 1 picture for each minute
  render(ctx) {
    const c = clockOf(ctx.now + SHIFT * 3600000, ctx.timeZone), S = Math.min(ctx.width, ctx.height) - 24;
    if (ctx.family === "medium") {
      const sel = ctx.state.city ?? HOME, here = sel === HOME, cityTz = here ? ctx.timeZone : CITIES[sel][1], cityName = here ? (ctx.state.place || CITIES[HOME][0]) : CITIES[sel][0], x = clockOf(ctx.now + SHIFT * 3600000, cityTz);
      const date = formatOf(ctx.locale, { timeZone: cityTz, weekday: "short", day: "numeric", month: "short" }).format(new Date(ctx.now + SHIFT * 3600000));   // the date there, under the city
      const nx = nightAt(x.h + x.m / 60);
      return HStack({ ...FULL, fullBleed: true, padding: { leading: 0, trailing: 20, vertical: 0 }, spacing: 8, containerBackground: groundAt(nx), tint: PINK, design: "rounded" },
        // the same dial as the square, same size and place; on a new city the whole dial dissolves into the next one
        dial(S, 28, x, nx, false, true, false, { width: 162, height: 162, id: "city" + sel, transition: "opacity", animation: { curve: "easeOut", duration: 0.25, value: sel } }, ctx.state.spin ?? 0),
        Button({ action: "next", height: 138, maxWidth: "infinity", label: "Next city" },
          Text(cityName + "\n" + date, { font: 20, weight: "semibold", color: WHITE, lineLimit: 4, lineGap: 4, textAlign: "center", maxWidth: "infinity", id: "label" + sel, privacy: true, transition: "opacity", animation: { curve: "easeOut", duration: 0.25, value: sel } })));
    }
    const nc = nightAt(c.h + c.m / 60), spin = ctx.state.spin ?? 0;
    if (ctx.family === "small") return ZStack({ ...FULL, fullBleed: true, padding: 0, containerBackground: groundAt(nc), tint: PINK, design: "rounded" }, dial(S, 28, c, nc, false, true, true, {}, spin));
    // large and extra large: the dial big and centered, the city and its date under it
    const D = Math.min(ctx.width - 36, ctx.height - 120), date = formatOf(ctx.locale, { timeZone: ctx.timeZone, weekday: "short", day: "numeric", month: "short" }).format(new Date(ctx.now + SHIFT * 3600000));
    const xl = ctx.family === "extraLarge";   // extra large has room: the dial sits higher, the city is bigger and lower, the date under it
    return VStack({ ...FULL, fullBleed: true, padding: { top: xl ? 8 : 14, bottom: 14 }, spacing: xl ? 10 : 6, containerBackground: groundAt(nc), tint: PINK, design: "rounded" },
      dial(D, 48, c, nc, false, true, true, {}, spin),
      Text(ctx.state.place || CITIES[HOME][0], { font: xl ? 28 : 20, privacy: true, weight: "semibold", color: WHITE, lineLimit: 1, textAlign: "center", maxWidth: "infinity", padding: { top: xl ? 28 : 0 } }),
      Text(date, { font: xl ? 17 : 15, color: { color: WHITE, opacity: 0.6 }, lineLimit: 1, textAlign: "center", maxWidth: "infinity" }));
  },
};
