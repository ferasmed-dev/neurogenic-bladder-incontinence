// Schematic: the neuraxis (cortex, pontine micturition centre, spinal cord with T6, T10–L2 and S2–S4) with the
// lesion placed where the disorder puts it, the pathway from the pons to the sacral cord lit above the lesion and
// dimmed below it, a sagittal pelvis (bladder sized by volume or residual, wall thickened and trabeculated by
// pressure, sphincter, pelvic floor, leak drops) and both kidneys joined by their ureters, dilating with
// hydronephrosis. Side panels show what only some disorders use: blood pressure in autonomic dysreflexia, the
// wet-night calendar in enuresis and the «DI MEARÉ» factors in functional incontinence.
// Built once per entity and language, then only updated, so every change is eased.
import { stage, set, txt, show, place, hot, clamp, esc, KIDNEY, KIDNEY_CUT } from './kit.js';

const DIMEARE = ['delirio', 'infeccion', 'medicacion', 'diuresis', 'atrofia', 'restriccion', 'estrenimiento'];
const BLADDER = 'M0 0 C -58 -4 -96 -40 -96 -96 C -96 -158 -50 -190 0 -190 C 50 -190 96 -158 96 -96 C 96 -40 58 -4 0 0 Z';
const NX = 330, NY = 268;
const KID = [[560, 86], [668, 86]];

function build(e, tr) {
  const L = (k) => esc(tr(`schem.${k}`));
  const tick = (y, t) => `<line x1="54" y1="${y}" x2="64" y2="${y}" stroke="var(--axis)"/><text x="50" y="${y + 4}" text-anchor="end" class="small">${t}</text>`;
  const kidney = (i) => {
    const [x, y] = KID[i];
    return `<g filter="url(#rel)"><g style="transform: translate(${x}px, ${y}px) scale(${i ? -0.42 : 0.42}, 0.42)">
      <path data-r="k${i}" d="${KIDNEY}" fill="url(#gKid)" stroke="#6A201C" stroke-width="2" vector-effect="non-scaling-stroke"/>${KIDNEY_CUT}
      <ellipse data-r="kp${i}" cx="-26" cy="0" rx="10" ry="16" fill="url(#gUri)" stroke="#B98A2E" vector-effect="non-scaling-stroke"/>
    </g></g>
    <path data-r="u${i}" d="" stroke="#D9A08C" stroke-width="3" fill="none" filter="url(#rel)"/>`;
  };
  const nights = Array.from({ length: 30 }, (_, i) => `<circle data-r="n${i}" cx="${478 + (i % 10) * 22}" cy="${262 + Math.floor(i / 10) * 22}" r="7.5" fill="var(--surface)" stroke="var(--axis)"/>`).join('');
  const dimeare = DIMEARE.map((f, i) => `<g data-r="d${i}"><rect x="${470 + i * 34}" y="254" width="29" height="29" rx="7" fill="var(--surface)" stroke="var(--axis)"/>
      <text x="${484.5 + i * 34}" y="274" text-anchor="middle" style="font-size:15px;font-weight:700">${'DIMEARÉ'[i]}</text></g>`).join('');
  return `<svg viewBox="0 0 720 420" role="img" aria-label="${L('aria')}">
  <g data-r="cortex">
    <path d="M25 47C19 31 33 14 54 10C78 4 106 12 116 30C123 43 117 54 105 58C100 67 88 71 77 66C65 72 50 69 45 61C34 61 28 55 25 47Z" fill="url(#gBrn)" stroke="#8E5A50" stroke-width="1.5" filter="url(#rel)"/>
    <path d="M45 61C58 58 68 52 84 52M66 11C64 20 71 25 67 34T71 50M50 14C48 22 55 26 51 34T53 46M34 24C36 32 43 32 41 41M82 11C80 19 88 24 84 32S91 42 87 48M97 17C95 25 103 28 99 36S106 46 103 54M58 66C64 62 72 63 78 59M88 61C94 57 98 58 103 54M29 42C33 45 36 50 34 55" fill="none" stroke="#9C5E50" stroke-width="1.3" stroke-linecap="round"/><path d="M64 68C65 78 62 84 63 90M81 66C80 78 82 84 81 90" fill="none" stroke="#C9A071" stroke-width="3"/>
    <text x="128" y="36" class="small">${L('cortex')}</text>
  </g>
  <path data-r="cp" d="M72 72 V 86" stroke="var(--s1)" stroke-width="2.5"/>
  <g data-r="pons"><circle cx="72" cy="96" r="10" fill="var(--s1)" stroke="var(--tissue-line)" stroke-width="1.5"/><text x="90" y="100" class="small">${L('pontino')}</text></g>
  <rect x="64" y="108" width="16" height="250" rx="8" fill="url(#gCrd)" stroke="#8A6A3C"/><path d="M72 114V350" stroke="#C98F86" stroke-width="4" stroke-linecap="round" opacity=".75"/><path d="M64 130l-7 5M80 130l7 5M64 147l-7 5M80 147l7 5M64 164l-7 5M80 164l7 5M64 181l-7 5M80 181l7 5M64 198l-7 5M80 198l7 5M64 215l-7 5M80 215l7 5M64 232l-7 5M80 232l7 5M64 249l-7 5M80 249l7 5M64 266l-7 5M80 266l7 5M64 283l-7 5M80 283l7 5M64 300l-7 5M80 300l7 5M64 317l-7 5M80 317l7 5M64 334l-7 5M80 334l7 5" stroke="#C9A05A" stroke-width="1.6" stroke-linecap="round"/>
  ${tick(150, 'T6')}${tick(206, 'T10–L2')}${tick(300, 'S2–S4')}
  <path data-r="pathUp" d="M72 108 V 200" stroke="var(--s1)" stroke-width="2.5"/>
  <path data-r="pathDn" d="M72 200 V 300" stroke="var(--s1)" stroke-width="2.5"/>
  <g data-r="lesion" opacity="0"><rect data-r="lesionBox" x="52" y="0" width="40" height="16" rx="5" fill="var(--hot)" opacity=".9"/>
    <path data-r="lesionX" d="" stroke="#fff" stroke-width="2.5"/>
    <text data-r="lesionT" x="98" y="0" class="small is-hot">${L('lesion')}</text></g>
  <path data-r="nPelv" class="nerve" d="M80 296 C 180 296 240 250 ${NX - 34} ${NY - 24}"/>
  <path data-r="nPud" class="nerve" d="M80 310 C 180 332 240 340 ${NX - 40} 338"/>
  <ellipse cx="252" cy="276" rx="14" ry="36" fill="url(#gBon)" stroke="#8A7446" stroke-width="1.5" filter="url(#rel)"/>
  ${kidney(0)}${kidney(1)}
  <text data-r="hydro" x="614" y="186" text-anchor="middle" class="small"></text>
  <g data-r="bladder" style="transform: translate(${NX}px, ${NY}px) scale(.6)">
    <path data-r="bWall" d="${BLADDER}" fill="url(#gUri)" stroke="#C4685F" stroke-width="3" vector-effect="non-scaling-stroke" filter="url(#relB)"/>
    <path data-r="bTrab" d="M-84 -70 q10 -14 20 0 q10 14 20 0 q10 -14 20 0 q10 14 20 0 q10 -14 20 0 q10 14 20 0 q10 -14 20 0 q10 14 20 0 M-70 -150 q10 -12 20 0 q10 12 20 0 q10 -12 20 0 q10 12 20 0 q10 -12 20 0 q10 12 20 0 q10 -12 20 0" fill="none" stroke="#A8524A" stroke-width="2.4" vector-effect="non-scaling-stroke" opacity="0"/>
  </g>
  <text data-r="vol" x="${NX}" y="200" text-anchor="middle" class="big" style="fill:#2A1E06"></text>
  <rect data-r="sph" x="${NX - 7}" y="${NY}" width="14" height="40" rx="4" fill="#C4685F" stroke="#7F2F2B" stroke-width="1.5" filter="url(#rel)"/>
  <rect data-r="cuff" x="${NX - 15}" y="${NY + 14}" width="30" height="12" rx="5" fill="none" stroke="var(--s1)" stroke-width="3.5" opacity="0"/>
  <text data-r="cuffT" x="${NX + 22}" y="${NY + 24}" class="small" style="fill:var(--s1);font-weight:700" opacity="0">${L('manguito')}</text>
  <path data-r="floor" d="M${NX - 86} 340 C ${NX - 44} 328 ${NX + 46} 328 ${NX + 88} 340" stroke="#B8463A" stroke-width="9" fill="none" stroke-linecap="round" filter="url(#rel)"/>
  <path data-r="sling" d="M${NX - 44} ${NY + 34} Q ${NX} ${NY + 66} ${NX + 44} ${NY + 34}" fill="none" stroke="var(--s1)" stroke-width="3.5" opacity="0"/>
  <text data-r="slingT" x="${NX + 48}" y="${NY + 36}" class="small" style="fill:var(--s1);font-weight:700" opacity="0">${L('soporte')}</text>
  <text data-r="lFloor" x="${NX + 92}" y="356" class="small">${L('suelo')}</text>
  <path d="M${NX} ${NY + 40} V 380" stroke="#D98F86" stroke-width="12" stroke-linecap="round" filter="url(#rel)"/>
  <g data-r="drops">${Array.from({ length: 8 }, (_, i) => `<path data-r="dr${i}" d="M${NX - 3 + (i % 2) * 6} ${386 + Math.floor(i / 2) * 8} q-4 6 0 9 q4 -3 0 -9z" fill="var(--urine-line)" opacity="0"/>`).join('')}</g>
  <!-- side panels -->
  <g data-r="pDefault"><text data-r="ep" x="470" y="250" class="val"></text><text data-r="pad" x="470" y="272" class="val"></text><text data-r="pdet" x="470" y="294" class="val"></text></g>
  <g data-r="pDys" opacity="0"><text data-r="bp" x="470" y="258" class="big"></text><text data-r="hr" x="470" y="282" class="val"></text></g>
  <g data-r="pEnu" opacity="0"><text data-r="nightsT" x="470" y="244" class="ttl"></text>${nights}</g>
  <g data-r="pFun" opacity="0"><text x="470" y="244" class="ttl">DI MEARÉ</text>${dimeare}<text data-r="factor" x="470" y="304" class="small is-hot"></text></g>
</svg>`;
}

export function drawSchematic(box, e, pt, tr) {
  const R = stage(box, `${e.key}|${tr('schem.aria')}`, () => build(e, tr));
  const g = pt.g;
  const loc = e.loc;
  // where the lesion sits on the neuraxis
  const ly = { cerebro: 40, medula: g.alto === 0 ? 252 : 128, sacra: 306 }[loc];
  show(R.lesion, ly !== undefined);
  if (ly !== undefined) {
    set(R.lesionBox, { y: ly - 8 }); set(R.lesionT, loc === 'cerebro' ? { x: 128, y: 58 } : { x: 98, y: ly + 4 });
    set(R.lesionX, { d: `M66 ${ly - 5} l12 10 M78 ${ly - 5} l-12 10` });
  }
  hot(R.cortex.querySelector('path'), loc === 'cerebro' || loc === 'nino'); hot(R.cortex.querySelector('text'), loc === 'cerebro' || loc === 'nino');
  // pathways: cortex → pons, pons → lesion, lesion → sacral cord; the reflex arc fails with a sacral lesion
  const lit = (el, on) => set(el, { stroke: on ? 'var(--s1)' : 'var(--nerve-off)', 'stroke-dasharray': on ? '0' : '4 4' });
  lit(R.cp, loc !== 'cerebro');
  const cut = loc === 'medula' ? ly : loc === 'sacra' ? 300 : 300;
  set(R.pathUp, { d: `M72 108 V ${cut}` }); set(R.pathDn, { d: `M72 ${cut} V 300` });
  lit(R.pathUp, true); lit(R.pathDn, loc !== 'medula');
  const arc = loc !== 'sacra';
  R.nPelv.classList.toggle('on', arc); R.nPud.classList.toggle('on', arc);
  // bladder: dysreflexia shows the filling volume, otherwise the residual (or a neutral bladder)
  const showVol = e.key === 'disreflexia' || e.tiles.includes('residuo');
  const v = e.key === 'disreflexia' ? g.vol : showVol ? g.residuo : 150;
  const s = clamp(0.34 + 0.66 * Math.sqrt(Math.max(0, v) / 450), 0.32, 1.15);
  place(R.bladder, NX, NY, s);
  set(R.bWall, { 'stroke-width': 2 + Math.min(10, (g.pdet || 15) / 9) });
  hot(R.bWall, loc === 'detrusor');
  show(R.bTrab, (g.pdet || 0) > 40, 0.9);
  txt(R.vol, showVol ? `${Math.round(v)} mL` : '');
  set(R.vol, { y: NY - 190 * s * 0.5 + 7 });
  hot(R.sph, loc === 'esfinter'); hot(R.floor, loc === 'suelo'); hot(R.lFloor, loc === 'suelo');
  const cuff = e.key === 'esfinter_hipoactivo' && pt.active.includes('activacion');
  const sling = e.key === 'iue' && pt.active.includes('tto');
  show(R.cuff, cuff); show(R.cuffT, cuff); show(R.sling, sling); show(R.slingT, sling);
  const drops = Math.min(8, Math.round(g.ep || 0));
  for (let i = 0; i < 8; i++) show(R[`dr${i}`], i < drops);
  // kidneys and ureters
  const h = Math.min(4, g.hidro || 0);
  for (let i = 0; i < 2; i++) {
    hot(R[`k${i}`], h > 0.5);
    set(R[`kp${i}`], { rx: 8 + 6 * h, ry: 12 + 9 * h });
    const [kx, ky] = KID[i];
    const hx = kx + (i ? 11 : -11);
    const bx = NX + 74 * s, by = NY - (i ? 46 : 62) * s;
    set(R[`u${i}`], { d: `M${hx} ${ky + 4} C ${hx - 6} ${ky + 110} ${bx + 90} ${by} ${bx} ${by}`, 'stroke-width': 3 + 2.2 * h, stroke: h > 0.5 ? 'var(--hot)' : '#D9A08C' });
  }
  txt(R.hydro, `${tr('schem.hidro')} ${h.toFixed(1)} / 4`); hot(R.hydro, h > 0.5);
  // side panels
  const panel = e.key === 'disreflexia' ? 'pDys' : e.key === 'enuresis' ? 'pEnu' : e.key === 'iu_funcional' ? 'pFun' : 'pDefault';
  for (const p of ['pDefault', 'pDys', 'pEnu', 'pFun']) show(R[p], p === panel);
  if (panel === 'pDys') { txt(R.bp, `BP ${Math.round(g.pas)} mmHg`); hot(R.bp, g.pas > 160); txt(R.hr, `HR ${Math.round(g.fc)} /min`); }
  if (panel === 'pEnu') {
    const wet = Math.round(g.noches);
    txt(R.nightsT, `${tr('schem.noches')}: ${wet} / 30`);
    for (let i = 0; i < 30; i++) set(R[`n${i}`], { fill: i < wet ? 'var(--s1)' : 'var(--surface)' });
  }
  if (panel === 'pFun') {
    DIMEARE.forEach((f, i) => { const on = pt.badge === f; const r = R[`d${i}`].querySelector('rect'); set(r, { fill: on ? 'var(--hot-bg)' : 'var(--surface)', 'stroke-width': on ? 2.5 : 1 }); hot(r, on); hot(R[`d${i}`].querySelector('text'), on); });
    txt(R.factor, pt.badge ? tr(`schem.factor.${pt.badge}`) : '');
  }
  if (panel === 'pDefault') {
    txt(R.ep, `${tr('schem.escapes')}: ${(g.ep || 0).toFixed(1)} / 24 h`);
    txt(R.pad, g.pad !== undefined && e.tiles.includes('pad') ? `Pad test: ${Math.round(g.pad)} g` : '');
    txt(R.pdet, e.tiles.includes('pdet') ? `Pdet ${Math.round(g.pdet)} cmH₂O` : '');
    hot(R.pdet, g.pdet > 40);
  }
}
