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

  /* ---------------- 第三組：現貨期貨差價套利（青＝現貨、橘＝期貨） ---------------- */
  S.s1 = { who: 'sf', name: '天秤判官', note: '矇眼、銀白卷髮、青色法袍、黃金天秤杖', draw(p) {
    const gold = '#f2c14e', gd2 = '#b98a1c', hair = '#eceff4', hs = '#b8c0cf', skin = '#f3d6ba', sh = '#cfa98a', robe = '#1f7f86', r2 = '#14555b', wht = '#fbf7ea', teal = '#39d6c8', org = '#ff8a2a';
    p.M(5, 5, 2, 9, hair); p.M(4, 8, 1, 5, hair); p.M(5, 13, 2, 1, hs);
    face(p, skin, sh, null);
    p.R(6, 2, 12, 4, hair); p.R(8, 1, 8, 1, hair); p.R(7, 6, 2, 1, hair); p.R(15, 6, 2, 1, hair); p.R(9, 2, 5, 1, '#ffffff'); p.M(6, 4, 2, 1, hs);
    p.R(7, 8, 10, 3, '#1b1930'); p.R(7, 9, 10, 1, gold); p.R(17, 8, 2, 2, '#1b1930'); p.R(18, 10, 1, 3, '#1b1930'); p.R(11, 12, 2, 1, sh);
    p.R(10, 14, 4, 1, sh);
    p.R(7, 15, 10, 15, robe); p.M(6, 24, 1, 6, robe); p.M(4, 15, 3, 8, robe); p.M(4, 22, 3, 1, gold); p.M(5, 23, 2, 1, skin);
    p.R(10, 15, 4, 4, wht); p.R(11, 19, 2, 1, wht); p.R(11, 16, 2, 1, '#d8d2c0'); p.R(11, 20, 2, 10, gold); p.R(6, 29, 12, 1, gold); p.M(8, 21, 1, 8, r2); p.M(7, 15, 1, 5, r2);
    p.M(8, 30, 3, 2, '#1b1930');
    p.R(20, 2, 1, 30, gold); p.R(19, 0, 3, 2, gold); p.R(20, -1, 1, 1, '#fff6c8'); p.R(15, 3, 11, 1, gold);
    p.R(15, 4, 1, 4, gd2); p.R(25, 4, 1, 4, gd2); p.R(14, 8, 3, 1, gold); p.R(24, 8, 3, 1, gold); p.R(15, 7, 1, 1, teal); p.R(25, 7, 1, 1, org);
  } };

  S.s2 = { who: 'sf', name: '雙界行商', note: '左青右橘的對半服、大背包、兩手各一袋錢', draw(p) {
    const teal = '#1fa39a', t2 = '#157a74', org = '#ff8a2a', o2 = '#c9611a', skin = '#f0cba6', sh = '#c9a07a', hair = '#6b4226', gold = '#f2c14e', bag = '#d9bd84', b2 = '#a8894e';
    p.R(3, 11, 18, 13, '#8a5a3a'); p.R(3, 11, 18, 1, '#5c3a26'); p.R(4, 8, 16, 3, '#f3e6c4'); p.R(4, 10, 16, 1, '#d9c59a'); p.M(3, 14, 1, 8, '#5c3a26');
    face(p, skin, sh, '#2a2233');
    p.R(10, 12, 4, 1, '#ffffff'); p.R(9, 11, 1, 1, sh); p.R(14, 11, 1, 1, sh);
    p.R(7, 3, 10, 3, hair); p.R(6, 4, 1, 4, hair); p.R(17, 4, 1, 4, hair);
    p.R(5, 1, 7, 3, teal); p.R(12, 1, 7, 3, org); p.R(7, 0, 5, 1, teal); p.R(12, 0, 5, 1, org); p.R(4, 4, 8, 1, t2); p.R(12, 4, 8, 1, o2); p.R(11, -2, 2, 3, gold); p.R(12, -3, 3, 2, '#fff6c8');
    p.R(10, 14, 4, 1, sh);
    p.R(7, 15, 5, 8, teal); p.R(12, 15, 5, 8, org); p.R(5, 15, 2, 7, teal); p.R(17, 15, 2, 7, org); p.M(5, 22, 2, 2, skin);
    p.R(7, 21, 10, 1, '#5c3a26'); p.R(11, 21, 2, 1, gold); p.R(11, 15, 1, 6, t2); p.R(12, 15, 1, 6, o2); p.R(7, 15, 1, 6, t2); p.R(16, 15, 1, 6, o2);
    p.R(8, 23, 3, 7, '#2e2a44'); p.R(13, 23, 3, 7, '#2e2a44'); p.R(7, 30, 4, 2, t2); p.R(13, 30, 4, 2, o2);
    p.R(1, 24, 5, 5, bag); p.R(2, 23, 3, 1, b2); p.R(3, 26, 1, 2, teal); p.R(1, 28, 5, 1, b2);
    p.R(18, 24, 5, 5, bag); p.R(19, 23, 3, 1, b2); p.R(20, 26, 1, 2, org); p.R(18, 28, 5, 1, b2);
  } };

  S.s3 = { who: 'sf', name: '雙刃鎖利客', note: '蒙面兜帽、異色雙瞳、青橘雙刀', draw(p) {
    const dk = '#232a40', d2 = '#141829', skin = '#eac6a2', sh = '#b9946f', teal = '#39d6c8', org = '#ff8a2a', gold = '#f2c14e', bl = '#e6eef8';
    p.R(16, 13, 6, 2, teal); p.R(20, 15, 4, 2, teal); p.R(23, 17, 2, 2, '#1fa39a');
    face(p, skin, sh, null);
    p.R(7, 7, 10, 1, d2); p.R(9, 8, 2, 2, teal); p.R(13, 8, 2, 2, org); p.R(9, 8, 1, 1, '#ffffff'); p.R(13, 8, 1, 1, '#ffffff');
    p.R(7, 10, 10, 3, dk); p.R(8, 13, 8, 1, dk); p.R(7, 11, 10, 1, d2);
    p.R(6, 2, 12, 5, dk); p.R(8, 1, 8, 1, dk); p.M(5, 4, 2, 9, dk); p.R(11, 0, 2, 2, dk); p.R(8, 3, 6, 1, '#39456a');
    p.R(7, 13, 10, 2, teal); p.R(7, 14, 10, 1, '#1fa39a');
    body(p, { shade: d2, cloth: dk, skin, pants: d2, shoes: '#0d1020' });
    for (let i = 0; i < 7; i++) { p.R(7 + i, 15 + i, 2, 1, teal); p.R(15 - i, 15 + i, 2, 1, org); }
    p.R(7, 21, 10, 2, d2); p.R(11, 21, 2, 2, gold); p.M(5, 19, 2, 1, gold); p.M(5, 20, 2, 2, '#39456a'); p.M(8, 27, 3, 1, '#39456a');
    p.R(3, 3, 1, 19, bl); p.R(3, 1, 1, 2, '#ffffff'); p.R(4, 5, 1, 17, teal); p.R(2, 22, 4, 1, gold); p.R(3, 23, 1, 2, '#8a5a3a');
    p.R(20, 3, 1, 19, bl); p.R(20, 1, 1, 2, '#ffffff'); p.R(19, 5, 1, 17, org); p.R(18, 22, 4, 1, gold); p.R(20, 23, 1, 2, '#8a5a3a');
  } };

  S.s4 = { who: 'sf', name: '套利煉金師', note: '圓框護目鏡、白長袍、青橘兩瓶藥劑', draw(p) {
    const hair = '#5a3f8a', h2 = '#3b2a5c', skin = '#f3d6ba', sh = '#cfa98a', coat = '#f4efe2', c2 = '#cfc8b6', teal = '#39d6c8', org = '#ff8a2a', gold = '#f2c14e', glass = '#d5f1ff';
    face(p, skin, sh, null);
    p.R(7, 7, 5, 5, gold); p.R(12, 7, 5, 5, gold); p.R(8, 8, 3, 3, teal); p.R(13, 8, 3, 3, org); p.R(8, 8, 1, 1, '#ffffff'); p.R(13, 8, 1, 1, '#ffffff'); p.M(5, 9, 2, 1, '#5c3a26');
    p.R(10, 12, 4, 1, sh); p.R(13, 12, 1, 1, '#ffffff');
    p.R(7, 3, 10, 3, hair); p.R(6, 4, 1, 4, hair); p.R(17, 4, 1, 4, hair); p.R(7, 1, 2, 2, hair); p.R(10, 0, 2, 3, hair); p.R(13, 1, 3, 2, hair); p.R(16, 2, 2, 2, hair); p.R(5, 3, 2, 2, hair); p.R(9, 3, 4, 1, '#7a5fb0'); p.R(7, 6, 10, 1, h2);
    p.R(10, 14, 4, 1, sh);
    p.R(7, 15, 10, 14, coat); p.M(6, 23, 1, 6, coat); p.M(4, 15, 3, 8, coat); p.M(4, 22, 3, 1, c2); p.M(5, 23, 2, 1, skin);
    p.R(10, 15, 4, 8, '#3b2a5c'); p.R(11, 15, 2, 2, gold); p.R(7, 15, 1, 14, teal); p.R(16, 15, 1, 14, org); p.R(7, 28, 10, 1, c2); p.R(9, 23, 6, 1, '#5c3a26'); p.R(11, 23, 2, 1, gold);
    p.R(9, 24, 1, 4, c2); p.R(14, 24, 1, 4, c2);
    p.M(8, 29, 3, 3, '#3b2a5c');
    p.R(1, 21, 5, 6, glass); p.R(2, 18, 3, 3, glass); p.R(1, 23, 5, 4, teal); p.R(2, 17, 3, 1, '#8a5a3a'); p.R(2, 24, 1, 1, '#ffffff'); p.R(3, 14, 1, 1, teal); p.R(1, 12, 2, 2, teal);
    p.R(18, 21, 5, 6, glass); p.R(19, 18, 3, 3, glass); p.R(18, 23, 5, 4, org); p.R(19, 17, 3, 1, '#8a5a3a'); p.R(19, 24, 1, 1, '#ffffff'); p.R(20, 14, 1, 1, org); p.R(21, 11, 2, 2, org);
  } };

  /* ---------------- 價差獵人（BKTO-SP）：獵人主題，青＝現貨、橘＝期貨 ---------------- */
  S.h1 = { who: 'sp', name: '長弓遊俠', note: '森林綠兜帽斗篷、長弓、背後箭筒（青橘兩色箭羽）', draw(p) {
    const cl = '#1f7f6a', c2 = '#145548', tun = '#3f6b4a', lea = '#8a5a3a', l2 = '#5c3a26', skin = '#f0cba6', sh = '#c9a07a', hair = '#a0522d', gold = '#f2c14e', teal = '#39d6c8', org = '#ff8a2a';
    p.R(15, 5, 5, 11, lea); p.R(15, 5, 5, 1, l2); p.R(16, 1, 1, 4, org); p.R(18, 0, 1, 5, teal); p.R(17, 2, 1, 3, '#fff6dc'); p.R(19, 2, 1, 3, org);
    p.M(3, 15, 2, 14, cl); p.M(3, 27, 2, 2, c2);
    face(p, skin, sh, '#2c8a4b');
    p.R(11, 12, 3, 1, sh);
    p.R(7, 5, 10, 1, hair); p.R(7, 6, 3, 1, hair); p.R(15, 6, 2, 1, hair);
    p.R(6, 2, 12, 3, cl); p.R(8, 1, 8, 1, cl); p.R(10, 0, 4, 1, cl); p.M(5, 4, 2, 9, cl); p.M(5, 11, 2, 2, c2); p.R(8, 2, 6, 1, '#2aa387');
    body(p, { shade: sh, cloth: tun, skin, pants: l2, shoes: '#3d2414' });
    p.R(6, 14, 12, 2, cl); p.R(6, 15, 12, 1, c2); p.R(11, 15, 2, 2, gold); p.R(7, 21, 10, 1, lea); p.R(11, 21, 2, 1, gold);
    for (let i = 0; i < 6; i++) p.R(8 + i, 16 + i, 2, 1, lea);
    p.M(5, 20, 2, 2, lea); p.M(8, 27, 3, 3, lea); p.M(8, 27, 3, 1, l2);
    p.R(2, 5, 1, 2, '#b5651d'); p.R(1, 7, 1, 4, '#b5651d'); p.R(0, 11, 1, 10, '#b5651d'); p.R(1, 21, 1, 4, '#b5651d'); p.R(2, 25, 1, 2, '#b5651d'); p.R(0, 15, 1, 2, gold);
    p.R(3, 6, 1, 20, '#fff6dc');
  } };

  S.h2 = { who: 'sp', name: '賞金槍手', note: '寬邊帽、長風衣、青色領巾、雙槍', draw(p) {
    const hat = '#5c3a26', h2 = '#3d2414', coat = '#7a5636', c2 = '#57391f', skin = '#e8c29c', sh = '#b98f68', teal = '#1fa39a', t3 = '#39d6c8', org = '#ff8a2a', gold = '#f2c14e', steel = '#9db0cc';
    face(p, skin, sh, '#2a2233');
    p.R(7, 5, 10, 2, '#b98f68'); p.R(9, 8, 2, 1, h2); p.R(13, 8, 2, 1, h2); p.R(8, 12, 8, 1, '#a07a58'); p.R(11, 11, 3, 1, sh);
    p.R(8, -2, 8, 5, hat); p.R(9, -3, 6, 1, hat); p.R(8, 2, 8, 1, org); p.R(2, 3, 20, 1, hat); p.R(3, 4, 18, 1, h2); p.R(1, 2, 2, 1, hat); p.R(21, 2, 2, 1, hat); p.R(9, -2, 2, 4, '#7a5636');
    body(p, { shade: sh, cloth: coat, skin, pants: '#3a3550', shoes: h2 });
    p.M(6, 23, 2, 7, coat); p.M(6, 28, 2, 2, c2); p.R(10, 15, 4, 8, '#2e2a44'); p.R(11, 15, 2, 6, '#e8dcc0'); p.M(9, 15, 1, 8, c2);
    p.R(7, 13, 10, 2, teal); p.R(7, 14, 10, 1, '#157a74'); p.R(14, 15, 3, 2, teal); p.R(15, 17, 2, 2, t3);
    p.R(8, 17, 2, 2, gold); p.R(7, 21, 10, 1, h2); p.R(11, 21, 2, 1, gold); p.M(7, 22, 2, 4, h2);
    p.M(7, 29, 4, 1, c2); p.R(6, 31, 1, 1, gold); p.R(17, 31, 1, 1, gold);
    p.R(1, 21, 5, 2, steel); p.R(1, 21, 1, 1, t3); p.R(4, 23, 2, 2, h2); p.R(0, 19, 1, 1, t3); p.R(-1, 17, 1, 1, '#ffffff');
    p.R(18, 21, 5, 2, steel); p.R(22, 21, 1, 1, org); p.R(18, 23, 2, 2, h2); p.R(23, 19, 1, 1, org); p.R(24, 17, 1, 1, '#ffffff');
  } };

  S.h3 = { who: 'sp', name: '重弩獵魔人', note: '白髮傷疤、毛領皮甲、一把大十字弩', draw(p) {
    const hair = '#e4e8ee', hs = '#aab3c2', skin = '#e2b98f', sh = '#b08862', fur = '#e3d2a8', f2 = '#bfa878', arm = '#4f3d2c', a2 = '#33271b', st = '#8894a3', teal = '#39d6c8', org = '#ff8a2a', gold = '#f2c14e', lea = '#8a5a3a';
    face(p, skin, sh, '#c98a12');
    p.R(14, 6, 1, 6, '#b33a3a'); p.R(9, 8, 2, 1, a2); p.R(13, 8, 2, 1, a2); p.R(10, 12, 4, 1, sh);
    p.R(7, 2, 10, 3, hair); p.R(6, 3, 1, 5, hair); p.R(17, 3, 1, 5, hair); p.R(8, 0, 2, 2, hair); p.R(11, -1, 2, 3, hair); p.R(14, 0, 3, 2, hair); p.R(9, 2, 4, 1, '#ffffff'); p.M(6, 7, 1, 2, hs);
    p.R(7, 5, 10, 1, teal);
    body(p, { shade: sh, cloth: arm, skin, pants: a2, shoes: '#221a12' });
    p.R(5, 13, 14, 3, fur); p.R(5, 15, 14, 1, f2); p.R(6, 13, 1, 1, f2); p.R(10, 13, 1, 1, f2); p.R(14, 13, 1, 1, f2); p.R(17, 13, 1, 1, f2);
    p.R(2, 14, 5, 4, st); p.R(2, 14, 5, 1, '#c3ccd8'); p.R(2, 17, 5, 1, '#5b6572'); p.R(3, 12, 1, 2, st); p.R(5, 12, 1, 2, st);
    for (let i = 0; i < 6; i++) p.R(15 - i, 16 + i, 2, 1, org);
    p.R(10, 16, 4, 1, '#fff6dc'); p.R(11, 17, 1, 1, '#fff6dc'); p.R(13, 17, 1, 1, '#fff6dc');
    p.R(7, 21, 10, 2, lea); p.R(11, 21, 2, 2, gold); p.M(8, 27, 3, 1, fur); p.M(8, 28, 3, 2, lea);
    p.R(14, 19, 9, 2, lea); p.R(14, 19, 9, 1, '#a06a44'); p.R(22, 13, 2, 14, st); p.R(23, 12, 1, 1, st); p.R(23, 27, 1, 1, st); p.R(21, 14, 1, 12, '#fff6dc');
    p.R(15, 18, 8, 1, '#d8d2c0'); p.R(23, 18, 2, 1, org); p.R(25, 18, 1, 1, '#ffffff'); p.R(17, 21, 2, 3, a2);
  } };

  S.h4 = { who: 'sp', name: '狙擊獵手', note: '青色貝雷帽、橘光瞄準鏡、長管狙擊槍', draw(p) {
    const hair = '#17151f', skin = '#eec9a6', sh = '#c79e7a', suit = '#232b40', s2 = '#151a2a', pad = '#3c4868', teal = '#1fa39a', t3 = '#39d6c8', org = '#ff8a2a', gold = '#f2c14e', lea = '#8a5a3a';
    face(p, skin, sh, null);
    p.R(9, 9, 2, 2, t3); p.R(9, 9, 1, 1, '#ffffff'); p.R(12, 7, 5, 5, s2); p.R(13, 8, 3, 3, org); p.R(13, 8, 1, 1, '#ffffff'); p.R(17, 9, 2, 1, s2); p.R(11, 12, 2, 1, sh);
    p.R(7, 4, 10, 2, hair); p.R(6, 5, 1, 4, hair); p.R(7, 6, 2, 1, hair);
    p.R(6, 1, 12, 3, teal); p.R(8, 0, 9, 1, teal); p.R(17, 2, 3, 3, teal); p.R(18, 5, 2, 1, '#157a74'); p.R(6, 3, 12, 1, '#157a74'); p.R(8, 1, 2, 1, gold); p.R(10, 0, 4, 1, t3);
    body(p, { shade: sh, cloth: suit, skin: '#2a3145', pants: s2, shoes: '#0d1020' });
    p.R(7, 13, 10, 2, teal); p.R(7, 14, 10, 1, '#157a74');
    p.R(8, 17, 3, 3, pad); p.R(13, 17, 3, 3, pad); p.R(8, 17, 3, 1, '#56648c'); p.R(13, 17, 3, 1, '#56648c'); p.R(7, 21, 10, 1, lea); p.R(11, 21, 2, 1, gold);
    p.M(5, 17, 2, 1, org); p.M(8, 26, 3, 2, pad); p.M(7, 29, 4, 1, pad);
    p.R(20, -3, 1, 25, '#2a3145'); p.R(20, -4, 1, 1, '#9db0cc'); p.R(21, 5, 2, 6, pad); p.R(21, 5, 2, 1, t3); p.R(21, 10, 2, 1, s2);
    p.R(19, 21, 3, 2, s2); p.R(19, 23, 3, 6, lea); p.R(19, 28, 3, 1, '#5c3a26'); p.R(20, 12, 1, 2, '#9db0cc');
  } };

  /* ---------------- 影分身（BKTO-CL）：墨黑、銀白、桃紅 ---------------- */
  S.c1 = { who: 'cl', name: '影分身忍者', note: '桃紅圍巾、結印手勢、左右各站一個半透明分身', draw(p) {
    const dk = '#2b2d45', d2 = '#1a1b2e', hi = '#454a70', pk = '#ff5fa2', p2 = '#c2316f', skin = '#f0cba6', st = '#dfe5f2';
    face(p, skin, '#c9a07a', null);
    p.R(7, 2, 10, 4, dk); p.R(8, 1, 8, 1, dk); p.R(6, 4, 1, 7, dk); p.R(17, 4, 1, 7, dk); p.R(9, 2, 5, 1, hi);
    p.R(7, 10, 10, 4, dk); p.R(8, 10, 6, 1, hi); p.R(9, 7, 2, 2, pk); p.R(13, 7, 2, 2, pk); p.R(9, 7, 1, 1, '#ffffff'); p.R(13, 7, 1, 1, '#ffffff');
    p.R(6, 5, 12, 1, st); p.R(10, 4, 4, 3, st); p.R(11, 5, 2, 1, p2); p.R(18, 5, 3, 1, st); p.R(20, 6, 2, 1, st);
    body(p, { shade: d2, cloth: dk, skin: d2, pants: d2, shoes: '#0f1020' });
    p.R(7, 14, 10, 2, pk); p.R(7, 15, 10, 1, p2); p.R(16, 15, 3, 3, pk); p.R(18, 17, 3, 3, pk); p.R(20, 19, 2, 3, p2);
    p.R(6, 17, 3, 3, dk); p.R(15, 17, 3, 3, dk); p.R(10, 18, 4, 3, hi); p.R(10, 20, 4, 1, d2); p.R(11, 16, 1, 3, skin); p.R(12, 16, 1, 3, '#d9b08c'); p.R(10, 18, 1, 1, st); p.R(13, 18, 1, 1, st);
    p.R(7, 22, 10, 1, pk); p.M(8, 27, 3, 1, st); p.M(8, 29, 3, 1, st);
  } };

  S.c2 = { who: 'cl', name: '鏡中雙子', note: '半身銀白、半身墨黑，手持圓鏡', draw(p) {
    const li = '#eef1f8', l2 = '#b9c0d4', dk = '#2b2d45', d2 = '#17182a', pk = '#ff5fa2', p2 = '#c2316f', gold = '#f2c14e';
    p.R(4, 5, 3, 16, li); p.R(4, 17, 2, 4, l2); p.R(17, 5, 3, 16, dk); p.R(18, 17, 2, 4, d2);
    p.R(7, 5, 5, 8, '#f6dcc2'); p.R(8, 13, 4, 1, '#d9b394'); p.R(12, 5, 5, 8, '#8f86b8'); p.R(12, 13, 4, 1, '#6d6596');
    p.R(6, 2, 6, 4, li); p.R(8, 1, 4, 1, li); p.R(12, 2, 6, 4, dk); p.R(12, 1, 4, 1, dk); p.R(7, 6, 2, 2, li); p.R(15, 6, 2, 2, dk); p.R(8, 2, 3, 1, '#ffffff'); p.R(13, 2, 3, 1, '#4a4f78');
    p.R(9, 9, 2, 2, d2); p.R(9, 9, 1, 1, '#ffffff'); p.R(13, 9, 2, 2, pk); p.R(13, 9, 1, 1, '#ffffff'); p.R(10, 12, 2, 1, '#c98a7a'); p.R(12, 12, 2, 1, pk);
    p.R(10, 14, 2, 1, '#d9b394'); p.R(12, 14, 2, 1, '#6d6596');
    p.R(7, 15, 5, 14, li); p.R(5, 16, 2, 7, li); p.R(6, 24, 1, 5, li); p.R(12, 15, 5, 14, dk); p.R(17, 16, 2, 7, dk); p.R(17, 24, 1, 5, dk);
    p.R(8, 21, 1, 8, l2); p.R(15, 21, 1, 8, d2); p.R(11, 15, 1, 14, pk); p.R(12, 15, 1, 14, p2); p.R(7, 20, 5, 1, d2); p.R(12, 20, 5, 1, li); p.R(6, 28, 6, 1, dk); p.R(12, 28, 6, 1, li);
    p.R(5, 23, 2, 1, '#f6dcc2'); p.R(17, 23, 2, 1, '#8f86b8'); p.R(8, 29, 3, 3, d2); p.R(13, 29, 3, 3, l2);
    p.R(20, 12, 5, 1, gold); p.R(19, 13, 7, 7, gold); p.R(20, 20, 5, 1, gold); p.R(20, 14, 5, 5, '#a9d8ee'); p.R(21, 14, 2, 2, '#ffffff'); p.R(23, 17, 1, 1, pk); p.R(22, 21, 1, 6, '#b98a1c');
  } };

  S.c3 = { who: 'cl', name: '複製人七號', note: '銀白連身衣、額頭條碼、胸口編號 7、背後管線', draw(p) {
    const su = '#e8ecf5', s2 = '#aab3c8', s3 = '#6a738c', skin = '#e9d2c4', sh = '#bfa396', pk = '#ff5fa2', p2 = '#c2316f', dk = '#1f2136';
    p.M(2, 13, 2, 8, s3); p.M(3, 12, 3, 2, s3); p.M(2, 15, 2, 2, pk); p.M(3, 20, 3, 2, s3);
    face(p, skin, sh, null); p.R(8, 3, 8, 2, skin); p.R(9, 2, 6, 1, skin); p.R(9, 3, 3, 1, '#fbeee6');
    [10, 12, 13, 15].forEach(x => p.R(x, 4, 1, 2, dk)); p.R(6, 8, 12, 3, dk); p.R(7, 9, 4, 1, pk); p.R(13, 9, 4, 1, pk); p.R(7, 9, 1, 1, '#ffffff'); p.R(13, 9, 1, 1, '#ffffff'); p.R(11, 12, 3, 1, sh);
    p.M(5, 7, 1, 5, s2);
    body(p, { shade: s3, cloth: su, skin: s2, pants: su, shoes: dk });
    p.R(7, 14, 10, 1, dk); p.M(4, 15, 3, 3, s2); p.M(5, 19, 2, 1, pk); p.M(7, 15, 1, 8, s2);
    p.R(9, 16, 6, 6, dk); p.R(10, 17, 4, 1, pk); p.R(13, 18, 1, 1, pk); p.R(12, 19, 1, 2, pk);
    p.R(7, 22, 10, 1, s3); p.M(8, 26, 3, 1, s2); p.M(8, 27, 3, 1, pk); p.M(10, 23, 1, 7, s2);
  } };

  S.c4 = { who: 'cl', name: '影傀儡師', note: '桃紅長髮、黑斗篷，用絲線操控兩個迷你自己', draw(p) {
    const hair = '#ff7fb2', h2 = '#c2437a', skin = '#f3dccb', sh = '#caa493', cl = '#26273d', c2 = '#151626', lin = '#7a4fae', st = '#dfe5f2', gold = '#f2c14e';
    p.M(5, 5, 2, 13, hair); p.M(5, 15, 1, 5, h2);
    face(p, skin, sh, '#5b2a86');
    p.R(6, 3, 12, 3, hair); p.R(8, 2, 8, 1, hair); p.R(7, 6, 4, 2, hair); p.R(15, 6, 2, 1, hair); p.R(9, 3, 5, 1, '#ffc0da'); p.R(14, 0, 4, 3, cl); p.R(13, 2, 6, 1, gold); p.R(11, 12, 3, 1, '#b8325f');
    p.R(10, 14, 4, 1, sh);
    p.R(6, 15, 12, 15, cl); p.M(3, 15, 3, 3, cl); p.M(5, 18, 1, 12, cl); p.R(8, 15, 8, 2, st); p.R(11, 17, 2, 13, lin); p.R(11, 16, 2, 2, '#ff5fa2'); p.M(7, 18, 1, 11, c2); p.R(5, 29, 14, 1, h2); p.M(8, 30, 3, 2, c2);
    p.M(0, 14, 4, 2, cl); p.M(-1, 13, 2, 2, skin); p.M(-3, 12, 7, 1, '#8a5a3a');
    p.M(-3, 13, 1, 8, st); p.M(3, 13, 1, 8, st);
    [-3, 20].forEach(x => { p.R(x + 1, 20, 5, 5, skin); p.R(x + 1, 19, 5, 2, hair); p.R(x, 20, 1, 4, hair); p.R(x + 6, 20, 1, 4, hair); p.R(x + 2, 22, 1, 1, '#5b2a86'); p.R(x + 4, 22, 1, 1, '#5b2a86'); p.R(x + 1, 25, 5, 4, cl); p.R(x + 3, 25, 1, 4, '#ff5fa2'); p.R(x + 1, 29, 2, 1, c2); p.R(x + 4, 29, 2, 1, c2); });
  } };

  function render(id, scale) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'); S[id].draw(pen(g)); finish(g);
    c.style.width = (W * scale) + 'px'; c.style.height = (H * scale) + 'px'; c.style.imageRendering = 'pixelated';
    return c;
  }
  window.BKTO_CHARS = { list: S, render, W, H };
})();
