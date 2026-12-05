#!/usr/bin/env node
/* Blob-Brigade-Wiki: Generator
   Liest die Spieldatei (../index.html), lädt sie kurz in einem unsichtbaren Browser (Playwright)
   und holt alle Werte direkt aus dem Spielcode: Orden, Waffen, Gegenstände, Gegner, Wellen …
   Ergebnis:  wiki/data.js        (alle Zahlen und Texte, wird von wiki/index.html geladen)
              wiki/img/*.png      (Porträts der Vacui und der Blob-Verwandlungsstufen)
   Aufruf:    node wiki/build.js            (aus dem Repo-Ordner)
   Nach jeder Balancing-Änderung an index.html einfach neu ausführen. */
const fs = require('fs'), path = require('path'), os = require('os');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const GAME = path.join(ROOT, 'index.html');
const OUT = __dirname, IMG = path.join(OUT, 'img');

const HOOK = 'window.__bb = {';
const EXPORT = `window.__wiki = {WK, WSPEC, WALL, WD, CLS, TM, TP, TCOL, TN, PATHN, ALP, NEAR, ORDK, ORD, UPG, TIM, TIP, ITEMS, ET, VID, ECOST, SQUADS, HSQ, EFIRST,
  JUMP, CFG, DIFF, RARN, MAXP, AW, AH, ICON, VAC, VBY, waveDur, need, weaponPrice, itemPrice, rerollCost, spawnEnemy, newPlayer, newWeapon, applyOrder, wcd, S,
  drawVacuus, drawInst, newInst, formOf, SP};\n`;

(async () => {
  let html = fs.readFileSync(GAME, 'utf8');
  if (!html.includes(HOOK)) throw new Error('Einstiegspunkt "' + HOOK + '" nicht in index.html gefunden – build.js anpassen.');
  html = html.replace(HOOK, EXPORT + HOOK);
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || 'Blob-Brigade';
  const tmp = path.join(os.tmpdir(), 'bb-wiki-build.html');
  fs.writeFileSync(tmp, html);

  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.route(/^https?:/, r => r.abort());          // keine Netzwerkzugriffe (PeerJS, Schriften) nötig
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.goto('file://' + tmp);
  await page.waitForFunction(() => window.__wiki, null, { timeout: 15000 }).catch(() => { throw new Error('Spiel nicht geladen: ' + errs.join(' | ')); });

  const data = await page.evaluate(() => {
    const W = window.__wiki, S = W.S;
    const tiers = [1, 2, 3, 4];
    // Ein Testspieler, damit Preise und Gegnerwerte mit dem echten Spielcode berechnet werden
    S.players.clear();
    const p = W.newPlayer(1, 'Wiki', '#e0893a', false, 'mg'); S.players.set(1, p);
    const atWave = (w, fn) => { const o = S.wave; S.wave = w; try { return fn(); } finally { S.wave = o; } };

    const icons = {};
    const ic = id => { if (!(id in icons)) icons[id] = W.ICON(id); return id; };

    const clsOf = {}; for (const c in W.CLS) for (const k of W.CLS[c].w) clsOf[k] = c;
    const weapons = W.WALL.map(k => {
      const D = W.WD[k];
      const w1 = W.newWeapon(k, 1);
      return {
        k, n: D.n, de: D.de, ic: ic(D.ic), d: D.d, cls: clsOf[k], path: D.path || 'a', spec: !!D.path,
        dmg: D.dmg, cd: D.cd, range: D.range || null, kb: D.kb, price: D.price, mag: D.mag || null, reload: D.reload || null,
        pellets: D.pellets || null, aoeR: D.aoeR || null, pierce: D.pierce || null, charge: D.charge || null, hits: D.hits || null,
        tiers: tiers.map(t => { const w = W.newWeapon(k, t); return { t, dmg: +(D.dmg * W.TM[t]).toFixed(2), cd: +W.wcd(p, w).toFixed(3), price1: atWave(1, () => W.weaponPrice(k, t)), price10: atWave(10, () => W.weaponPrice(k, t)) }; })
      };
    });
    const classes = Object.entries(W.CLS).map(([k, c]) => ({ k, n: c.n, w: c.w, b: c.b, mb: c.mb || null }));

    // v6: feste Seltenheit pro Reliquie, Signatur-Reliquien gehören zu einem Orden
    const items = Object.entries(W.ITEMS).map(([k, I]) => ({
      k, n: I.n, de: I.de, ic: ic(k), path: I.path, p: I.p, r: I.r, rn: W.RARN[I.r], ord: I.ord || null,
      d: I.d(1), team: I.t ? I.t(1) : null, lib: I.path === 'a' ? 0 : (I.path === 's' ? 1 : -1) * W.ALP[I.r],
      price1: atWave(1, () => W.itemPrice(k)), price10: atWave(10, () => W.itemPrice(k))
    }));
    const diffs = Object.entries(W.DIFF).map(([k, D]) => ({ k, n: D.n, d: D.d, m0: D.m0, m1: D.m1 }));

    const orders = W.ORDK.map(k => { const O = W.ORD[k]; return { k, n: O.n, de: O.de, ic: ic(O.ic), d: O.d, s: O.s || null, i: O.i || null, fsN: O.fsN || null, fiN: O.fiN || null, side: O.side || 0 }; });
    // Grundwerte je Orden mit dem echten applyOrder
    for (const o of orders) { const q = W.newPlayer(9, 'x', '#fff', false, 'mg'); q.ord = o.k; W.applyOrder(q); o.base = { hp: q.maxHp, speed: Math.round(q.speed), crit: q.crit, jumps: q.jmax }; }

    const upgrades = Object.entries(W.UPG).map(([k, u]) => ({ k, n: u.la ? u.la + ' (' + u.n + ')' : u.n, d: u.d || ('Grad I–IV: ' + u.g.map(v => '+' + String(v).replace('.', ',') + u.u).join(' / ') + ' · ' + u.fx) }));

    // Gegner: Werte über spawnEnemy in Welle 1 / 10 / 20 (solo)
    const waveVals = [1, 5, 10, 15, 20];
    const look = Object.fromEntries(W.VAC.map(v => [v.id, v]));
    const enemies = W.ET.map((T, ty) => {
      if (ty === 15) return null;   // Sutor spawnt nicht mehr
      const id = W.VID[ty], L = look[id] || {};
      const vals = waveVals.map(w => atWave(w, () => { S.enemies = []; W.spawnEnemy(ty); const e = S.enemies.pop(); S.enemies = []; return e ? { w, hp: Math.round(e.mh), dmg: +e.dmg.toFixed(1) } : null; })).filter(Boolean);
      return { ty, id, n: T.n, de: L.de || '', role: L.role || '', look: L.d || '', d: T.d || '', r: T.r, sp: T.sp, hp: T.hp, dmg: T.dmg, xp: T.xp,
        elite: !!T.elite, loot: !!T.loot, noKb: !!T.noKb, armor: T.armor || 0, first: W.EFIRST[ty] ?? null, vals };
    }).filter(Boolean);
    const rex = look.rex;
    const squads = Object.entries(W.SQUADS).map(([k, q]) => ({ k, n: q.n, f: q.f, fod: !!q.fod, u: q.u.map(([t, a, b]) => ({ n: W.ET[t].n, id: W.VID[t], a, b })) }));
    const waves = Array.from({ length: 20 }, (_, i) => ({ w: i + 1, dur: W.waveDur(i + 1) }));
    const xpNeed = Array.from({ length: 20 }, (_, l) => W.need(l));
    const reroll = [1, 5, 10, 15, 20].map(w => atWave(w, () => ({ w, c: W.rerollCost({ rerolls: 0 }) })));

    return { weapons, classes, items, diffs, orders, upgrades, enemies, rex: rex ? { n: rex.la, de: rex.de, role: rex.role, look: rex.d } : null, squads, waves, xpNeed, reroll,
      tierMul: W.TM.slice(1), tierPrice: W.TP.slice(1), tierCol: W.TCOL.slice(1), tierN: W.TN.slice(1), libStep: W.ALP.slice(1),
      jump: W.JUMP, near: W.NEAR, maxP: W.MAXP, player: { hp: p.maxHp, speed: p.speed, crit: p.crit, magnet: p.magnet }, icons };
  });

  // Porträts: Vacui und Blob-Verwandlungsstufen mit den Zeichenfunktionen des Spiels
  const shots = await page.evaluate(() => {
    const W = window.__wiki, out = {};
    // auf den Inhalt zuschneiden (mit etwas Rand), damit alle Porträts gleich groß wirken
    const pic = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g);
      const a = g.getImageData(0, 0, w, h).data; let x0 = w, y0 = h, x1 = 0, y1 = 0;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (a[(y * w + x) * 4 + 3] > 12) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x1 < x0) return c.toDataURL('image/png');
      const pad = 6, sz = Math.max(x1 - x0, y1 - y0) + pad * 2, o = document.createElement('canvas'); o.width = o.height = sz;
      o.getContext('2d').drawImage(c, -(x0 - pad - (sz - pad * 2 - (x1 - x0)) / 2), -(y0 - pad - (sz - pad * 2 - (y1 - y0)) / 2));
      return o.toDataURL('image/png'); };
    const used = new Set(W.VID.concat(['rex']));
    for (const v of W.VAC.filter(v => used.has(v.id))) {
      const R = v.boss ? 54 : v.elite ? 52 : 44;
      out['v-' + v.id] = pic(400, 400, g => { const o = { x: 200, y: 220, hop: 0, sx: 1, sy: 1, ph: 0 }; W.drawVacuus(g, o, v.id, R, 1.3, {}); });
    }
    // Bodenlicht weglassen: auf transparentem Hintergrund ergibt es sichtbare Kästen
    { const z = document.createElement('canvas'); z.width = z.height = 1; W.SP.auraA = W.SP.auraD = { c: z }; }
    for (const [kind, L] of [['neutral', 0], ['angel', 1], ['angel', 2], ['angel', 3], ['demon', 1], ['demon', 2], ['demon', 3]]) {
      out['b-' + kind + L] = pic(400, 400, g => { const o = W.newInst(kind, L, 200, 220); o.ph = 0; o.blinkIn = 9; W.drawInst(g, o, 46, 1.3); });
    }
    return out;
  });
  await browser.close();
  if (errs.length) console.warn('Hinweis, Fehler beim Laden des Spiels:', errs.join(' | '));

  fs.mkdirSync(IMG, { recursive: true });
  for (const [k, uri] of Object.entries(shots)) fs.writeFileSync(path.join(IMG, k + '.png'), Buffer.from(uri.split(',')[1], 'base64'));
  data.meta = { title, built: new Date().toISOString().slice(0, 10) };
  fs.writeFileSync(path.join(OUT, 'data.js'), '/* automatisch erzeugt von wiki/build.js aus index.html – nicht von Hand ändern */\nwindow.WIKI = ' + JSON.stringify(data) + ';\n');
  console.log(`data.js: ${data.weapons.length} Waffen, ${data.items.length} Gegenstände, ${data.orders.length} Orden, ${data.enemies.length} Gegner · ${Object.keys(shots).length} Porträts`);
})().catch(e => { console.error(e.message || e); process.exit(1); });
