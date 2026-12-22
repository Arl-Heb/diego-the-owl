// Draws the chat with Diego at the top of the README. Run with: node scripts/readme.mjs
// GitHub doesn't run scripts in a README, so each answer is its own moving picture inside a fold,
// and pressing the question opens it. Every picture has a wide version and a narrow one for phones.
// The owl is the real one: scripts/readme/*.webp are photos of owl.html at different angles.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

mkdirSync('readme', { recursive: true });
const file = name => readFileSync(`scripts/readme/${name}`);
const base64 = name => file(name).toString('base64');
const WIDTHS = JSON.parse(file('letter-widths.json'));

const C = { yellow: '#ffd24d', navy: '#16324a', blue: '#2b7ba0', sky: '#a9d6ea', orange: '#f0982c', cream: '#fff3cf' };

// What Diego is made of, not counting his branch. Counted from the meshes in owl.html
const PARTS = { balls: 328, gems: 108, cones: 7, rings: 4, discs: 2, tubes: 2 };
const TOTAL = Object.values(PARTS).reduce((a, b) => a + b, 0);

// ─── Photos ───────────────────────────────────────────────────────────────────
// Each file is a grid of frames
const PHOTOS = {
  look: { cols: 5, count: 15, w: 330, h: 450 },   // -42 to 30 degrees in steps of 6, then two blinks
  face: { cols: 3, count: 6, w: 330, h: 300 },    // head and chest: far left, left, front, right, far right, blink
  spin: { cols: 6, count: 24, w: 270, h: 368 },   // once round
};
const turn = degrees => Math.round((degrees + 42) / 6);
const BLINK = 13;

// ─── Small helpers ────────────────────────────────────────────────────────────
const n = v => String(Math.round(v * 100) / 100);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const measure = (words, size, weight = 600) => [...words].reduce((sum, c) => sum + (WIDTHS[weight][c] ?? 0.6), 0) * size;
const text = (x, y, words, size, fill, weight = 600, more = '') =>
  `<text x="${n(x)}" y="${n(y)}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${more}>${esc(words)}</text>`;

function fill(words, size, room) {
  const lines = [];
  let line = '';
  for (const word of words.split(' ')) {
    const longer = line ? `${line} ${word}` : word;
    if (line && measure(longer, size) > room) { lines.push(line); line = word; } else line = longer;
  }
  return [...lines, line];
}

// Same number of lines, but evened out so no word is left on its own
function wrap(words, size, room) {
  const count = fill(words, size, room).length;
  let narrow = room;
  while (fill(words, size, narrow - 4).length === count && narrow > room / 3) narrow -= 4;
  return fill(words, size, narrow);
}

const svg = (w, h, title, css, body) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${n(h)}" viewBox="0 0 ${w} ${n(h)}" role="img">
<title>${esc(title)}</title>
<style>
@font-face{font-family:'Baloo 2';font-weight:600;src:url(data:font/woff2;base64,${base64('baloo-2-600.woff2')}) format('woff2')}
@font-face{font-family:'Baloo 2';font-weight:800;src:url(data:font/woff2;base64,${base64('baloo-2-800.woff2')}) format('woff2')}
text{font-family:'Baloo 2','Trebuchet MS',sans-serif}
${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
${body}
</svg>
`;

// ─── Diego ────────────────────────────────────────────────────────────────────
// poses is a list of [seconds, frame]. He holds each one until the next
function diego(photo, poses, seconds, x, y, w) {
  const { cols, count, w: fw, h: fh } = PHOTOS[photo];
  const at = f => `translate(${-(f % cols) * fw}px,${-Math.floor(f / cols) * fh}px)`;
  const steps = poses.map(([t, f]) => `${n(t / seconds * 100)}%{transform:${at(f)}}`).join('');
  return {
    css: `.owl{transform:${at(poses[0][1])};animation:owl ${seconds}s step-end infinite}@keyframes owl{${steps}100%{transform:${at(poses[0][1])}}}`,
    body: `<svg x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(w * fh / fw)}" viewBox="0 0 ${fw} ${fh}" overflow="hidden">`
      + `<image class="owl" width="${cols * fw}" height="${Math.ceil(count / cols) * fh}" xlink:href="data:image/webp;base64,${base64(`${photo}.webp`)}"/></svg>`,
  };
}

// Fills in the frames between angles so he turns instead of jumping
function glance(moves) {
  const poses = [];
  let now = moves[0][1];
  for (const [t, to] of moves) {
    if (to === 'blink') { poses.push([t, BLINK], [t + 0.14, turn(now)]); continue; }
    const steps = Math.abs(to - now) / 6;
    if (!steps) poses.push([t, turn(to)]);
    for (let i = 1; i <= steps; i++) poses.push([t + i * 0.05, turn(now + Math.sign(to - now) * 6 * i)]);
    now = to;
  }
  return poses;
}

// ─── Messages ─────────────────────────────────────────────────────────────────
// Each one shows three typing dots, then pops in. If again is on, the chat starts over after `seconds`
function messages(list, x, y, room, size, seconds, again) {
  const css = ['.pop,.dots{transform-box:fill-box;transform-origin:0 100%}.dots{opacity:0}',
    '.dot{animation:dot .9s ease-in-out infinite}@keyframes dot{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}}'];
  const out = [];
  const pad = size * 0.75;
  const lineH = size * 1.22;
  const p = t => n(t / seconds * 100);
  const run = again ? 'infinite' : '1 both';
  let top = y;
  list.forEach(([lands, words], i) => {
    const lines = wrap(words, size, room - pad * 2);
    const w = Math.max(...lines.map(l => measure(l, size))) + pad * 2;
    const h = lines.length * lineH + size * 0.72;
    const r = Math.min(size, h / 2);
    const bubble = (bw, bh, by) => `<path d="M${n(x + r)} ${n(by)}H${n(x + bw - r)}a${r} ${r} 0 0 1 ${r} ${r}V${n(by + bh - r)}a${r} ${r} 0 0 1 ${-r} ${r}H${n(x + 6)}a6 6 0 0 1 -6 -6V${n(by + r)}a${r} ${r} 0 0 1 ${r} ${-r}z" fill="#fff"/>`;
    const start = lands - 0.95;
    const end = again ? `97%{opacity:1;transform:none}100%{opacity:0;transform:none}` : '100%{opacity:1;transform:none}';
    css.push(`.m${i}{animation:m${i} ${seconds}s ${run}}@keyframes m${i}{0%,${p(lands)}%{opacity:0;transform:scale(.5)}${p(lands + 0.02)}%{opacity:1;transform:scale(.6)}${p(lands + 0.2)}%{opacity:1;transform:scale(1.05)}${p(lands + 0.32)}%{opacity:1;transform:none}${end}}`);
    css.push(`.d${i}{animation:d${i} ${seconds}s ${run}}@keyframes d${i}{0%,${p(start)}%{opacity:0}${p(start + 0.1)}%,${p(lands)}%{opacity:1}${p(lands + 0.02)}%,100%{opacity:0}}`);
    const small = size + size * 0.72;
    out.push(`<g class="dots d${i}">${bubble(size * 3.1, small, top)}${[0, 1, 2].map(k => `<circle class="dot" style="animation-delay:${k * 0.15}s" cx="${n(x + size * (0.95 + k * 0.6))}" cy="${n(top + small / 2)}" r="${n(size * 0.2)}" fill="${C.blue}"/>`).join('')}</g>`);
    out.push(`<g class="pop m${i}">${bubble(w, h, top)}${lines.map((l, k) => text(x + pad, top + size * 1.18 + k * lineH, l, size, C.navy)).join('')}</g>`);
    top += h + size * 0.45;
  });
  return { css: css.join('\n'), body: out.join(''), bottom: top - size * 0.45 };
}

const card = (w, h) => `<defs><clipPath id="card"><rect width="${w}" height="${n(h)}" rx="18"/></clipPath></defs>`;

// ─── The chat window at the top ───────────────────────────────────────────────
function hello(phone) {
  const w = phone ? 400 : 800;
  const h = phone ? 470 : 540;
  const bar = phone ? 62 : 76;
  const box = phone ? 58 : 68;
  const seconds = 14;
  const owlW = phone ? 252 : 306;
  const owl = diego('look', glance([[0, -6], [1, 18], [2.8, 30], [4, 18], [5.4, 'blink'], [7, -36], [8.6, -36], [8.7, 18], [10.6, 'blink'], [12, 30], [13.2, -6]]),
    seconds, phone ? -50 : 6, h - box - owlW * 450 / 330, owlW);
  const chat = messages([[1.1, "hoo's there?"], [2.7, 'oh. a visitor.'], [4.6, "I'm Diego. ask me things, I'm not busy."]],
    phone ? 180 : 336, phone ? 196 : 236, phone ? 208 : 430, phone ? 18 : 27, seconds, false);
  const big = phone ? 23 : 29;
  const label = phone ? 'Spin me' : 'Spin me in 3D';
  const labelSize = phone ? 17 : 21;
  const labelW = measure(label, labelSize, 800) + (phone ? 28 : 40);
  const labelH = phone ? 34 : 44;
  const prompt = 'Press a question below';
  const boxText = phone ? 17 : 21;
  const face = phone ? 20 : 26;
  const fx = phone ? 32 : 46;
  const css = `${owl.css}\n${chat.css}
.bob{animation:bob 2.9s ease-in-out infinite alternate}@keyframes bob{to{transform:translateY(5px)}}
.caret{animation:caret 1.1s steps(1) infinite}@keyframes caret{50%{opacity:0}}
.go{transform-box:fill-box;transform-origin:center;animation:go 2.4s ease-in-out infinite}@keyframes go{50%{transform:scale(1.05)}}`;
  const body = card(w, h) + `<g clip-path="url(#card)"><rect width="${w}" height="${h}" fill="${C.yellow}"/><g class="bob">${owl.body}</g>${chat.body}`
    // name bar, with a small drawing of his face
    + `<rect width="${w}" height="${bar}" fill="${C.navy}"/><g transform="translate(${fx} ${bar / 2}) scale(${face / 26})"><circle r="26" fill="${C.yellow}"/><path d="M-22 14a22 22 0 1 1 44 0a26 26 0 0 1 -44 0z" fill="#6fa8c9"/>`
    + [-9, 9].map(e => `<circle cx="${e}" cy="3" r="10" fill="#fff"/><circle cx="${e}" cy="3" r="7" fill="${C.orange}"/><circle cx="${e}" cy="3" r="3.6" fill="#2b1a14"/>`).join('') + '<path d="M-3.5 9h7l-3.5 8z" fill="#d9a441"/></g>'
    + text(fx + face + 14, bar / 2 - (phone ? 1 : 2), 'Diego', big, '#fff', 800)
    + text(fx + face + 14, bar / 2 + (phone ? 17 : 22), phone ? 'online. on a branch' : "always online. he's on a branch", phone ? 15 : 19, C.sky)
    + `<g class="go"><rect x="${n(w - labelW - 18)}" y="${(bar - labelH) / 2}" width="${n(labelW)}" height="${labelH}" rx="${labelH / 2}" fill="${C.orange}"/>`
    + text(w - labelW / 2 - 18, bar / 2 + labelSize * 0.34, label, labelSize, C.navy, 800, 'text-anchor="middle"') + '</g>'
    // the box you would type in
    + `<rect y="${h - box}" width="${w}" height="${box}" fill="${C.cream}"/><rect x="14" y="${h - box + 11}" width="${w - 28}" height="${box - 22}" rx="${(box - 22) / 2}" fill="#fff"/>`
    + text(34, h - box / 2 + boxText * 0.34, prompt, boxText, C.navy)
    + `<rect class="caret" x="${n(38 + measure(prompt, boxText))}" y="${n(h - box / 2 - boxText * 0.6)}" width="2.5" height="${n(boxText * 1.2)}" fill="${C.blue}"/></g>`;
  return svg(w, h, "A chat with Diego the owl. Diego: hoo's there? Oh. A visitor. I'm Diego. Ask me things, I'm not busy.", css, body);
}

// ─── One answer ───────────────────────────────────────────────────────────────
function answer({ says, poses, spin }, phone) {
  const w = phone ? 400 : 800;
  // Short enough that whoever opens it soon sees him typing, as the loop may already be running
  const seconds = spin ? 12 : 10;
  const size = phone ? 18 : 27;
  const owlW = spin ? (phone ? 178 : 276) : (phone ? 190 : 290);
  const { w: fw, h: fh } = PHOTOS[spin ? 'spin' : 'face'];
  const x = phone ? 172 : 304;
  const chat = messages(says, x, phone ? 20 : 34, w - x - (phone ? 12 : 26), size, seconds, true);
  const owlH = owlW * fh / fw;
  const h = Math.max(owlH + (spin ? 14 : -2), chat.bottom + (phone ? 20 : 34));
  const owl = diego(spin ? 'spin' : 'face', poses.filter(([t]) => t < seconds), seconds, phone ? -14 : 4, h - owlH, owlW);
  return svg(w, h, `Diego: ${says.map(m => m[1]).join(' ')}`, `${owl.css}\n${chat.css}`,
    `${card(w, h)}<g clip-path="url(#card)"><rect width="${w}" height="${n(h)}" fill="${C.yellow}"/>${owl.body}${chat.body}</g>`);
}

// ─── The questions ────────────────────────────────────────────────────────────
const [LEFTER, LEFT, FRONT, RIGHT, RIGHTER, SHUT] = [0, 1, 2, 3, 4, 5];
const once = (from, every) => Array.from({ length: 25 }, (_, i) => [from + i * every, i % 24]);

const QUESTIONS = {
  made: {
    ask: 'What are you made of?',
    says: [[1.4, `${PARTS.balls} balls, ${PARTS.gems} gems, ${PARTS.cones} cones, ${PARTS.rings} rings, ${PARTS.discs} discs and ${PARTS.tubes} tubes.`], [3.6, `that's ${TOTAL} bits. I counted. it was a slow day.`]],
    poses: [[0, FRONT], [0.6, RIGHT], [1.9, LEFT], [2.6, RIGHT], [4.6, SHUT], [4.75, RIGHT], [8, RIGHTER], [9.4, FRONT]],
  },
  fly: {
    ask: 'Can you fly?',
    says: [[1.6, 'no. my wings are two squashed balls.'], [3.6, 'thanks for bringing it up.']],
    poses: [[0, RIGHTER], [0.5, FRONT], [0.6, LEFT], [0.7, LEFTER], [1.5, LEFT], [1.6, RIGHT], [3.9, LEFT], [4, LEFTER], [7, LEFT], [7.1, FRONT], [9, SHUT], [9.15, FRONT]],
  },
  sleep: {
    ask: 'Do you ever sleep?',
    says: [[1.4, 'I blink every 3 to 7 seconds. does that count?'], [3.8, 'that was one.']],
    poses: [[0, RIGHT], [2.9, SHUT], [3.1, RIGHT], [6.4, SHUT], [6.6, RIGHT], [9.2, FRONT]],
  },
  spin: {
    ask: 'Can you do a spin?',
    spin: true,
    says: [[1.2, 'finally. a good question.'], [4.4, 'wheeeee.'], [6.2, 'your turn. come and drag me round.']],
    poses: [[0, 0], ...once(2.4, 0.08), ...once(8.6, 0.13)],
  },
  game: {
    ask: 'Are you in a game?',
    says: [[1.4, 'maybe one day.'], [3.4, "nobody tells me anything. I'm an owl on a branch."]],
    poses: [[0, FRONT], [0.8, RIGHT], [1.9, LEFT], [2, LEFTER], [2.7, LEFT], [2.8, RIGHT], [5, SHUT], [5.15, RIGHT], [8, LEFT], [9, RIGHTER]],
  },
};

function button(words, phoneSafe = 22) {
  const w = measure(words, phoneSafe, 800) + 40;
  return svg(Math.ceil(w), 46, words, '', `<rect width="${Math.ceil(w)}" height="46" rx="23" fill="${C.blue}"/>${text(Math.ceil(w) / 2, 30.5, words, phoneSafe, '#fff', 800, 'text-anchor="middle"')}`);
}

writeFileSync('readme/chat.svg', hello(false));
writeFileSync('readme/m-chat.svg', hello(true));
for (const [name, q] of Object.entries(QUESTIONS)) {
  writeFileSync(`readme/ask-${name}.svg`, button(q.ask));
  writeFileSync(`readme/${name}.svg`, answer(q, false));
  writeFileSync(`readme/m-${name}.svg`, answer(q, true));
}
console.log(`Drew the chat and ${Object.keys(QUESTIONS).length} answers. Diego is ${TOTAL} shapes.`);
