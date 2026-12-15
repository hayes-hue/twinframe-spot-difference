// Twinframe scenes: every picture is a list of small drawn objects.
// A difference mutates one object on the right-hand copy (colour, size,
// position, or removal), so both panels always render from the same data.

const O = (k, x, y, s, c, c2) => ({ k, x, y, s, c, c2: c2 || c });

export const SCENES = [
  {
    id: 'harbor', name: 'Harbor Morning',
    blurb: 'Fishing boats, gulls and a lighthouse at first light.',
    sky: ['#f7c873', '#f2e3c2'], ground: '#3e7ea6', groundY: 300,
    objects: [
      O('sun', 70, 66, 34, '#ffdf6b'), O('cloud', 190, 58, 30, '#fff6e3'), O('cloud', 420, 44, 24, '#fff6e3'),
      O('bird', 300, 90, 12, '#33506b'), O('bird', 348, 118, 10, '#33506b'), O('bird', 130, 130, 10, '#33506b'),
      O('lighthouse', 492, 196, 58, '#d64541', '#f6f1e3'), O('house', 70, 252, 44, '#e8dcc0', '#b5533c'),
      O('house', 168, 262, 36, '#d9e6dd', '#4d7a68'), O('tree', 262, 252, 34, '#4d7a4f'),
      O('boat', 120, 338, 46, '#b5533c', '#f6f1e3'), O('boat', 300, 356, 54, '#33506b', '#ffd98a'),
      O('boat', 452, 340, 40, '#4d7a68', '#f6f1e3'), O('fish', 210, 392, 16, '#ffd98a'),
      O('fish', 392, 398, 14, '#f2a65a'), O('buoy', 36, 376, 16, '#d64541', '#f6f1e3'),
      O('lamp', 330, 262, 30, '#33506b', '#ffe9a3'), O('crate', 228, 292, 20, '#a9713f'),
      O('barrel', 408, 292, 18, '#8a5a33'), O('flag', 492, 128, 18, '#d64541'),
      O('star', 520, 60, 10, '#fff3c4'), O('wave', 80, 404, 22, '#cfe8f5'), O('wave', 500, 404, 22, '#cfe8f5'),
    ],
  },
  {
    id: 'garden', name: 'Garden Party',
    blurb: 'Bunting, balloons and a very proud cat among the flowers.',
    sky: ['#a8d8f0', '#e8f6e3'], ground: '#7fb069', groundY: 310,
    objects: [
      O('sun', 500, 60, 32, '#ffdf6b'), O('cloud', 120, 56, 28, '#ffffff'), O('cloud', 330, 42, 22, '#ffffff'),
      O('tree', 66, 216, 62, '#3f7a45'), O('tree', 500, 226, 52, '#4d8a52'),
      O('house', 280, 238, 58, '#fdf3d8', '#d64541'), O('balloon', 150, 130, 24, '#d64541'),
      O('balloon', 196, 104, 20, '#f2a65a'), O('balloon', 420, 120, 22, '#7a5fa8'),
      O('flower', 90, 356, 16, '#e86a92'), O('flower', 150, 384, 14, '#f2d16b'), O('flower', 430, 366, 16, '#e86a92'),
      O('flower', 486, 392, 14, '#ffffff'), O('flower', 250, 392, 14, '#b388eb'),
      O('cat', 340, 356, 30, '#f2a65a', '#33506b'), O('bird', 240, 120, 11, '#33506b'),
      O('butterfly', 180, 220, 14, '#b388eb'), O('butterfly', 392, 200, 12, '#f2d16b'),
      O('table', 120, 300, 34, '#a9713f', '#f6f1e3'), O('cup', 104, 282, 10, '#d64541'),
      O('cup', 138, 282, 10, '#33506b'), O('flag', 280, 168, 16, '#f2d16b'),
      O('lamp', 40, 300, 30, '#33506b', '#ffe9a3'), O('bush', 520, 330, 26, '#4d8a52'),
      O('bush', 36, 392, 24, '#3f7a45'), O('star', 60, 44, 9, '#fff3c4'),
    ],
  },
  {
    id: 'kitchen', name: 'Cozy Kitchen',
    blurb: 'Pots, jars and a window full of morning.',
    sky: ['#f6e7c8', '#f6e7c8'], ground: '#b08968', groundY: 330,
    objects: [
      O('window', 120, 120, 64, '#a8d8f0', '#8a5a33'), O('sun', 92, 92, 16, '#ffdf6b'),
      O('clock', 300, 84, 30, '#f6f1e3', '#33506b'), O('lamp', 452, 96, 34, '#d64541', '#ffe9a3'),
      O('shelf', 300, 168, 70, '#8a5a33'), O('jar', 252, 140, 16, '#e86a92'), O('jar', 292, 140, 16, '#7fb069'),
      O('jar', 332, 140, 16, '#f2d16b'), O('pot', 452, 286, 30, '#33506b', '#93a7bf'),
      O('kettle', 120, 292, 28, '#d64541', '#33506b'), O('table', 280, 316, 64, '#a9713f', '#f6f1e3'),
      O('cup', 238, 296, 12, '#7a5fa8'), O('cup', 320, 296, 12, '#d64541'),
      O('cake', 280, 282, 24, '#f2c6d8', '#d64541'), O('cat', 470, 372, 28, '#8a8f98', '#33506b'),
      O('plant', 52, 300, 26, '#4d8a52', '#b5533c'), O('book', 400, 196, 18, '#33506b'),
      O('book', 428, 196, 18, '#d64541'), O('picture', 452, 196, 30, '#a8d8f0', '#8a5a33'),
      O('flower', 120, 196, 14, '#e86a92'), O('chair', 196, 348, 30, '#8a5a33'),
      O('chair', 366, 348, 30, '#8a5a33'), O('rug', 280, 398, 60, '#b5533c', '#f2d16b'),
      O('star', 520, 48, 10, '#f2d16b'), O('bird', 150, 120, 10, '#33506b'),
    ],
  },
  {
    id: 'space', name: 'Orbit Station',
    blurb: 'A rocket, a ringed planet and one small astronaut.',
    sky: ['#141b33', '#2a3560'], ground: '#3c4668', groundY: 356,
    objects: [
      O('planet', 452, 104, 52, '#e8a2c0', '#f2d16b'), O('moon', 84, 76, 30, '#f2ead8'),
      O('rocket', 250, 190, 66, '#f6f1e3', '#d64541'), O('astronaut', 140, 300, 34, '#f6f1e3', '#d64541'),
      O('star', 180, 60, 10, '#fff3c4'), O('star', 330, 48, 8, '#ffffff'), O('star', 520, 210, 9, '#fff3c4'),
      O('star', 60, 190, 8, '#ffffff'), O('star', 386, 150, 7, '#ffffff'), O('star', 120, 140, 7, '#fff3c4'),
      O('satellite', 368, 262, 30, '#93a7bf', '#33506b'), O('flag', 250, 330, 20, '#d64541'),
      O('rock', 90, 392, 22, '#6b7694'), O('rock', 470, 396, 26, '#6b7694'), O('rock', 330, 402, 18, '#59637f'),
      O('dome', 452, 322, 40, '#a8d8f0', '#33506b'), O('lamp', 196, 356, 24, '#33506b', '#ffe9a3'),
      O('comet', 320, 96, 18, '#a8e6f0'), O('planet', 70, 268, 20, '#7fb069', '#4d7a4f'),
      O('crate', 540, 356, 18, '#a9713f'), O('barrel', 36, 340, 16, '#8a5a33'),
      O('bird', 430, 180, 9, '#a8e6f0'), O('flower', 250, 392, 12, '#e86a92'),
    ],
  },
  {
    id: 'market', name: 'Night Market',
    blurb: 'Lanterns, stalls and snacks under a violet sky.',
    sky: ['#3a2a5e', '#7a4a7e'], ground: '#4a3560', groundY: 326,
    objects: [
      O('moon', 512, 58, 28, '#f2ead8'), O('star', 80, 52, 9, '#fff3c4'), O('star', 240, 40, 8, '#ffffff'),
      O('star', 400, 66, 8, '#fff3c4'), O('lantern', 90, 128, 20, '#d64541'), O('lantern', 190, 108, 18, '#f2a65a'),
      O('lantern', 290, 128, 20, '#f2d16b'), O('lantern', 390, 108, 18, '#e86a92'), O('lantern', 486, 132, 20, '#d64541'),
      O('stall', 120, 262, 62, '#b5533c', '#f2d16b'), O('stall', 300, 262, 62, '#33506b', '#f6f1e3'),
      O('stall', 472, 262, 56, '#4d7a68', '#ffd98a'), O('crate', 70, 356, 22, '#a9713f'),
      O('crate', 180, 366, 20, '#8a5a33'), O('barrel', 252, 356, 18, '#8a5a33'),
      O('cat', 392, 372, 26, '#f2ead8', '#d64541'), O('lamp', 36, 300, 30, '#33506b', '#ffe9a3'),
      O('lamp', 532, 300, 30, '#33506b', '#ffe9a3'), O('balloon', 210, 196, 18, '#7a5fa8'),
      O('flag', 300, 186, 16, '#f2d16b'), O('cup', 300, 300, 12, '#d64541'),
      O('cake', 120, 302, 20, '#f2c6d8', '#d64541'), O('jar', 472, 302, 16, '#7fb069'),
      O('bush', 520, 392, 24, '#3f5a45'), O('flower', 60, 398, 13, '#e86a92'),
    ],
  },
  {
    id: 'winter', name: 'First Snow',
    blurb: 'A snowman, a cabin and lights in the pines.',
    sky: ['#b8d4ea', '#eef6fb'], ground: '#ffffff', groundY: 318,
    objects: [
      O('sun', 76, 62, 28, '#ffdf6b'), O('cloud', 240, 54, 26, '#ffffff'), O('cloud', 440, 70, 22, '#ffffff'),
      O('pine', 60, 238, 62, '#2f5d46'), O('pine', 512, 228, 70, '#2f5d46'), O('pine', 452, 258, 44, '#3a7054'),
      O('cabin', 180, 262, 58, '#a9713f', '#f6f1e3'), O('snowman', 356, 292, 46, '#ffffff', '#d64541'),
      O('lamp', 282, 300, 30, '#33506b', '#ffe9a3'), O('bird', 330, 110, 11, '#d64541'),
      O('bird', 140, 130, 10, '#33506b'), O('sled', 120, 372, 34, '#d64541', '#8a5a33'),
      O('cat', 470, 378, 26, '#f2a65a', '#33506b'), O('star', 356, 60, 10, '#fff3c4'),
      O('balloon', 420, 150, 18, '#7a5fa8'), O('crate', 240, 366, 20, '#a9713f'),
      O('barrel', 60, 356, 18, '#8a5a33'), O('flower', 520, 392, 12, '#e86a92'),
      O('flag', 356, 222, 15, '#f2d16b'), O('bush', 36, 398, 24, '#dfeef7'),
      O('rock', 300, 400, 18, '#b8c9d6'), O('cup', 180, 330, 11, '#d64541'),
      O('lantern', 512, 150, 17, '#f2a65a'), O('moon', 520, 44, 18, '#f2ead8'),
    ],
  },
];

function circle(ctx, x, y, r, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
function rect(ctx, x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }
function tri(ctx, x, y, w, h, c) {
  ctx.fillStyle = c; ctx.beginPath();
  ctx.moveTo(x, y - h); ctx.lineTo(x - w / 2, y); ctx.lineTo(x + w / 2, y); ctx.closePath(); ctx.fill();
}

export function drawObject(ctx, o) {
  const { k, x, y, s, c, c2 } = o;
  ctx.save(); ctx.translate(x, y);
  switch (k) {
    case 'sun': circle(ctx, 0, 0, s * .55, c); ctx.strokeStyle = c; ctx.lineWidth = 4;
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * s * .7, Math.sin(a) * s * .7); ctx.lineTo(Math.cos(a) * s, Math.sin(a) * s); ctx.stroke(); } break;
    case 'moon': circle(ctx, 0, 0, s * .7, c); circle(ctx, s * .35, -s * .2, s * .55, 'rgba(0,0,0,0)'); ctx.globalCompositeOperation = 'destination-out'; circle(ctx, s * .4, -s * .25, s * .55, '#000'); ctx.globalCompositeOperation = 'source-over'; break;
    case 'cloud': circle(ctx, -s * .5, 4, s * .5, c); circle(ctx, 0, -4, s * .65, c); circle(ctx, s * .55, 4, s * .5, c); rect(ctx, -s, 0, s * 2, s * .45, c); break;
    case 'bird': ctx.strokeStyle = c; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(-s * .55, 0, s * .55, Math.PI * 1.15, Math.PI * 1.95); ctx.stroke(); ctx.beginPath(); ctx.arc(s * .55, 0, s * .55, Math.PI * 1.05, Math.PI * 1.85); ctx.stroke(); break;
    case 'star': ctx.fillStyle = c; ctx.beginPath();
      for (let i = 0; i < 10; i++) { const r = i % 2 ? s * .45 : s, a = i * Math.PI / 5 - Math.PI / 2; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
      ctx.closePath(); ctx.fill(); break;
    case 'tree': rect(ctx, -4, 0, 8, s * .8, '#7a4a2b'); circle(ctx, 0, -s * .35, s * .62, c); circle(ctx, -s * .45, 0, s * .42, c); circle(ctx, s * .45, 0, s * .42, c); break;
    case 'pine': rect(ctx, -4, s * .3, 8, s * .5, '#7a4a2b'); tri(ctx, 0, s * .45, s * 1.15, s * .75, c); tri(ctx, 0, -s * .05, s * .9, s * .7, c); tri(ctx, 0, -s * .5, s * .62, s * .62, c); circle(ctx, -s * .3, s * .1, 4, '#f2d16b'); circle(ctx, s * .28, -s * .25, 4, '#d64541'); break;
    case 'bush': circle(ctx, -s * .5, 4, s * .5, c); circle(ctx, 0, -4, s * .62, c); circle(ctx, s * .5, 4, s * .5, c); break;
    case 'flower': rect(ctx, -2, 0, 4, s, '#4d8a52'); for (let i = 0; i < 5; i++) { const a = i * 1.256; circle(ctx, Math.cos(a) * s * .45, -s * .35 + Math.sin(a) * s * .45, s * .34, c); } circle(ctx, 0, -s * .35, s * .3, '#f2d16b'); break;
    case 'house': case 'cabin': rect(ctx, -s * .8, -s * .2, s * 1.6, s * 1.05, c); tri(ctx, 0, -s * .15, s * 1.95, s * .8, c2); rect(ctx, -s * .18, s * .25, s * .36, s * .6, '#6b4226'); rect(ctx, -s * .62, s * .05, s * .34, s * .34, '#ffe9a3'); rect(ctx, s * .3, s * .05, s * .34, s * .34, '#ffe9a3'); if (k === 'cabin') rect(ctx, s * .42, -s * .95, s * .24, s * .5, '#8a8f98'); break;
    case 'lighthouse': rect(ctx, -s * .3, -s * .4, s * .6, s * 1.5, c2); rect(ctx, -s * .3, -s * .05, s * .6, s * .32, c); rect(ctx, -s * .3, s * .55, s * .6, s * .32, c); rect(ctx, -s * .36, -s * .72, s * .72, s * .34, '#33506b'); circle(ctx, 0, -s * .55, s * .17, '#ffe9a3'); tri(ctx, 0, -s * .7, s * .85, s * .4, c); break;
    case 'boat': ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-s, 0); ctx.lineTo(s, 0); ctx.lineTo(s * .65, s * .5); ctx.lineTo(-s * .65, s * .5); ctx.closePath(); ctx.fill(); rect(ctx, -2, -s * 1.25, 4, s * 1.25, '#6b4226'); tri(ctx, s * .42, 0, s * .8, s * 1.2, c2); break;
    case 'fish': ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, 0, s, s * .5, 0, 0, 7); ctx.fill(); tri(ctx, s * 1.15, s * .45, s * .7, s * .9, c); circle(ctx, -s * .5, -2, 3, '#17202b'); break;
    case 'wave': ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(-s * .5, 0, s * .5, Math.PI, 0); ctx.stroke(); ctx.beginPath(); ctx.arc(s * .5, 0, s * .5, Math.PI, 0); ctx.stroke(); break;
    case 'buoy': tri(ctx, 0, s * .6, s * 1.1, s * 1.3, c); rect(ctx, -s * .42, -s * .05, s * .84, s * .3, c2); circle(ctx, 0, -s * .75, s * .2, c2); break;
    case 'lamp': rect(ctx, -3, -s, 6, s * 1.7, c); circle(ctx, 0, -s * 1.15, s * .34, c2); rect(ctx, -s * .42, -s * 1.62, s * .84, s * .2, c); break;
    case 'crate': rect(ctx, -s * .7, -s * .7, s * 1.4, s * 1.4, c); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 3; ctx.strokeRect(-s * .7, -s * .7, s * 1.4, s * 1.4); ctx.beginPath(); ctx.moveTo(-s * .7, -s * .7); ctx.lineTo(s * .7, s * .7); ctx.moveTo(s * .7, -s * .7); ctx.lineTo(-s * .7, s * .7); ctx.stroke(); break;
    case 'barrel': ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, 0, s * .62, s * .85, 0, 0, 7); ctx.fill(); rect(ctx, -s * .62, -s * .35, s * 1.24, 5, 'rgba(0,0,0,.3)'); rect(ctx, -s * .62, s * .3, s * 1.24, 5, 'rgba(0,0,0,.3)'); break;
    case 'flag': rect(ctx, -2, -s, 4, s * 1.9, '#6b4226'); tri(ctx, s * .55, -s * .35, s * 1.1, s * .75, c); break;
    case 'balloon': circle(ctx, 0, -s * .3, s * .75, c); tri(ctx, 0, s * .62, s * .3, s * .3, c); ctx.strokeStyle = '#555'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, s * .6); ctx.quadraticCurveTo(s * .3, s * 1.1, 0, s * 1.6); ctx.stroke(); break;
    case 'cat': ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, s * .3, s * .75, s * .55, 0, 0, 7); ctx.fill(); circle(ctx, -s * .55, -s * .25, s * .45, c); tri(ctx, -s * .85, -s * .5, s * .35, s * .45, c); tri(ctx, -s * .3, -s * .55, s * .35, s * .45, c); circle(ctx, -s * .68, -s * .28, 3.5, '#17202b'); circle(ctx, -s * .42, -s * .28, 3.5, '#17202b'); ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(s * .85, 0, s * .45, -1.2, 1.4); ctx.stroke(); circle(ctx, -s * .55, s * .12, s * .13, c2); break;
    case 'butterfly': ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(-s * .5, -s * .25, s * .55, s * .38, -.6, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(s * .5, -s * .25, s * .55, s * .38, .6, 0, 7); ctx.fill(); rect(ctx, -2.5, -s * .6, 5, s * 1.1, '#33506b'); break;
    case 'table': rect(ctx, -s, -s * .25, s * 2, s * .22, c2); rect(ctx, -s * .85, 0, 7, s * .9, c); rect(ctx, s * .85 - 7, 0, 7, s * .9, c); break;
    case 'cup': rect(ctx, -s * .6, -s * .5, s * 1.2, s, c); ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(s * .75, 0, s * .38, -1.2, 1.2); ctx.stroke(); break;
    case 'window': rect(ctx, -s * .75, -s * .75, s * 1.5, s * 1.5, c2); rect(ctx, -s * .62, -s * .62, s * 1.24, s * 1.24, c); rect(ctx, -3, -s * .62, 6, s * 1.24, c2); rect(ctx, -s * .62, -3, s * 1.24, 6, c2); break;
    case 'clock': circle(ctx, 0, 0, s * .8, c); ctx.strokeStyle = c2; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, s * .8, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -s * .55); ctx.moveTo(0, 0); ctx.lineTo(s * .4, s * .2); ctx.stroke(); break;
    case 'shelf': rect(ctx, -s, 0, s * 2, 8, c); rect(ctx, -s * .8, 8, 6, s * .4, c); rect(ctx, s * .8 - 6, 8, 6, s * .4, c); break;
    case 'jar': rect(ctx, -s * .55, -s * .7, s * 1.1, s * 1.4, c); rect(ctx, -s * .62, -s * .95, s * 1.24, s * .3, '#8a5a33'); circle(ctx, 0, 0, s * .3, 'rgba(255,255,255,.55)'); break;
    case 'pot': rect(ctx, -s * .8, -s * .4, s * 1.6, s, c); rect(ctx, -s * .9, -s * .62, s * 1.8, s * .24, c2); circle(ctx, 0, -s * .78, s * .18, c2); break;
    case 'kettle': ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, 0, s * .8, s * .65, 0, 0, 7); ctx.fill(); tri(ctx, s * .95, s * .1, s * .55, s * .7, c); ctx.strokeStyle = c2; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, -s * .35, s * .55, Math.PI, 0); ctx.stroke(); break;
    case 'cake': rect(ctx, -s * .85, -s * .1, s * 1.7, s * .65, c); rect(ctx, -s * .85, -s * .35, s * 1.7, s * .28, c2); circle(ctx, 0, -s * .55, s * .2, c2); rect(ctx, -2, -s * .95, 4, s * .4, '#f2d16b'); circle(ctx, 0, -s * 1.05, s * .13, '#ff9d3c'); break;
    case 'plant': tri(ctx, 0, s * .8, s * 1.1, s * .9, c2); circle(ctx, -s * .4, -s * .35, s * .42, c); circle(ctx, s * .4, -s * .35, s * .42, c); circle(ctx, 0, -s * .7, s * .45, c); break;
    case 'book': rect(ctx, -s * .45, -s * .8, s * .9, s * 1.6, c); rect(ctx, -s * .45, -s * .8, s * .22, s * 1.6, 'rgba(255,255,255,.5)'); break;
    case 'picture': rect(ctx, -s * .8, -s * .65, s * 1.6, s * 1.3, c2); rect(ctx, -s * .65, -s * .5, s * 1.3, s, c); tri(ctx, -s * .2, s * .5, s * .8, s * .7, '#4d8a52'); circle(ctx, s * .35, -s * .25, s * .18, '#ffdf6b'); break;
    case 'chair': rect(ctx, -s * .55, -s * .9, s * .18, s * 1.1, c); rect(ctx, -s * .55, -s * .1, s * 1.1, s * .18, c); rect(ctx, -s * .5, 0, 6, s * .85, c); rect(ctx, s * .45, 0, 6, s * .85, c); break;
    case 'rug': ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, 0, s, s * .32, 0, 0, 7); ctx.fill(); ctx.strokeStyle = c2; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, 0, s * .72, s * .2, 0, 0, 7); ctx.stroke(); break;
    case 'planet': circle(ctx, 0, 0, s * .62, c); ctx.strokeStyle = c2; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, s * .12, s * 1.05, s * .3, -.25, 0, 7); ctx.stroke(); circle(ctx, -s * .25, -s * .2, s * .16, 'rgba(255,255,255,.45)'); break;
    case 'rocket': ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, -s * .2, s * .42, s * .95, 0, 0, 7); ctx.fill(); tri(ctx, -s * .55, s * .75, s * .55, s * .8, c2); tri(ctx, s * .55, s * .75, s * .55, s * .8, c2); circle(ctx, 0, -s * .45, s * .2, '#a8d8f0'); rect(ctx, -s * .42, s * .28, s * .84, s * .2, c2); tri(ctx, 0, s * 1.25, s * .5, s * .65, '#ff9d3c'); break;
    case 'astronaut': circle(ctx, 0, -s * .55, s * .48, c); circle(ctx, 0, -s * .55, s * .34, '#33506b'); rect(ctx, -s * .42, -s * .1, s * .84, s * .85, c); rect(ctx, -s * .25, s * .05, s * .5, s * .4, c2); rect(ctx, -s * .75, -s * .05, s * .3, s * .7, c); rect(ctx, s * .45, -s * .05, s * .3, s * .7, c); rect(ctx, -s * .38, s * .75, s * .3, s * .55, c); rect(ctx, s * .08, s * .75, s * .3, s * .55, c); break;
    case 'satellite': rect(ctx, -s * .35, -s * .35, s * .7, s * .7, c); rect(ctx, -s * 1.25, -s * .28, s * .8, s * .56, c2); rect(ctx, s * .45, -s * .28, s * .8, s * .56, c2); circle(ctx, 0, 0, s * .16, '#ffe9a3'); break;
    case 'rock': ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-s, s * .5); ctx.lineTo(-s * .5, -s * .45); ctx.lineTo(s * .35, -s * .65); ctx.lineTo(s, s * .1); ctx.lineTo(s * .7, s * .5); ctx.closePath(); ctx.fill(); break;
    case 'dome': ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, s * .5, s * .95, Math.PI, 0); ctx.fill(); rect(ctx, -s * .2, s * .05, s * .4, s * .45, c2); break;
    case 'comet': circle(ctx, s * .4, -s * .2, s * .42, c); ctx.strokeStyle = c; ctx.lineWidth = 5; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(s * .2, -s * .1 + i * 6); ctx.lineTo(-s * 1.2, s * .5 + i * 9); ctx.stroke(); } break;
    case 'lantern': ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -s * 1.7); ctx.lineTo(0, -s * .8); ctx.stroke(); ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, 0, s * .68, s * .85, 0, 0, 7); ctx.fill(); rect(ctx, -s * .4, -s * .95, s * .8, s * .18, '#8a5a33'); rect(ctx, -s * .4, s * .8, s * .8, s * .18, '#8a5a33'); circle(ctx, 0, 0, s * .3, 'rgba(255,233,163,.8)'); break;
    case 'stall': rect(ctx, -s * .85, -s * .1, s * 1.7, s * 1.05, '#8a5a33'); for (let i = 0; i < 5; i++) rect(ctx, -s + i * s * .4, -s * .78, s * .4, s * .62, i % 2 ? c2 : c); rect(ctx, -s * .7, s * .25, s * 1.4, s * .22, c2); break;
    case 'pine2': break;
    case 'snowman': circle(ctx, 0, s * .45, s * .62, c); circle(ctx, 0, -s * .35, s * .44, c); circle(ctx, -s * .15, -s * .45, 3.5, '#17202b'); circle(ctx, s * .15, -s * .45, 3.5, '#17202b'); tri(ctx, s * .3, -s * .18, s * .45, s * .22, '#f2792f'); rect(ctx, -s * .48, -s * .08, s * .96, s * .22, c2); circle(ctx, 0, s * .3, 4, '#17202b'); circle(ctx, 0, s * .58, 4, '#17202b'); break;
    case 'sled': rect(ctx, -s, -s * .15, s * 2, s * .22, c); ctx.strokeStyle = c2; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-s * 1.05, s * .45); ctx.lineTo(s * .9, s * .45); ctx.quadraticCurveTo(s * 1.25, s * .45, s * 1.2, s * .05); ctx.stroke(); rect(ctx, -s * .6, 0, 6, s * .45, c2); rect(ctx, s * .5, 0, 6, s * .45, c2); break;
    default: circle(ctx, 0, 0, s * .6, c);
  }
  ctx.restore();
}

export function drawScene(ctx, scene, objects) {
  const g = ctx.createLinearGradient(0, 0, 0, 420);
  g.addColorStop(0, scene.sky[0]); g.addColorStop(1, scene.sky[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 560, 420);
  ctx.fillStyle = scene.ground; ctx.fillRect(0, scene.groundY, 560, 420 - scene.groundY);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(0, scene.groundY, 560, 4);
  for (const o of objects) if (o) drawObject(ctx, o);
}
