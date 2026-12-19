/* BKTO POCKET building sprites. 80x72 drawing box (centre x=40, ground at y=72), same pixel scale as characters.js. */
(function () {
  const BW = 80, BH = 72, W = 84, H = 78, OX = 2, OY = 5, OUT = '#0a0912';
  const MAR = '#f6f1e4', M2 = '#d6cfbd', M3 = '#aea692', GOLD = '#f2c14e', GD2 = '#b98a1c', BLUE = '#2f6fb0', B2 = '#1f4d80',
        RED = '#c8352f', R2 = '#8f1f2a', WOOD = '#a06a44', W2 = '#7a4a2a', W3 = '#5c3a26', NAVY = '#1b1930', LIT = '#ffd24a', CREAM = '#f3e6c4';
  const SUIT = {
    spade: ["...1...", "..111..", ".11111.", "1111111", "11.1.11", "...1...", "..111.."],
    heart: [".11.11.", "1111111", "1111111", "1111111", ".11111.", "..111..", "...1..."],
    diamond: ["...1...", "..111..", ".11111.", "1111111", ".11111.", "..111..", "...1..."],
    club: ["..111..", "..111..", "11.1.11", "1111111", "11.1.11", "...1...", "..111.."] };

  function pen(g) {
    const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x) + OX, Math.round(y) + OY, Math.round(w), Math.round(h)); };
    const M = (x, y, w, h, c) => { R(x, y, w, h, c); R(BW - x - w, y, w, h, c); };
    const map = (m, x, y, c) => m.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === '1') R(x + i, y + j, 1, 1, c); }));
    const disc = (cx, cy, r0, r1, c) => { for (let y = Math.floor(cy - r1); y <= cy + r1; y++) for (let x = Math.floor(cx - r1); x <= cx + r1; x++) { const d = Math.hypot(x + .5 - cx, y + .5 - cy); if (d >= r0 && d < r1) R(x, y, 1, 1, c); } };
    const line = (x0, y0, x1, y1, c) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) R(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, 1, 1, c); };
    const clock = (cx, cy, r) => { disc(cx, cy, 0, r, GOLD); disc(cx, cy, 0, r - 1.4, '#fffdf2');
      [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([dx, dy]) => R(cx - .5 + dx * (r - 2.6), cy - .5 + dy * (r - 2.6), 1, 1, M3));
      line(cx - .5, cy - .5, cx - .5, cy - r + 2.5, OUT); line(cx - .5, cy - .5, cx + r * .45, cy + r * .2, RED); };
    const dice = (x, y, s) => { R(x, y, s, s, '#fffdf2'); R(x + 1, y + 1, 1, 1, OUT); R(x + s - 2, y + s - 2, 1, 1, OUT); R(x + (s >> 1) - (s % 2 ? 0 : .5), y + (s >> 1) - (s % 2 ? 0 : .5), 1, 1, RED); };
    return { R, M, map, disc, line, clock, dice };
  }
  function finish(g) {
    const im = g.getImageData(0, 0, W, H), d = im.data, a = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? 0 : d[(y * W + x) * 4 + 3];
    const edge = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!a(x, y) && (a(x + 1, y) || a(x - 1, y) || a(x, y + 1) || a(x, y - 1))) edge.push([x, y]);
    g.fillStyle = OUT; edge.forEach(([x, y]) => { if (y < OY + BH) g.fillRect(x, y, 1, 1); });
  }
  const steps = (p, n) => { for (let i = 0; i < n; i++) { const y = 72 - (n - i) * 4, x = 2 + (n - 1 - i) * 4; p.R(x, y, 80 - x * 2, 4, i % 2 ? M2 : MAR); p.R(x, y, 80 - x * 2, 1, '#ffffff'); p.R(x, y + 3, 80 - x * 2, 1, M3); } };

  const B = {};

  /* ================= 時神 ================= */
  B.ta = { who: 'tm', name: '白柱神殿', note: '希臘式大理石神殿，山牆嵌金鐘、兩側聖火', draw(p) {
    steps(p, 3);
    p.R(12, 28, 56, 32, '#e6dfce'); p.R(12, 28, 56, 2, M3);
    p.R(33, 38, 14, 22, '#33245a'); p.R(35, 36, 10, 2, '#33245a'); p.R(36, 42, 8, 18, '#5a3f8a'); p.R(39, 44, 2, 6, LIT); p.R(38, 46, 4, 2, LIT);
    [12, 25, 49, 62].forEach(x => { p.R(x, 28, 6, 30, MAR); p.R(x + 4, 28, 2, 30, M2); p.R(x + 2, 30, 1, 26, M2); p.R(x - 1, 26, 8, 2, MAR); p.R(x - 1, 58, 8, 2, MAR); p.R(x - 1, 27, 8, 1, M3); });
    p.R(8, 21, 64, 5, MAR); p.R(8, 24, 64, 1, GOLD); p.R(8, 25, 64, 1, M3);
    for (let i = 0; i < 15; i++) { p.R(10 + i * 2, 20 - i, 60 - i * 4, 1, '#e6dfce'); p.R(8 + i * 2, 20 - i, 4, 1, BLUE); p.R(68 - i * 2, 20 - i, 4, 1, B2); }
    p.R(38, 5, 4, 2, BLUE); p.clock(40, 14, 5.5);
    p.R(39, 0, 2, 5, GOLD); p.R(38, 1, 4, 2, GOLD); p.M(7, 17, 3, 4, GOLD);
    p.M(3, 54, 5, 2, GD2); p.M(4, 56, 3, 4, GD2); p.M(4, 49, 3, 5, '#ff9a3d'); p.M(5, 51, 1, 3, '#fff04a'); p.M(5, 47, 1, 2, '#ff9a3d');
  } };

  B.tb = { who: 'tm', name: '鐘樓聖堂', note: '中央高鐘塔配大鐘面，藍色尖頂、彩繪窗', draw(p) {
    p.R(6, 46, 68, 26, MAR); p.R(6, 68, 68, 4, M2); p.R(6, 46, 68, 1, GOLD);
    for (let i = 0; i < 8; i++) { p.R(4 + i, 45 - i, 72 - i * 2, 1, i % 3 === 2 ? B2 : BLUE); }
    [10, 19, 56, 65].forEach(x => { p.R(x, 53, 5, 11, '#9fd8f5'); p.R(x + 1, 51, 3, 2, '#9fd8f5'); p.R(x + 2, 51, 1, 13, MAR); p.R(x, 58, 5, 1, MAR); p.R(x, 64, 5, 1, M3); });
    p.R(27, 18, 26, 54, MAR); p.R(49, 18, 4, 54, M2); p.R(27, 18, 2, 54, '#ffffff');
    for (let i = 0; i < 12; i++) { p.R(26 + i, 17 - i, 28 - i * 2, 1, i % 4 === 3 ? B2 : BLUE); }
    p.R(39, 0, 2, 6, GOLD); p.R(38, 2, 4, 1, GOLD);
    p.R(27, 41, 26, 1, GOLD); p.R(27, 42, 26, 1, M3);
    p.clock(40, 30, 9.5);
    p.R(36, 45, 8, 9, '#7a3fb0'); p.R(37, 44, 6, 1, '#7a3fb0'); p.R(37, 46, 2, 3, '#39c6e8'); p.R(41, 46, 2, 3, LIT); p.R(37, 50, 2, 3, LIT); p.R(41, 50, 2, 3, '#ff6fa0'); p.R(40, 45, 1, 9, NAVY);
    p.R(33, 58, 14, 14, W3); p.R(35, 56, 10, 2, W3); p.R(34, 59, 6, 13, W2); p.R(41, 59, 5, 13, W2); p.R(39, 65, 1, 2, GOLD); p.R(41, 65, 1, 2, GOLD);
    p.R(30, 70, 20, 2, M2);
  } };

  B.tc = { who: 'tm', name: '沙漏穹頂殿', note: '兩根巨柱撐金藍穹頂，中間懸著大沙漏', draw(p) {
    p.R(4, 66, 72, 6, M2); p.R(4, 66, 72, 1, '#ffffff'); p.R(8, 61, 64, 5, MAR); p.R(8, 65, 64, 1, M3);
    for (let y = 0; y <= 16; y++) { const w = Math.round(31 * Math.sqrt(1 - Math.pow((16 - y) / 16.5, 2))); p.R(40 - w, 5 + y, w * 2, 1, y < 5 ? '#4a8fd0' : BLUE); }
    for (let y = 0; y <= 16; y++) { const w = Math.round(31 * Math.sqrt(1 - Math.pow((16 - y) / 16.5, 2))); [0, .42, .78].forEach(f => { const dx = Math.round(w * f); p.R(39 + dx, 5 + y, 2, 1, GOLD); p.R(39 - dx, 5 + y, 2, 1, GOLD); }); }
    p.R(39, 0, 2, 5, GOLD); p.R(38, 1, 4, 2, GOLD);
    p.R(7, 22, 66, 4, MAR); p.R(7, 22, 66, 1, GOLD); p.R(7, 25, 66, 1, M3);
    p.M(11, 26, 9, 35, MAR); p.M(17, 26, 3, 35, M2); p.M(13, 28, 1, 31, M2); p.M(10, 26, 11, 2, GOLD); p.M(10, 59, 11, 2, GOLD);
    p.R(27, 28, 26, 3, GOLD); p.R(27, 57, 26, 3, GOLD); p.R(27, 30, 26, 1, GD2); p.M(28, 31, 2, 26, GD2);
    for (let i = 0; i < 12; i++) { const w = Math.round(10 - i * .78); p.R(40 - w, 31 + i, w * 2, 1, i > 6 ? GOLD : '#d5f1ff'); p.R(40 - w, 56 - i, w * 2, 1, i < 5 ? GOLD : '#d5f1ff'); p.R(40 - w, 31 + i, 1, 1, '#ffffff'); }
    p.R(39, 43, 2, 9, GOLD); p.R(38, 51, 4, 1, GOLD);
    p.M(23, 62, 2, 2, GOLD); p.R(34, 62, 12, 2, M2);
  } };

  B.td = { who: 'tm', name: '巨鐘神社', note: '背後一座齒輪巨鐘，前面紅柱藍瓦小神社', draw(p) {
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; p.R(40 + Math.cos(a) * 29 - 2.5, 30 + Math.sin(a) * 29 - 2.5, 5, 5, GD2); }
    p.disc(40, 30, 0, 28, GOLD); p.disc(40, 30, 0, 24, '#fff8e0'); p.disc(40, 30, 22.5, 24, GD2);
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; p.R(40 + Math.cos(a) * 20 - 1, 30 + Math.sin(a) * 20 - 1, 2, 2, k % 3 ? M3 : W3); }
    p.line(39, 30, 39, 11, OUT); p.line(40, 30, 40, 11, OUT); p.line(40, 30, 54, 22, RED); p.line(40, 31, 54, 23, RED); p.disc(40, 30, 0, 3, GD2);
    p.R(24, 50, 32, 22, CREAM); p.R(24, 50, 32, 2, M3);
    p.M(24, 50, 3, 22, RED); p.M(26, 50, 1, 22, R2); p.R(24, 54, 32, 2, RED);
    p.R(34, 58, 12, 14, '#33245a'); p.R(36, 60, 8, 12, '#5a3f8a'); p.R(39, 63, 2, 5, LIT);
    p.R(18, 45, 44, 3, BLUE); p.R(21, 42, 38, 3, BLUE); p.R(25, 40, 30, 2, B2); p.R(18, 48, 44, 2, B2);
    p.M(15, 43, 3, 3, BLUE); p.M(14, 41, 2, 2, BLUE); p.R(37, 37, 6, 3, GOLD);
    for (let x = 22; x < 58; x += 4) p.R(x, 43, 1, 4, B2);
    p.R(20, 70, 40, 2, M2); p.M(18, 62, 4, 8, M3); p.M(17, 60, 6, 2, M2); p.M(19, 63, 2, 3, LIT);
  } };

  /* ================= 逆轉攤主 ================= */
  B.ra = { who: 'tr', name: '霓虹大賭場', note: '燈泡招牌配四種花色，金邊紅牆、雙開大門', draw(p) {
    p.R(6, 26, 68, 46, '#8a2232'); p.R(6, 66, 68, 6, '#6a1826'); p.M(6, 26, 4, 46, GOLD); p.M(9, 26, 1, 46, GD2);
    p.R(4, 21, 72, 5, GOLD); p.R(4, 25, 72, 1, GD2);
    p.R(14, 3, 52, 18, NAVY); p.R(14, 3, 52, 1, GOLD); p.R(14, 20, 52, 1, GOLD); p.R(14, 3, 1, 18, GOLD); p.R(65, 3, 1, 18, GOLD);
    for (let x = 16; x < 65; x += 3) { p.R(x, 5, 1, 1, (x / 3) % 2 ? LIT : '#ffffff'); p.R(x, 18, 1, 1, (x / 3) % 2 ? '#ffffff' : LIT); }
    p.map(SUIT.spade, 19, 8, '#f6f4ff'); p.map(SUIT.heart, 30, 8, '#ff4d6d'); p.map(SUIT.club, 43, 8, '#f6f4ff'); p.map(SUIT.diamond, 54, 8, '#ff4d6d');
    p.dice(62, -4, 8); p.R(10, -1, 7, 2, RED); p.R(10, -3, 7, 2, '#fffdf2'); p.R(10, 1, 7, 2, GOLD);
    p.M(13, 32, 11, 13, W3); p.M(14, 33, 9, 11, LIT); p.M(18, 33, 1, 11, W3); p.M(14, 38, 9, 1, W3); p.M(12, 45, 13, 1, GOLD);
    p.M(14, 50, 9, 14, NAVY); p.map(SUIT.heart, 15, 53, '#ff4d6d'); p.map(SUIT.spade, 58, 53, '#f6f4ff');
    p.R(26, 42, 28, 4, GOLD); p.R(26, 45, 28, 1, GD2); for (let x = 27; x < 54; x += 3) p.R(x, 46, 1, 1, '#ffffff');
    p.R(29, 47, 22, 25, W3); p.M(30, 48, 9, 24, '#8a5a3a'); p.M(32, 51, 5, 9, LIT); p.M(32, 55, 5, 1, W3); p.M(37, 62, 1, 3, GOLD);
    p.R(28, 70, 24, 2, RED);
  } };

  B.rb = { where: 'tr', who: 'tr', name: '牌桌大帳篷', note: '紅白條紋馬戲帳，裡面一張綠絨牌桌', draw(p) {
    p.R(39, -3, 2, 12, W3); p.R(41, -3, 8, 5, GOLD); p.R(41, -1, 8, 1, GD2);
    for (let i = 0; i < 20; i++) { const hw = 6 + i * 1.8; for (let x = Math.round(40 - hw); x < Math.round(40 + hw); x++) { const k = Math.floor(((x - 40) / hw + 1) * 4); p.R(x, 8 + i, 1, 1, k % 2 ? '#fffdf2' : RED); } }
    for (let x = 0; x < 80; x += 5) { p.R(x, 28, 5, 3, (x / 5) % 2 ? '#fffdf2' : RED); p.R(x + 1, 31, 3, 1, (x / 5) % 2 ? '#fffdf2' : RED); }
    p.R(0, 28, 80, 1, GOLD);
    for (let x = 3; x < 77; x += 8) p.R(x, 31, Math.min(8, 77 - x), 41, ((x - 3) / 8) % 2 ? CREAM : '#b83038');
    p.R(23, 36, 34, 36, '#2a1630'); p.R(25, 34, 30, 2, '#2a1630'); p.M(23, 36, 5, 30, R2); p.M(23, 36, 2, 36, '#6a1826'); p.M(26, 52, 3, 2, GOLD);
    p.R(39, 36, 1, 5, GD2); p.R(37, 41, 5, 5, '#fff04a'); p.R(38, 42, 3, 3, '#ffffff'); p.R(37, 40, 5, 1, W3);
    p.R(28, 56, 24, 1, W2); p.R(28, 57, 24, 5, '#2c8a4b'); p.R(28, 61, 24, 1, '#1f6a38'); p.R(30, 62, 2, 10, W3); p.R(48, 62, 2, 10, W3);
    p.R(31, 53, 3, 4, '#fffdf2'); p.R(35, 53, 3, 4, '#fffdf2'); p.R(32, 54, 1, 1, RED); p.R(36, 55, 1, 1, OUT);
    p.R(41, 55, 3, 2, RED); p.R(41, 53, 3, 2, '#fffdf2'); p.R(45, 51, 3, 6, GOLD); p.R(45, 53, 3, 1, GD2); p.R(45, 55, 3, 1, GD2);
    p.R(8, 46, 12, 12, W3); p.R(9, 47, 10, 10, CREAM); p.map(SUIT.spade, 10, 48, NAVY); p.R(13, 58, 2, 14, W3);
    p.dice(62, 64, 8); p.dice(69, 67, 5);
  } };

  B.rc = { who: 'tr', name: '西部賭坊', note: '木造酒館、搖擺門、骰子招牌和酒桶', draw(p) {
    p.R(8, 26, 64, 46, WOOD); for (let y = 29; y < 72; y += 4) p.R(8, y, 64, 1, W2);
    p.R(8, 8, 64, 18, '#8a5a3a'); p.R(20, 3, 40, 5, '#8a5a3a'); p.R(8, 8, 64, 1, W3); p.R(20, 3, 40, 1, W3); p.R(8, 25, 64, 1, W3);
    p.R(15, 10, 50, 13, W3); p.R(16, 11, 48, 11, CREAM); p.dice(19, 13, 7); p.dice(54, 13, 7);
    p.map(SUIT.spade, 29, 13, NAVY); p.map(SUIT.heart, 37, 13, RED); p.map(SUIT.club, 45, 13, NAVY);
    p.R(4, 33, 72, 3, W3); p.R(4, 36, 72, 1, '#3d2414'); p.M(6, 37, 2, 35, W3); p.M(26, 37, 2, 35, W3);
    p.M(12, 43, 11, 13, W3); p.M(13, 44, 9, 11, LIT); p.M(13, 44, 2, 11, RED); p.M(20, 44, 2, 11, RED); p.M(17, 44, 1, 11, W3); p.M(11, 56, 13, 1, W3);
    p.R(31, 46, 18, 26, '#2a1630'); p.M(31, 53, 8, 13, '#d09a5e'); p.M(31, 53, 8, 1, W3); p.M(31, 65, 8, 1, W3); for (let y = 55; y < 65; y += 2) p.M(32, y, 6, 1, WOOD);
    p.R(4, 70, 72, 2, W3);
    p.R(62, 58, 9, 12, '#8a5a3a'); p.R(62, 60, 9, 1, '#3d2414'); p.R(62, 67, 9, 1, '#3d2414'); p.R(63, 57, 7, 1, W3);
    p.R(10, 62, 8, 8, '#c98a52'); p.R(10, 62, 8, 1, W3); p.R(13, 62, 1, 8, W3);
    p.R(27, 38, 1, 4, OUT); p.R(26, 42, 3, 4, '#fff04a'); p.R(52, 38, 1, 4, OUT); p.R(51, 42, 3, 4, '#fff04a');
  } };

  B.rd = { who: 'tr', name: '輪盤皇宮', note: '屋頂一座大輪盤，紫牆金柱、拱門', draw(p) {
    for (let y = 0; y < 42; y++) for (let x = 18; x < 62; x++) { const dx = x + .5 - 40, dy = y + .5 - 21, d = Math.hypot(dx, dy); if (d >= 11 && d < 18.5) { const k = Math.floor((Math.atan2(dy, dx) + Math.PI) / (Math.PI / 8)); p.R(x, y, 1, 1, k === 4 ? '#2c8a4b' : k % 2 ? RED : '#17151f'); } }
    p.disc(40, 21, 18.5, 21, GOLD); p.disc(40, 21, 20, 21, GD2); p.disc(40, 21, 10, 11.5, GOLD); p.disc(40, 21, 0, 10, W2);
    p.line(40, 12, 40, 30, GOLD); p.line(31, 21, 49, 21, GOLD); p.disc(40, 21, 0, 3, GOLD); p.R(39, 20, 2, 2, '#fff6c8'); p.R(49, 9, 3, 3, '#ffffff');
    p.R(6, 34, 68, 38, '#4f3285'); p.R(6, 66, 68, 6, '#38225f'); p.R(4, 31, 72, 4, GOLD); p.R(4, 34, 72, 1, GD2);
    p.M(6, 35, 5, 37, GOLD); p.M(9, 35, 2, 37, GD2); p.M(5, 35, 7, 2, '#fff6c8'); p.M(5, 70, 7, 2, GD2);
    p.R(22, 37, 36, 10, NAVY); p.R(22, 37, 36, 1, GOLD); p.R(22, 46, 36, 1, GOLD);
    p.map(SUIT.spade, 24, 38, '#f6f4ff'); p.map(SUIT.heart, 32, 38, '#ff4d6d'); p.map(SUIT.club, 41, 38, '#f6f4ff'); p.map(SUIT.diamond, 49, 38, '#ff4d6d');
    p.R(31, 52, 18, 20, GOLD); p.R(33, 50, 14, 2, GOLD); p.R(33, 53, 14, 19, '#1b1930'); p.R(35, 52, 10, 1, '#1b1930'); p.R(36, 56, 8, 16, '#2a1f4a'); p.R(39, 58, 2, 5, LIT);
    p.M(14, 50, 10, 14, GOLD); p.M(15, 51, 8, 12, LIT); p.M(16, 49, 6, 1, GOLD); p.M(19, 51, 1, 12, GD2); p.M(15, 57, 8, 1, GD2);
    p.R(30, 70, 20, 2, RED);
  } };

  function render(id, scale) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'); B[id].draw(pen(g)); finish(g);
    c.style.width = (W * scale) + 'px'; c.style.height = (H * scale) + 'px'; c.style.imageRendering = 'pixelated';
    return c;
  }
  window.BKTO_BUILDINGS = { list: B, render, W, H };
})();
