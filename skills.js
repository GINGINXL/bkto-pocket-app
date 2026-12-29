/* BKTO-HQ skills: full-screen, over-the-top cut-ins. Data and triggers live here; index.html calls Skills.cast(who, i, auto).
   Drawn on a 2px pixel grid. One flash per cast at most (no strobing). Tap anywhere to skip a manual cast. */
(function () {
  'use strict';
  const rn = (i) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const clamp = (x) => Math.max(0, Math.min(1, x)), out = (x) => 1 - Math.pow(1 - clamp(x), 3), TAU = Math.PI * 2;
  const COL = {tm: ['#7fe3ff', '#e5b454', '#10303d'], tr: ['#ff5a4d', '#ffd24a', '#40131a'], sp: ['#3fe0c5', '#ff9a3d', '#0c3833'], m46: ['#ffd24a', '#ff9a3d', '#3c2a0a'], cl: ['#ff5fa2', '#b9a3e6', '#2c1238']};
  const CH = {tm: 't1', tr: 'r1', sp: 'h4', m46: 't1', cl: 'c1'};

  /* ---------- drawing kit; k = {g, R, W, H, X, Y(centre of the character), q(0..1 after impact), t(seconds)} ---------- */
  const ring = (k, x, y, r, col, w) => { if (r <= 0) return; const n = Math.ceil(r * 3); for (let i = 0; i < n; i++) k.R(x + Math.cos(i / n * TAU) * r, y + Math.sin(i / n * TAU) * r, w || 2, w || 2, col); };
  const line = (k, x0, y0, x1, y1, col, w) => { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))); for (let i = 0; i <= n; i++) k.R(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, w || 1, w || 1, col); };
  const disc = (k, x, y, r, col) => { for (let j = -Math.floor(r); j <= r; j += 2) { const w = Math.sqrt(Math.max(0, r * r - j * j)); k.R(x - w, y + j, w * 2, 2, col); } };
  const alpha = (k, a, f) => { k.g.globalAlpha = clamp(a); f(); k.g.globalAlpha = 1; };
  const rays = (k, col, n, spin, a) => alpha(k, a, () => { k.g.fillStyle = col; for (let i = 0; i < n; i++) { const b = i / n * TAU + spin; k.g.beginPath(); k.g.moveTo(k.X, k.Y); k.g.lineTo(k.X + Math.cos(b) * 520, k.Y + Math.sin(b) * 520); k.g.lineTo(k.X + Math.cos(b + 2.6 / n) * 520, k.Y + Math.sin(b + 2.6 / n) * 520); k.g.fill(); } });
  const coin = (k, x, y, f, s) => { const w = [10, 7, 3, 7][((f % 4) + 4) % 4] * (s || 1), h = 10 * (s || 1); k.R(x - w / 2 - 1, y - 1, w + 2, h + 2, '#6b4310'); k.R(x - w / 2, y, w, h, '#ffd24a'); if (w > 5) k.R(x - w / 2 + 2, y + 2, 2, h - 4, '#fff6c8'); };
  const card = (k, x, y, i, s) => { const w = 12 * (s || 1), h = 17 * (s || 1), red = i % 2; k.R(x - 1, y - 1, w + 2, h + 2, '#1b1930'); k.R(x, y, w, h, '#fffdf2'); k.R(x + w / 2 - 2, y + h / 2 - 3, 4, 4, red ? '#e0353f' : '#1b1930'); k.R(x + w / 2 - 1, y + h / 2 + 1, 2, 2, red ? '#e0353f' : '#1b1930'); };
  const map = (k, m, x, y, s, pal) => m.forEach((r, j) => [...r].forEach((c, i) => { if (pal[c]) k.R(x + i * s, y + j * s, s, s, pal[c]); }));
  const fly = (i, q, sp, grav) => { const a = rn(i) * TAU, v = (.35 + rn(i + 90)) * sp; return [Math.cos(a) * v * q, Math.sin(a) * v * q + grav * q * q]; };
  const zed = (k, x, y, s, col) => { k.R(x, y, 5 * s, s, col); for (let i = 1; i < 4; i++) k.R(x + (4 - i) * s, y + i * s, s, s, col); k.R(x, y + 4 * s, 5 * s, s, col); };
  const SHORTS = ["wwwwwwwwwwwwww", "wkwwkwwkwwkwwk", "rrrrrrrrrrrrrr", "rrrrrrrrrrrrrr", "rrrwrrrrrrwrrr", "rrrrrrwrrrrrrr", "rrrrrrrrrrrrrr", "rwrrrr..rrrrwr", "rrrrrr..rrrrrr", "rrrwr....rwrrr", "rrrrr....rrrrr", "wwwww....wwwww"];
  const HEN = ["....rr.r....", "...rrrrr....", "...wwww.....", "..wwkwww....", "oowwwwww....", ".rwwwwww...w", ".rrwwwwwwwww", "...wwwwwwwww", "...wwwwwwww.", "....wwwwww..", "......oo....", "......oo....", "......oo....", ".....ooo...."];
  const CROWN = ["g..g..g..g", "gg.gg.gg.g", "gggggggggg", "grggpggrgg", "gggggggggg", "oooooooooo"];
  const wok = (k, x, y, rot, s) => { const g = k.g; g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); const r = (a, b, c, d, e) => { g.fillStyle = e; g.fillRect(a, b, c, d); }; r(24, -7, 34, 7, '#8a5a3a'); r(52, -8, 8, 9, '#5c3a26'); r(-28, -9, 56, 6, '#6a738c'); r(-26, -3, 52, 7, '#2b2d45'); r(-22, 4, 44, 6, '#2b2d45'); r(-15, 10, 30, 5, '#1a1b2e'); r(-20, -1, 10, 3, '#8f98ae'); g.restore(); };
  const table = (k, x, y, rot, s) => { const g = k.g; g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); const r = (a, b, c, d, e) => { g.fillStyle = e; g.fillRect(a, b, c, d); }; r(-42, -9, 84, 18, '#5c2a14'); r(-39, -7, 78, 13, '#2c8a4b'); r(-34, -5, 68, 2, '#4fb873'); r(-34, 9, 7, 26, '#7a3d1e'); r(27, 9, 7, 26, '#7a3d1e'); g.restore(); };

  /* ---------- 16 skills: name, punchline, trigger text, behind / front effects, pose [dx, dy, flip] ---------- */
  const SK = {
    tm: [
      {n: '時間暫停', s: '錢先進來，世界再動', w: '賺錢時',
        b(k) { rays(k, '#7fe3ff', 14, .1, .2); const y = k.Y - 14; disc(k, k.X, y, 90 * out(k.q * 4), '#f4efdc'); ring(k, k.X, y, 90 * out(k.q * 4), '#e5b454', 5); for (let i = 0; i < 12; i++) k.R(k.X + Math.sin(i / 12 * TAU) * 78 - 2, y - Math.cos(i / 12 * TAU) * 78 - 2, 5, 5, '#2b393e'); const a = Math.min(k.q, .38) * 46; line(k, k.X, y, k.X + Math.sin(a) * 66, y - Math.cos(a) * 66, '#c8352f', 4); line(k, k.X, y, k.X + Math.sin(a / 12) * 44, y - Math.cos(a / 12) * 44, '#10171a', 5); },
        f(k) { for (let i = 0; i < 24; i++) { const [x, y] = fly(i, Math.min(k.q, .38) * 1.5, 190, 0); coin(k, k.X + x, k.Y + y, k.q < .38 ? Math.floor(k.t * 16) + i : 0, 1.3); } if (k.q > .38) { ring(k, k.X, k.Y, (k.q - .38) * 420, '#ffffff', 3); ring(k, k.X, k.Y, (k.q - .46) * 420, '#7fe3ff', 2); } }},
      {n: '宇宙大倒帶', s: '剛剛那筆，我沒看到', w: '賠錢時',
        b(k) { for (let i = 0; i < 8; i++) ring(k, k.X, k.Y, 230 * (1 - ((k.t * .8 + i / 8) % 1)), i % 2 ? '#7fe3ff' : '#e5b454', 3); for (let i = 5; i > 0; i--) alpha(k, .5 - i * .08, () => k.actor(i * 20 * (1 - k.q), 0)); },
        f(k) { for (let c = 0; c < 6; c++) { const x = k.W - ((k.t * 190 + c * 46) % (k.W + 60)), y = k.Y + 78; for (let i = 0; i < 15; i++) { const h = i; k.R(x + i, y - h, 2, h * 2 + 1, c % 2 ? '#7fe3ff' : '#ffffff'); } } for (let i = 0; i < 18; i++) { const y = rn(i) * k.H; k.R(k.W - ((k.t * (260 + rn(i + 7) * 300) + rn(i + 3) * 400) % (k.W + 80)), y, 40, 1, '#bfefff'); } },
        p: (k) => [Math.round(26 * (1 - k.q)) - 10, 0, 1]},
      {n: '零點六秒斬', s: '你眨眼，我收工', w: '賺錢標的變多時',
        b(k) { rays(k, '#bfefff', 20, k.t * .5, .16); for (let i = 1; i < 5; i++) alpha(k, .42 - i * .08, () => k.actor(Math.sin(k.t * 15 - i * .5) * 62, 0)); },
        f(k) { for (let i = 0; i < 10; i++) { const u = (k.q - i * .055) * 6; if (u < 0 || u > 2.6) continue; const y = k.Y - 100 + rn(i) * 200, d = (rn(i + 5) - .5) * 220, e = out(u), w = u < 1 ? 7 : 7 - (u - 1) * 4; line(k, -10, y - d, -10 + (k.W + 20) * e, y - d + 2 * d * e, i % 2 ? '#ffffff' : '#7fe3ff', Math.max(1, w)); } if (k.q > .62) { const e = out((k.q - .62) * 6); line(k, k.X - 95 * e, k.Y - 95 * e, k.X + 95 * e, k.Y + 95 * e, '#ffd24a', 9); line(k, k.X + 95 * e, k.Y - 95 * e, k.X - 95 * e, k.Y + 95 * e, '#ffd24a', 9); } },
        p: (k) => [k.q < .55 ? Math.round(Math.sin(k.t * 15) * 62) : 0, 0, Math.sin(k.t * 15) < 0 ? 1 : 0]},
      {n: '加班大結界', s: '全宇宙不准下班', w: '太久沒成交時',
        b(k) { for (let i = 0; i < 7; i++) alpha(k, .22 + .12 * Math.sin(k.t * 4 + i), () => k.R(i * 30 - 4, 0, 17, k.H * out(k.q * 3), i % 2 ? '#7fe3ff' : '#e5b454')); for (let i = 0; i < 5; i++) ring(k, k.X, k.Y + 6, (60 + i * 15) * out(k.q * 3), i % 2 ? '#7fe3ff' : '#ffffff', 2); },
        f(k) { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + k.t * 1.8, x = k.X + Math.cos(a) * 82, y = k.Y + 20 + Math.sin(a) * 30; disc(k, x, y, 10, '#e5b454'); disc(k, x, y, 7, '#fffdf2'); line(k, x, y, x, y - 5, '#10171a', 1); line(k, x, y, x + 4, y, '#c8352f', 1); } },
        p: (k) => [0, -Math.round(10 * out(k.q * 3) + Math.sin(k.t * 4) * 3), 0]}],
    tr: [
      {n: '驚天大翻桌', s: '桌子我賠，盤我要贏', w: '押中翻盤時',
        b(k) { rays(k, '#ff5a4d', 16, k.t * .7, .32); rays(k, '#ffd24a', 16, k.t * .7 + .2, .22); ring(k, k.X, k.Y + 60, k.q * 330, '#ffffff', 4); },
        f(k) { for (let i = 0; i < 34; i++) { const [x, y] = fly(i, k.q * 1.5, 230, 190); i % 3 ? card(k, k.X + x, k.Y + 30 + y, i, 1.2) : coin(k, k.X + x, k.Y + 30 + y, Math.floor(k.t * 14) + i, 1.4); } const e = k.q; table(k, k.X + Math.sin(e * 5) * 34, k.Y + 62 - Math.sin(e * Math.PI * .86) * 215, e * 15, 1.25 + Math.sin(e * Math.PI) * .9); },
        p: (k) => [0, k.q < .3 ? -12 : 0, 0]},
      {n: '底褲護體', s: '輸到只剩氣勢，氣勢還在漲', w: '下注沒中時',
        b(k) { for (let i = 0; i < 46; i++) { const u = (k.t * (1 + rn(i)) + rn(i + 4)) % 1, x = k.X + (rn(i + 9) - .5) * 130 * (1 - u * .6), r = 13 * (1 - u) + 2; disc(k, x, k.Y + 66 - u * 135, r, ['#ff5a4d', '#ff9a3d', '#ffd24a'][i % 3]); } },
        f(k) { const e = out(k.q * 3), s = 7, y = k.Y - 176 + e * 34 + Math.sin(k.t * 5) * 5; ring(k, k.X, y + 36, 58 + Math.sin(k.t * 6) * 5, '#ffd24a', 3); map(k, SHORTS, k.X - 49, y - 3, s, {w: '#fffdf2', r: '#e0353f', k: '#c9c2b0'}); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + k.t; line(k, k.X + Math.cos(a) * 68, y + 36 + Math.sin(a) * 60, k.X + Math.cos(a) * 82, y + 36 + Math.sin(a) * 74, '#fff6c8', 3); } },
        p: (k) => [Math.round(Math.sin(k.t * 40) * 2), 0, 0]},
      {n: '空氣梭哈', s: '全押了，可惜沒按到', w: '沒買到時',
        b(k) { rays(k, '#ffd24a', 12, -k.t * .5, .18); },
        f(k) { for (let i = 0; i < 44; i++) { const u = k.q * 1.9 - rn(i) * .8; if (u < 0) continue; const x = rn(i + 20) * k.W, y = -20 + u * 420, fl = k.Y + 40 + rn(i + 8) * 50; if (y < fl) coin(k, x, y, Math.floor(k.t * 14) + i, 1.4); else { const z = (y - fl) / 60; if (z < 1) alpha(k, 1 - z, () => { ring(k, x, fl, 4 + z * 16, '#e9ece6', 2); }); } } if (k.q > .68) for (let i = 0; i < 3; i++) { const a = k.t * 5 + i * 2, x = k.X + Math.cos(a) * 44, y = k.Y - 62 + Math.sin(a * 1.7) * 14; k.R(x, y, 4, 3, '#0c1214'); k.R(x - 2, y - 2, 3, 2, '#dfe6e6'); k.R(x + 3, y - 2, 3, 2, '#dfe6e6'); } },
        p: (k) => [0, k.q > .68 ? 5 : -Math.round(Math.abs(Math.sin(k.t * 9)) * 10), 0]},
      {n: '天女散牌', s: '五十二張，全是我的人', w: '每盤結算時',
        b(k) { rays(k, '#ff5a4d', 10, k.t, .2); for (let i = 0; i < 52; i += 2) k.sp(i); },
        f(k) { for (let i = 1; i < 52; i += 2) k.sp(i); },
        p: (k) => [0, -Math.round(Math.sin(k.q * Math.PI) * 26), Math.floor(k.t * 9) % 2]}],
    sp: [
      {n: '八百倍鏡', s: '差一毛，我都看得到', w: '搶到價差時',
        b(k) { rays(k, '#3fe0c5', 8, .2, .16); },
        f(k) { const lock = k.q > .5, e = out(k.q * 2), x = k.X + Math.cos(k.t * 7) * 60 * (1 - e), y = k.Y - 20 + Math.sin(k.t * 9) * 80 * (1 - e), r = lock ? 72 - Math.sin(k.t * 14) * 2 : 118 - e * 40, g = k.g, c = lock ? '#ff4d3d' : '#3fe0c5'; g.fillStyle = 'rgba(2,8,8,.86)'; g.beginPath(); g.rect(0, 0, k.W, k.H); g.arc(x, y, r, 0, TAU, true); g.fill('evenodd'); ring(k, x, y, r, c, 5); ring(k, x, y, r * .45, c, 2); line(k, x - r, y, x - 14, y, c, 2); line(k, x + 14, y, x + r, y, c, 2); line(k, x, y - r, x, y - 14, c, 2); line(k, x, y + 14, x, y + r, c, 2); if (lock) [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const u = 34 + Math.max(0, .62 - k.q) * 500; k.R(x + a * u - (a > 0 ? 16 : 0), y + b * u, 18, 4, '#ffd24a'); k.R(x + a * u, y + b * u - (b > 0 ? 16 : 0), 4, 18, '#ffd24a'); }); }},
      {n: '穿雲一槍', s: '價差，給我縮回來', w: '平倉賺錢時',
        b(k) { const e = out(k.q * 1.5), d = 120 * (1 - e) + 3, w = (x) => Math.sin(x * .09 + k.t * 8) * 9 * (1 - e); for (let x = 0; x < k.W; x += 2) { k.R(x, k.Y - 20 - d + w(x), 3, 5, '#3fe0c5'); k.R(x, k.Y - 20 + d - w(x), 3, 5, '#ff9a3d'); } },
        f(k) { const h = 34 * Math.sin(clamp(k.q * 1.6) * Math.PI); if (h > 0) { k.R(0, k.Y - 20 - h, k.W, h * 2, '#3fe0c5'); k.R(0, k.Y - 20 - h * .6, k.W, h * 1.2, '#dffff8'); k.R(0, k.Y - 20 - h * .3, k.W, h * .6, '#ffffff'); } if (k.q > .5) { const u = (k.q - .5) * 2; for (let i = 0; i < 40; i++) { const [x, y] = fly(i, out(u), 210, 40 * u); k.R(k.X + x, k.Y - 20 + y, 6, 6, i % 2 ? '#3fe0c5' : '#ff9a3d'); } ring(k, k.X, k.Y - 20, u * 260, '#ffffff', 5); } },
        p: (k) => [-Math.round(30 * Math.sin(clamp(k.q * 2) * Math.PI)), 0, 0]},
      {n: '金雞獨立', s: '剩一隻腳，照樣很帥', w: '只成交一邊時',
        b(k) { rays(k, '#ffd24a', 18, k.t * .6, .34); map(k, HEN, k.X - 84, k.Y - 150 - Math.abs(Math.sin(k.t * 6)) * 14, 14, {w: '#fffdf2', r: '#e0353f', o: '#ff9a3d', k: '#10171a'}); },
        f(k) { for (let i = 0; i < 26; i++) { const u = (k.t * .6 + rn(i)) % 1, x = rn(i + 6) * k.W + Math.sin(k.t * 4 + i) * 10, y = u * (k.H + 20) - 10; k.R(x, y, 9, 3, '#fffdf2'); k.R(x + 3, y - 2, 6, 2, '#dfe6e6'); } const j = Math.abs(Math.sin(k.t * 6)); if (j < .3) ring(k, k.X, k.Y + 62, 30 + (.3 - j) * 90, '#fff6c8', 3); },
        p: (k) => [Math.round(Math.sin(k.t * 3) * 14), -Math.round(Math.abs(Math.sin(k.t * 6)) * 30), Math.sin(k.t * 3) < 0 ? 1 : 0]},
      {n: '睡夢狙擊', s: '收盤了，夢裡繼續開槍', w: '獵人沒回應時',
        b(k) { disc(k, k.X, k.Y - 40, 92 * out(k.q * 3), '#fff1c2'); disc(k, k.X + 34, k.Y - 58, 74 * out(k.q * 3), '#1c3f46'); for (let i = 0; i < 40; i++) k.R(rn(i) * k.W, rn(i + 60) * k.H * .7, 2, 2, Math.sin(k.t * 3 + i) > 0 ? '#ffffff' : '#7fa3b0'); },
        f(k) { for (let i = 0; i < 9; i++) { const u = (k.t * .7 + i / 9) % 1, x = k.X + 14 + Math.sin(i * 2 + u * 5) * 50, y = k.Y - 40 - u * 190; zed(k, x, y, 1.5 + u * 6, i % 2 ? '#3fe0c5' : '#ffffff'); } for (let i = 0; i < 5; i++) { const u = (k.t * 1.7 + i / 5) % 1; k.R(k.X + 20 + u * 150, k.Y - 6 + i * 9, 26, 5, '#ff9a3d'); k.R(k.X + 40 + u * 150, k.Y - 6 + i * 9, 8, 5, '#fff6c8'); } },
        p: (k) => [0, Math.round(Math.sin(k.t * 2.4) * 5) + 5, 0]}],
    cl: [
      {n: '億萬分身大遊行', s: '全部都是我，帳單也是', w: '多一組贏錢時',
        b(k) { rays(k, '#ff5fa2', 18, k.t * .5, .26); for (let r = 6; r >= 1; r--) for (let i = -r; i <= r; i++) { const id = r * 20 + i + 9, u = k.q * 2.2 - r * .16 - rn(id) * .2; if (u < 0) continue; const s = 1.9 - r * .2, x = k.X + i * (31 - r * 1.5), y = k.Y + 66 - r * 27 - Math.abs(Math.sin(k.t * 8 + r + i * .4)) * 9; if (u < .16) disc(k, x, y - 18, 15, '#e4e8f2'); else k.mini(x, y, s, 0, (i + r) % 2); } },
        f(k) { for (let i = 0; i < 30; i++) { const u = (k.t * .7 + rn(i)) % 1; k.R(rn(i + 40) * k.W + Math.sin(k.t * 5 + i) * 8, u * k.H, 5, 8, ['#ff5fa2', '#ffd24a', '#b9a3e6'][i % 3]); } },
        p: (k) => [0, -Math.round(Math.abs(Math.sin(k.t * 8)) * 16), 0]},
      {n: '甩鍋給本尊', s: '輸的是他，我只是影印的', w: '少一組贏錢時',
        b(k) { rays(k, '#b9a3e6', 10, .3, .16); const hit = k.q > .42, u = (k.q - .42) * 2; if (!hit) k.mini(k.X + 62, k.Y + 66, 3, 0, 1); else k.mini(k.X + 62 + u * 70, k.Y + 10 - Math.sin(u * 2) * 130, 3, u * 13, 1); },
        f(k) { const e = clamp(k.q / .42), x = k.X - 34 + e * 92, y = k.Y - 10 - Math.sin(e * Math.PI) * 120; if (e < 1) wok(k, x, y, e * 16, 1.5); else { const u = (k.q - .42) * 1.7; wok(k, k.X + 58 - u * 60, k.Y - 20 + u * u * 330 - Math.sin(u * 3) * 60, 16 + u * 12, 1.5); ring(k, k.X + 60, k.Y - 6, u * 240, '#ffffff', 4); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, r = 20 + out(u * 2) * 90; line(k, k.X + 60 + Math.cos(a) * r, k.Y - 6 + Math.sin(a) * r, k.X + 60 + Math.cos(a) * (r + 22), k.Y - 6 + Math.sin(a) * (r + 22), i % 2 ? '#ffd24a' : '#ff5fa2', 4); } } },
        p: (k) => [-46 + (k.q < .12 ? Math.round(k.q * 120) : 0), 0, 0]},
      {n: '超越原版', s: '抱歉，正版是我', w: '第一名換人時',
        b(k) { rays(k, '#ffd24a', 22, k.t * .6, .36); rays(k, '#ff5fa2', 11, -k.t * .4, .3); for (let i = 0; i < 22; i++) { const [x, y] = fly(i, out(k.q * 1.4), 210, 60 * k.q), X = k.X + x, Y = k.Y - 10 + y; k.R(X - 10, Y - 13, 22, 27, '#0a0912'); k.R(X - 9, Y - 12, 20, 25, '#fffdf2'); k.mini(X + 1, Y + 13, .62, 0, i % 2); } },
        f(k) { const e = clamp(k.q * 2.6), y = k.Y - 330 + e * e * 262 + (e === 1 ? Math.sin(k.t * 6) * 2 : 0); map(k, CROWN, k.X - 35, y, 7, {g: '#ffd24a', o: '#b98a1c', r: '#e0353f', p: '#ff5fa2'}); if (e === 1) { const u = k.q - .385; ring(k, k.X, y + 20, u * 420, '#fff6c8', 4); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 70 + rn(i) * 50, s = 2 + Math.abs(Math.sin(k.t * 6 + i)) * 8; line(k, k.X + Math.cos(a) * r - s, y + Math.sin(a) * r, k.X + Math.cos(a) * r + s, y + Math.sin(a) * r, '#ffffff', 2); line(k, k.X + Math.cos(a) * r, y + Math.sin(a) * r - s, k.X + Math.cos(a) * r, y + Math.sin(a) * r + s, '#ffffff', 2); } } const w = (k.t * 1.3) % 1; alpha(k, .5, () => k.R(0, k.H * w, k.W, 8, '#ff5fa2')); alpha(k, .2, () => k.R(0, k.H * w - 26, k.W, 26, '#ff5fa2')); }},
      {n: '分身集體罷工', s: '一個喊累，全部請假', w: '有程式沒更新時',
        b(k) { for (let i = 0; i < 15; i++) { const u = clamp(k.q * 3 - i * .11), x = k.X - 78 + (i % 5) * 39, y = k.Y - 58 + Math.floor(i / 5) * 40; k.mini(x, y, 1.7, -u * u * 1.57, 1); if (u === 1) { const v = (k.t * .8 + rn(i)) % 1; zed(k, x - 16 + v * 12, y - 26 - v * 40, 1 + v * 1.6, i % 2 ? '#ff9cc6' : '#e4e8f2'); } } },
        f(k) { const a = Math.sin(k.t * 7) * .16, g = k.g, e = out(k.q * 3); g.save(); g.translate(k.X + 34, k.Y + 50); g.rotate(a); g.scale(e, e); const r = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); }; r(-3, -100, 6, 110, '#8a5a3a'); r(-46, -156, 92, 62, '#0a0912'); r(-43, -153, 86, 56, '#fffdf2'); for (let i = 0; i < 40; i++) { r(-20 + i, -145 + i, 7, 5, '#e0353f'); r(20 - i, -145 + i, 7, 5, '#e0353f'); } g.restore(); },
        p: (k) => [Math.round(Math.sin(k.t * 7) * 3), 0, 0]}],
    m46: [
      {n: '黃金大噴泉', s: '一鏟下去，回不去了', w: '真錢賺錢時',
        b(k) { rays(k, '#ffd24a', 20, k.t * .4, .32); const w = 48 + Math.sin(k.t * 16) * 7, h = k.H * out(k.q * 3); k.R(k.X - w / 2 - 6, k.Y + 70 - h, w + 12, h, '#b5701a'); k.R(k.X - w / 2, k.Y + 70 - h, w, h, '#ffd24a'); k.R(k.X - w / 5, k.Y + 70 - h, w / 2.5, h, '#fff6c8'); },
        f(k) { for (let i = 0; i < 70; i++) { const u = (k.t * .8 + rn(i)) % 1; if (k.q < u * .3) continue; const a = (rn(i + 30) - .5) * 260; coin(k, k.X + a * u, k.Y + 40 - Math.sin(u * Math.PI) * (130 + rn(i + 12) * 150) + u * 60, Math.floor(k.t * 14) + i, 1 + rn(i + 2)); } },
        p: (k) => [0, -Math.round(34 * out(k.q * 3) + Math.sin(k.t * 7) * 6), 0]},
      {n: '挖到石頭', s: '沒關係，當作健身', w: '真錢賠錢時',
        b(k) { for (let i = 0; i < 16; i++) k.R(rn(i) * k.W, (k.t * 320 + rn(i + 5) * 500) % k.H, 2, 34, '#64757a'); },
        f(k) { for (let i = 0; i < 24; i++) { const u = k.q * 2.1 - rn(i) * .9; if (u < 0) continue; const x = rn(i + 11) * k.W, r = 7 + rn(i + 3) * 12, fl = k.Y + 66 - r; let y = -30 + u * u * 520; if (y > fl) { const z = (y - fl) / 220; y = fl - Math.abs(Math.sin(z * 5)) * 34 * Math.max(0, 1 - z); } disc(k, x, y, r, '#4f5b5f'); disc(k, x - r * .2, y - r * .2, r * .7, '#8b9a9e'); } const e = clamp(k.q * 2.4), y = -60 + e * e * (k.Y - 36); disc(k, k.X, y, 40, '#4f5b5f'); disc(k, k.X - 6, y - 7, 30, '#98a7aa'); k.R(k.X - 14, y - 6, 8, 4, '#10171a'); k.R(k.X + 6, y - 6, 8, 4, '#10171a'); k.R(k.X - 8, y + 8, 16, 3, '#10171a'); },
        p: (k) => [0, k.q > .42 ? 22 : 0, 0]},
      {n: '滅世大爆破', s: '四十六金，炸出四百六十億', w: '開始下真單時',
        b(k) { const e = out(k.q * 1.6); [[150, '#7a2a12'], [122, '#ff5a2d'], [94, '#ff9a3d'], [64, '#ffd24a'], [34, '#fff6c8']].forEach(([r, c], i) => { for (let j = 0; j < 7; j++) { const a = j / 7 * TAU + i; disc(k, k.X + Math.cos(a) * r * .42 * e, k.Y - 10 + Math.sin(a) * r * .42 * e, r * .62 * e * (1 - Math.max(0, k.q - .55) * 1.3), c); } }); },
        f(k) { const u = out(k.q); for (let i = 0; i < 70; i++) { const [x, y] = fly(i, u, 290, 120 * k.q); i % 3 ? k.R(k.X + x, k.Y + y, 7, 7, ['#6d6257', '#ffd24a', '#ff9a3d'][i % 3]) : coin(k, k.X + x, k.Y + y, Math.floor(k.t * 14) + i, 1.5); } [0, .12, .26].forEach((d) => ring(k, k.X, k.Y, (k.q - d) * 420, '#ffffff', 5)); if (k.q > .35) for (let i = 0; i < 16; i++) alpha(k, .7 - k.q * .6, () => disc(k, k.X + (rn(i) - .5) * 170, k.Y + 60 - (k.q - .35) * 260 * (.4 + rn(i + 9)), 22, '#59646a')); },
        p: (k) => [Math.round((rn(Math.floor(k.t * 20)) - .5) * 8), k.q < .5 ? -Math.round(k.q * 60) : -Math.round((1 - k.q) * 60), 0]},
      {n: '礦坑大停電', s: '老闆，電費繳了嗎', w: '真錢斷線或停機時',
        b() {},
        f(k) { const g = k.g, a = Math.sin(k.t * 1.6) * .8 - 1.5, on = !(k.q > .3 && k.q < .38), x = k.X, y = k.Y - 42; g.fillStyle = 'rgba(0,0,0,.93)'; g.beginPath(); g.rect(0, 0, k.W, k.H); if (on) { g.moveTo(x, y); g.arc(x, y, 300, a - .36, a + .36); g.closePath(); g.moveTo(x + 40, y + 12); g.arc(x, y + 12, 40, 0, TAU); } g.fill('evenodd'); if (on) { alpha(k, .2, () => { g.fillStyle = '#ffd24a'; g.beginPath(); g.moveTo(x, y); g.arc(x, y, 300, a - .36, a + .36); g.fill(); }); disc(k, x, y, 6, '#fff6c8'); } for (let i = 0; i < 11; i++) { const ex = 14 + rn(i) * (k.W - 40), ey = 60 + rn(i + 40) * (k.H - 130); if (Math.abs(ex - x) < 46 && Math.abs(ey - y) < 90) continue; if ((k.t + rn(i) * 3) % 1.6 > .16) { k.R(ex, ey, 7, 7, '#ffd24a'); k.R(ex + 13, ey, 7, 7, '#ffd24a'); k.R(ex + 3, ey + 2, 3, 4, '#000'); k.R(ex + 16, ey + 2, 3, 4, '#000'); } } },
        p: (k) => [Math.round(Math.sin(k.t * 34) * 2), 0, 0]}]};

  /* ---------- player ---------- */
  const DUR = 3000, HIT = .2; let act = null, raf = 0; const SPR = {};
  function stop() { if (!act) return; cancelAnimationFrame(raf); act.el.remove(); const d = act.done; act = null; if (d) d(); }
  function frame(now) {
    if (!act) return; const a = act, el = now - a.t0; if (el >= DUR) { stop(); return; }
    raf = requestAnimationFrame(frame); if (now - a.last < 38) return; a.last = now;          // about 25 pictures a second
    const g = a.c.getContext('2d'), W = a.c.width, H = a.c.height, p = el / DUR, q = clamp((p - HIT) / (1 - HIT)), col = COL[a.who], X = W / 2, Y = Math.round(H * .6);
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.imageSmoothingEnabled = false;
    const fade = Math.min(1, p * 9, (1 - p) * 9); g.globalAlpha = fade; a.txt.style.opacity = fade;
    const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); };
    R(0, 0, W, H, '#070c0e'); g.globalAlpha = 1; if (fade < 1) g.globalAlpha = fade;
    if (p > HIT) { const m = 11 * Math.pow(1 - q, 3) + (q < .5 ? 1.5 : 0); g.translate(Math.round((rn(Math.floor(now / 38)) - .5) * m * 2), Math.round((rn(Math.floor(now / 38) + 9) - .5) * m * 2)); }
    const k = {g, R, W, H, X, Y, q, t: el / 1000};
    const pic = SPR[a.who] || (SPR[a.who] = window.BKTO_CHARS.render(CH[a.who], 1));
    k.actor = (dx, dy, fl) => { g.save(); g.translate(X + dx, Y + 66 + dy); if (fl) g.scale(-1, 1); g.drawImage(pic, -48, -120, 96, 120); g.restore(); };
    k.mini = (x, y, s, rot, tint) => {                      // small copy standing on (x, y)
      let im = pic; if (tint) { im = SPR['~' + a.who]; if (!im) { im = document.createElement('canvas'); im.width = 32; im.height = 40; const h = im.getContext('2d'); h.drawImage(pic, 0, 0); h.globalCompositeOperation = 'source-atop'; h.fillStyle = 'rgba(138,111,192,.5)'; h.fillRect(0, 0, 32, 40); SPR['~' + a.who] = im; } }
      g.save(); g.translate(x, y - (rot ? 20 * s : 0)); if (rot) g.rotate(rot); g.drawImage(im, -16 * s, (rot ? -20 : -40) * s, 32 * s, 40 * s); g.restore(); };
    k.sp = (i) => { const u = out(q * 1.4), b = i * .62 + k.t * 2.6, r = (18 + i * 2.7) * u; card(k, X + Math.cos(b) * r - 7, Y - 10 + Math.sin(b) * r * 1.25 - 10, i, 1.15); };
    if (p < HIT) {                                         // charge: speed lines pull in, the character drops into place
      const u = p / HIT; for (let i = 0; i < 46; i++) { const b = rn(i) * TAU, r = 260 * (1 - ((u * 1.6 + rn(i + 5)) % 1)); line(k, X + Math.cos(b) * r, Y + Math.sin(b) * r, X + Math.cos(b) * (r + 30), Y + Math.sin(b) * (r + 30), i % 2 ? col[0] : col[1], 2); }
      k.actor(0, Math.round(-H * Math.pow(1 - u, 2)));
    } else {
      const s = a.sk; s.b(k); const [dx, dy, fl] = s.p ? s.p(k) : [0, 0, 0]; k.actor(dx, dy, fl); s.f(k);
      if (q < .1) { g.globalAlpha = .75 * (1 - q * 10); R(-20, -20, W + 40, H + 40, '#ffffff'); g.globalAlpha = 1; }
      if (!a.txt.classList.contains('in')) a.txt.classList.add('in');
    }
  }
  function cast(who, i, auto, still, done) {
    stop(); const sk = SK[who][i], host = document.getElementById('app'), el = document.createElement('div'), c = document.createElement('canvas');
    el.className = 'ult' + (auto ? ' auto' : ''); el.style.setProperty('--a', COL[who][0]); el.style.setProperty('--b', COL[who][1]); el.style.setProperty('--d', COL[who][2]);
    c.width = Math.ceil(host.clientWidth / 2); c.height = Math.ceil(host.clientHeight / 2);
    const t = document.createElement('div'); t.className = 'shout'; t.innerHTML = `<div class="nm" style="--n:${sk.n.length}">${sk.n}</div><div class="pl">${sk.s}</div>`;
    el.append(c, t); el.onclick = stop; host.append(el); act = {who, sk, el, c, txt: t, t0: performance.now(), last: 0, done};
    if (still) { t.classList.add('in'); el.classList.add('flat'); setTimeout(() => { if (act && act.el === el) stop(); }, 1600); } else raf = requestAnimationFrame(frame);
  }
  window.Skills = {list: SK, cast, stop, busy: () => !!act};
})();
