/* BKTO POCKET character sprites. Each sprite is drawn on a 32x40 grid.
   Body coordinates use a 24x32 box (centre line x=12) shifted by (4,6) so hats and props have room. */
(function () {
  const W = 32, H = 40, OX = 4, OY = 6, OUT = '#0a0912';

  function pen(g) {
    const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x + OX, y + OY, w, h); };
    const M = (x, y, w, h, c) => { R(x, y, w, h, c); R(24 - x - w, y, w, h, c); };
    return { R, M };
  }
  function face(p, skin, shade, eye) {
    p.R(8, 4, 8, 1, skin); p.R(7, 5, 10, 8, skin); p.R(8, 13, 8, 1, shade);
    if (eye) { p.M(9, 9, 2, 2, eye); p.R(9, 9, 1, 1, '#ffffff'); p.R(13, 9, 1, 1, '#ffffff'); }
  }
  function body(p, o) {
    p.R(10, 14, 4, 1, o.shade);
    p.R(7, 15, 10, 8, o.cloth); p.M(5, 15, 2, 7, o.sleeve || o.cloth); p.M(5, 22, 2, 2, o.skin);
    p.M(8, 23, 3, 7, o.pants); p.M(7, 30, 4, 2, o.shoes);
  }
  /* darken the right rim, then add a 1px outline */
  function finish(g) {
    const im = g.getImageData(0, 0, W, H), d = im.data, a = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? 0 : d[(y * W + x) * 4 + 3];
    const rim = [], edge = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (a(x, y)) { if (!a(x + 1, y)) rim.push([x, y]); }
      else if (a(x + 1, y) || a(x - 1, y) || a(x, y + 1) || a(x, y - 1)) edge.push([x, y]);
    }
    rim.forEach(([x, y]) => { const i = (y * W + x) * 4; d[i] *= .78; d[i + 1] *= .78; d[i + 2] *= .8; });
    g.putImageData(im, 0, 0);
    g.fillStyle = OUT; edge.forEach(([x, y]) => g.fillRect(x, y, 1, 1));
  }

  const S = {};

  /* ---------------- 時神 ---------------- */
  S.t1 = { who: 'tm', name: '時之神官', note: '銀白長髮、金色時輪光環、鐘杖', draw(p) {
    const gold = '#f2c14e', gd2 = '#b98a1c', hair = '#dfe6f2', hs = '#aab6cc', skin = '#f6dcc2', sh = '#d9b394', robe = '#fbf7ea', rs = '#d8d2c0';
    for (let y = -4; y <= 20; y++) for (let x = 0; x < 24; x++) { const r = Math.hypot(x - 11.5, y - 8); if (r > 8.2 && r < 9.9) p.R(x, y, 1, 1, gold); }
    p.R(11, -3, 2, 2, '#fff6c8'); p.R(1, 7, 2, 2, '#fff6c8'); p.R(21, 7, 2, 2, '#fff6c8');
    p.M(5, 5, 2, 15, hair); p.M(5, 16, 1, 5, hs);
    face(p, skin, sh, '#c98a12');
    p.R(6, 3, 12, 3, hair); p.R(8, 2, 8, 1, hair); p.R(7, 6, 3, 2, hair); p.R(14, 6, 3, 2, hair); p.R(9, 3, 5, 1, '#ffffff');
    p.R(11, 3, 2, 2, gold); p.R(11, 12, 2, 1, sh);
    p.R(10, 14, 4, 1, sh);
    p.R(7, 15, 10, 15, robe); p.M(6, 24, 1, 6, robe); p.M(4, 15, 3, 8, robe); p.M(4, 22, 3, 1, gold); p.M(5, 23, 2, 1, skin);
    p.R(11, 15, 2, 15, gold); p.R(6, 29, 12, 1, gold); p.R(7, 15, 10, 1, gold); p.M(8, 20, 1, 9, rs);
    p.R(10, 18, 4, 4, gd2); p.R(11, 19, 2, 2, '#fff6c8');
    p.M(8, 30, 3, 2, gd2);
    p.R(20, 3, 1, 29, '#8a5a3a'); p.R(18, -3, 5, 5, gold); p.R(19, -2, 3, 3, '#fffdf2'); p.R(20, -2, 1, 2, OUT); p.R(20, -1, 2, 1, OUT);
  } };

  S.t2 = { who: 'tm', name: '時空劍客', note: '深藍風衣、飄動圍巾、指針長劍', draw(p) {
    const hair = '#1c2340', skin = '#f0cfae', sh = '#c9a380', coat = '#232b52', cs = '#151a36', scarf = '#39c6e8', ss = '#1f8fb5', gold = '#f2c14e', blade = '#e6eef8';
    p.R(3, 14, 5, 2, scarf); p.R(1, 15, 3, 2, scarf); p.R(-1, 17, 3, 2, scarf); p.R(-2, 19, 2, 2, ss); p.R(2, 16, 3, 1, ss);
    face(p, skin, sh, null);
    p.R(13, 9, 2, 2, '#39c6e8'); p.R(13, 9, 1, 1, '#ffffff'); p.R(9, 10, 2, 1, '#39c6e8'); p.R(12, 12, 3, 1, sh);
    p.R(7, 3, 10, 3, hair); p.R(6, 4, 1, 6, hair); p.R(17, 4, 1, 5, hair); p.R(8, 2, 3, 1, hair); p.R(12, 1, 3, 2, hair); p.R(16, 2, 1, 1, hair);
    p.R(7, 6, 5, 3, hair); p.R(7, 9, 2, 1, hair); p.R(14, 6, 3, 1, hair); p.R(10, 3, 3, 1, '#3a4a86');
    body(p, { shade: sh, cloth: coat, skin, pants: cs, shoes: '#0d1020' });
    p.M(6, 23, 2, 6, coat); p.R(11, 15, 2, 8, cs); p.R(7, 21, 10, 1, gold); p.R(11, 21, 2, 1, '#fff6c8'); p.R(11, 17, 2, 2, scarf);
    p.M(5, 20, 2, 1, gold); p.M(7, 28, 4, 2, '#3a4a86');
    p.R(7, 13, 10, 2, scarf); p.R(7, 14, 10, 1, ss);
    p.R(19, 0, 1, 22, blade); p.R(19, -2, 1, 2, '#ffffff'); p.R(18, 1, 3, 1, blade); p.R(18, 2, 3, 1, '#9fb4d0');
    p.R(17, 21, 5, 1, gold); p.R(19, 22, 1, 3, '#8a5a3a'); p.R(19, 25, 1, 1, gold);
  } };

  S.t3 = { who: 'tm', name: '懷錶紳士', note: '高禮帽、單片眼鏡、金懷錶', draw(p) {
    const blk = '#1b1b28', b2 = '#34344a', skin = '#f3d3b4', sh = '#cfa784', gold = '#f2c14e', wht = '#fbf7ea', pur = '#7a3fb0';
    face(p, skin, sh, null);
    p.R(9, 9, 2, 2, '#2a2233'); p.R(9, 9, 1, 1, '#ffffff');
    p.R(12, 8, 4, 4, gold); p.R(13, 9, 2, 2, '#bfe9ff'); p.R(13, 9, 1, 1, '#ffffff'); p.R(16, 11, 1, 3, gold);
    p.M(6, 5, 1, 5, '#c9c9d6'); p.R(9, 12, 6, 1, '#f2f2f2'); p.R(8, 11, 1, 1, '#f2f2f2'); p.R(15, 11, 1, 1, '#f2f2f2');
    p.R(8, -4, 8, 7, blk); p.R(9, -4, 2, 6, b2); p.R(8, 1, 8, 1, pur); p.R(11, 0, 2, 3, gold); p.R(5, 3, 14, 1, blk); p.R(6, 4, 12, 1, b2);
    body(p, { shade: sh, cloth: blk, skin: wht, pants: b2, shoes: blk });
    p.R(10, 15, 4, 7, wht); p.R(10, 15, 4, 1, pur); p.R(9, 14, 2, 2, pur); p.R(13, 14, 2, 2, pur); p.R(12, 17, 1, 1, gold); p.R(12, 19, 1, 1, gold);
    p.M(9, 16, 1, 6, b2); p.M(6, 23, 2, 6, blk); p.M(7, 29, 4, 1, wht);
    p.R(9, 19, 1, 1, gold); p.R(8, 20, 1, 1, gold); p.R(7, 21, 1, 1, gold); p.R(6, 22, 1, 1, gold);
    p.R(2, 22, 4, 4, gold); p.R(3, 23, 2, 2, wht); p.R(4, 23, 1, 1, OUT); p.R(3, 21, 2, 1, gold);
    p.R(20, 17, 1, 15, '#7a4a2a'); p.R(19, 16, 3, 1, gold); p.R(20, 31, 1, 1, gold);
  } };

  S.t4 = { who: 'tm', name: '機械時神', note: '機甲身體、青光面罩、胸口大鐘', draw(p) {
    const st = '#9db0cc', s2 = '#63738f', s3 = '#3c4862', gold = '#f2c14e', cy = '#2ef2ff';
    p.R(11, -3, 2, 5, gold); p.R(10, -3, 4, 1, gold);
    p.R(8, 2, 8, 1, st); p.R(7, 3, 10, 10, st); p.R(9, 13, 6, 1, s2); p.R(7, 3, 10, 1, '#cfdcf0'); p.M(5, 6, 2, 5, gold); p.M(5, 8, 2, 1, '#b98a1c');
    p.R(8, 7, 8, 4, s3); p.R(8, 8, 8, 2, cy); p.R(9, 8, 3, 1, '#ffffff'); p.R(11, 11, 2, 2, s2);
    p.R(10, 14, 4, 1, s3);
    p.R(6, 15, 12, 8, st); p.M(2, 14, 5, 4, gold); p.M(2, 17, 5, 1, '#b98a1c'); p.M(3, 18, 3, 5, s2); p.M(2, 23, 4, 3, st); p.M(3, 20, 3, 1, cy);
    p.R(8, 16, 8, 7, OUT); p.R(9, 17, 6, 5, '#fbf7ea'); p.R(12, 17, 1, 1, s3); p.R(9, 19, 1, 1, s3); p.R(14, 19, 1, 1, s3); p.R(12, 21, 1, 1, s3);
    p.R(12, 18, 1, 2, OUT); p.R(12, 19, 2, 1, '#ff5a5a');
    p.R(8, 23, 8, 1, s3); p.M(7, 24, 4, 6, st); p.M(7, 26, 4, 1, gold); p.M(7, 27, 4, 1, s2); p.M(6, 30, 5, 2, s3); p.M(6, 30, 5, 1, cy);
  } };

  /* ---------------- 逆轉攤主 ---------------- */
  S.r1 = { who: 'tr', name: '王牌荷官', note: '紅背心、領結、一副牌、拋金幣', draw(p) {
    const hair = '#17151f', skin = '#eec9a6', sh = '#c79e7a', red = '#c22f3a', r2 = '#8f1f2a', wht = '#fbf7ea', gold = '#f2c14e';
    face(p, skin, sh, '#2a2233');
    p.R(12, 12, 3, 1, sh); p.R(15, 11, 1, 1, sh);
    p.R(7, 3, 10, 3, hair); p.R(8, 2, 8, 1, hair); p.R(6, 4, 1, 5, hair); p.R(17, 4, 1, 5, hair); p.R(7, 6, 2, 1, hair); p.R(10, 3, 5, 1, '#4a4660');
    body(p, { shade: sh, cloth: red, sleeve: wht, skin, pants: '#1b1b28', shoes: '#0d0d14' });
    p.R(11, 15, 2, 4, wht); p.M(7, 15, 1, 8, r2); p.R(12, 19, 1, 1, gold); p.R(12, 21, 1, 1, gold); p.M(5, 21, 2, 1, '#1b1b28');
    p.R(9, 14, 2, 2, hair); p.R(13, 14, 2, 2, hair); p.R(11, 14, 2, 1, gold);
    p.R(-1, 19, 3, 5, wht); p.R(1, 18, 3, 5, wht); p.R(3, 19, 3, 4, wht);
    p.R(0, 20, 1, 1, red); p.R(2, 19, 1, 1, OUT); p.R(2, 21, 1, 1, OUT); p.R(4, 20, 1, 1, red);
    p.R(19, 10, 3, 3, gold); p.R(20, 11, 1, 1, '#fff6c8'); p.R(20, 15, 1, 2, '#fff6c8'); p.R(20, 19, 1, 1, '#fff6c8');
  } };

  S.r2 = { who: 'tr', name: '夜市攤主', note: '頭巾、粗手臂、圍裙、招牌團扇', draw(p) {
    const hair = '#1a1620', skin = '#d9a06e', sh = '#b07a4c', navy = '#24376b', n2 = '#16224a', wht = '#fbf7ea', red = '#d23b3b';
    face(p, skin, sh, '#1a1620');
    p.R(8, 7, 3, 1, hair); p.R(13, 7, 3, 1, hair); p.R(10, 12, 4, 1, wht); p.R(9, 11, 1, 1, sh); p.R(14, 11, 1, 1, sh);
    p.R(8, 1, 8, 3, hair); p.R(7, 2, 1, 2, hair); p.R(16, 2, 1, 2, hair); p.R(9, 0, 2, 1, hair); p.R(13, 0, 2, 1, hair);
    p.R(6, 4, 12, 2, wht); p.R(6, 5, 12, 1, '#d8d2c0'); p.R(18, 3, 2, 3, wht); p.R(19, 6, 1, 3, wht); p.R(9, 4, 2, 1, red); p.R(13, 4, 2, 1, red);
    p.R(10, 14, 4, 1, sh);
    p.R(7, 15, 10, 8, navy); p.M(3, 15, 4, 7, skin); p.M(3, 17, 4, 1, sh); p.M(3, 22, 4, 3, skin); p.M(7, 15, 1, 8, n2);
    p.R(8, 18, 8, 9, wht); p.R(8, 17, 1, 1, wht); p.R(15, 17, 1, 1, wht); p.R(11, 20, 2, 3, red); p.R(10, 21, 4, 1, red); p.R(8, 26, 8, 1, '#d8d2c0');
    p.M(8, 23, 3, 4, '#7a6a4a'); p.M(8, 27, 3, 3, skin); p.M(7, 30, 4, 2, '#3d2414'); p.M(8, 30, 2, 1, red);
    p.R(20, 12, 5, 6, red); p.R(21, 11, 3, 1, red); p.R(21, 18, 3, 1, red); p.R(22, 14, 1, 2, wht); p.R(21, 15, 3, 1, wht); p.R(22, 19, 1, 5, '#8a5a3a');
  } };

  S.r3 = { who: 'tr', name: '浪人賭徒', note: '斗笠壓低、嘴叼草、手拋骰子', draw(p) {
    const straw = '#e2c06a', s2 = '#b08f3e', skin = '#e8c29c', sh = '#b98f68', dark = '#8a6646', kim = '#4a2f7a', k2 = '#2e1c52', wht = '#fbf7ea', gold = '#f2c14e';
    face(p, skin, sh, null);
    p.R(7, 5, 10, 3, dark); p.R(9, 8, 2, 1, '#120f18'); p.R(13, 8, 2, 1, '#120f18'); p.R(9, 9, 2, 1, '#ffffff'); p.R(13, 9, 2, 1, '#ff4d4d');
    p.R(10, 12, 3, 1, sh); p.R(13, 12, 5, 1, '#6cc070'); p.R(17, 11, 2, 1, '#6cc070');
    p.M(6, 5, 1, 6, '#1a1620');
    p.R(10, -2, 4, 1, straw); p.R(8, -1, 8, 1, straw); p.R(6, 0, 12, 1, straw); p.R(4, 1, 16, 1, straw); p.R(2, 2, 20, 1, straw); p.R(1, 3, 22, 1, s2); p.R(3, 4, 18, 1, '#6b5320');
    p.R(11, -2, 1, 5, s2); p.R(7, 0, 1, 3, s2); p.R(16, 0, 1, 3, s2);
    p.R(10, 14, 4, 1, sh);
    p.R(7, 15, 10, 8, kim); p.M(3, 15, 4, 8, kim); p.M(3, 22, 4, 1, k2); p.M(5, 23, 2, 1, skin);
    p.R(10, 15, 1, 5, wht); p.R(13, 15, 1, 5, wht); p.R(11, 15, 2, 3, sh); p.R(7, 21, 10, 2, gold); p.R(7, 22, 10, 1, '#b98a1c'); p.M(7, 15, 1, 6, k2);
    p.M(6, 23, 5, 7, '#25223c'); p.M(8, 24, 1, 6, '#17152a'); p.M(7, 30, 4, 1, skin); p.M(7, 31, 4, 1, '#8a5a3a');
    p.R(16, 20, 5, 1, '#7a4a2a'); p.R(20, 19, 3, 1, '#7a4a2a'); p.R(19, 19, 1, 3, gold);
    p.R(1, 16, 4, 4, wht); p.R(2, 17, 1, 1, OUT); p.R(3, 18, 1, 1, OUT); p.R(-2, 11, 4, 4, wht); p.R(-1, 12, 1, 1, '#d23b3b'); p.R(0, 13, 1, 1, '#d23b3b');
  } };

  S.r4 = { who: 'tr', name: '狐面攤主', note: '白狐面具、連帽斗篷、提燈籠', draw(p) {
    const hood = '#7a1f2e', h2 = '#4f121d', wht = '#fffdf2', red = '#e0353f', gold = '#f2c14e', inn = '#1b1930';
    p.R(6, 1, 12, 4, hood); p.R(8, 0, 8, 1, hood); p.M(4, 4, 3, 12, hood); p.M(4, 12, 2, 4, h2);
    p.M(6, -1, 3, 4, wht); p.M(7, 0, 1, 2, red);
    p.R(7, 4, 10, 8, wht); p.R(8, 12, 8, 1, wht); p.R(10, 13, 4, 1, wht); p.R(11, 14, 2, 1, '#d8d2c0');
    p.M(8, 8, 3, 1, red); p.M(9, 9, 2, 1, OUT); p.R(11, 4, 2, 3, red); p.M(7, 11, 2, 1, red); p.R(11, 12, 2, 1, OUT);
    p.R(6, 15, 12, 15, hood); p.M(5, 20, 1, 10, hood); p.M(3, 16, 3, 7, hood); p.M(3, 22, 3, 1, h2); p.M(4, 23, 2, 1, '#eec9a6');
    p.R(10, 17, 4, 13, inn); p.R(11, 15, 2, 2, gold); p.R(5, 29, 14, 1, gold); p.M(6, 15, 1, 14, h2); p.R(11, 21, 2, 1, gold);
    p.M(8, 30, 3, 2, '#120f18');
    p.R(20, 12, 1, 8, '#8a5a3a'); p.R(18, 12, 3, 1, '#8a5a3a'); p.R(19, 20, 5, 1, OUT); p.R(19, 21, 5, 6, '#ff9a3d'); p.R(20, 22, 3, 4, '#fff04a'); p.R(21, 23, 1, 2, '#ffffff'); p.R(19, 27, 5, 1, OUT); p.R(21, 28, 1, 2, red);
  } };

  function render(id, scale) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'); S[id].draw(pen(g)); finish(g);
    c.style.width = (W * scale) + 'px'; c.style.height = (H * scale) + 'px'; c.style.imageRendering = 'pixelated';
    return c;
  }
  window.BKTO_CHARS = { list: S, render, W, H };
})();
