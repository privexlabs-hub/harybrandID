/* Data from docs/Hary Identity.dc.html (Rounds 1–3) renderVals(), copied verbatim. */

export const p = {
  a1: 'M0 0H42V78H0Z M58 22H100V100H58Z',
  a2: 'M0 0H100V100H0Z M0 54A46 46 0 0 1 46 100L62 100A62 62 0 0 0 0 38Z',
  a2r: 'M0 0H100V100H0Z M0 60A40 40 0 0 1 40 100L58 100A58 58 0 0 0 0 42Z',
  a3: 'M0 0H100V100H66V52A16 16 0 0 0 34 52V100H0Z',
  b1: 'M0 0H40V36H60V0H100V100H60V64H40V100H0Z',
  b2: 'M0 0H34V34H66V0H100V100H66V82A16 16 0 0 0 34 82V100H0Z',
  win: 'M0 0H38V38H62V0H100V100H62V73A12 12 0 0 0 38 73V100H0Z',
  b3: 'M0 0H30V38H48V54H30V100H0Z M70 0H100V100H70V62H52V46H70Z',
  c1: 'M46 0A42 42 0 0 0 46 84Z M54 16A42 42 0 0 1 54 100Z',
  c2: 'M0 42H58V100H0Z M100 36A36 36 0 1 1 28 36A36 36 0 1 1 100 36Z',
  c3: 'M0 0H46V46H0Z M54 0H100V46H54Z M0 54H46V100H0Z M54 54H100A46 46 0 0 1 54 100Z',
  c3r: 'M0 0H44V44H0Z M56 0H100V44H56Z M0 56H44V100H0Z M56 56H100A44 44 0 0 1 56 100Z',
  onlyNotch: 'M0 0H38V38H62V0H100V100H0Z',

  mark: 'M38.134 0H61.866L52.361 38.127A22 22 0 0 0 47.639 38.127Z M68.05 0H100V100H72V60A22 22 0 0 0 58.183 39.579Z M0 0H31.95L41.817 39.579A22 22 0 0 0 28 60V100H0Z',
  markSmall: 'M40.19 0H59.81L50.332 38A22 22 0 0 0 49.668 38Z M70.11 0H100V100H72V60A22 22 0 0 0 60.034 40.422Z M0 0H29.89L39.966 40.422A22 22 0 0 0 28 60V100H0Z',
  solid: 'M0 0H100V100H0Z',
  archBlock: 'M0 0H100V100H72V60A22 22 0 0 0 28 60V100H0Z',
  keyGuides: 'M28 -12V112 M72 -12V112 M-12 60H112 M-12 38H112 M50 60L66.35 -5.6 M50 60L33.65 -5.6 M72 60A22 22 0 0 0 28 60',
  k2: 'M0 0H70V18A32 32 0 0 0 70 82V100H0Z M48 50A22 22 0 1 0 92 50A22 22 0 1 0 48 50Z',
  k3: 'M58 0.64A50 50 0 1 0 58 99.36Z M66 2.63A50 50 0 0 1 66 97.37Z',
  k4: 'M0 0H100V100H0Z M49 38A13 13 0 1 0 75 38A13 13 0 1 0 49 38Z',
  k5: 'M0 0H46V26.34A24 24 0 0 0 26.34 46H0Z M54 0H100V46H73.66A24 24 0 0 0 54 26.34Z M100 100H54V73.66A24 24 0 0 0 73.66 54H100Z M0 100V54H26.34A24 24 0 0 0 46 73.66V100Z',

  conv: 'M32 0H68L56 50H44Z M0 0H25L38.68 57H46.5V100H0Z M75 0H100V100H53.5V57H61.32Z',
  convSmall: 'M32 0H68L56 50H44Z M0 0H21L35.64 61H44.5V100H0Z M79 0H100V100H55.5V61H64.36Z',
  convGuides: 'M-12 50H112 M-12 57H112 M32 -12V112 M68 -12V112 M44 -12V112 M56 -12V112 M50 -12V112 M29.12 -12L59.5 114.6 M70.88 -12L40.5 114.6',
  wsq: 'M30 0H70L58 100H42Z M0 0H23L35 100H0Z M77 0H100V100H65Z',
  wsqS: 'M31 0H69L57 100H43Z M0 0H20L32 100H0Z M80 0H100V100H68Z',
  lockH: 'M0 0H30V38L36 62H30V100H0Z M70 0H100V100H70V62H64L70 38Z M36 38H64L58 62H42Z',
  heldDisc: 'M0 0H14L50 72L86 0H100V100H0Z M33 20.57A17 17 0 1 0 67 20.57A17 17 0 1 0 33 20.57Z',
  missing: 'M0 0H32L44 50H56L68 0H100V100H0Z',
  onlyArch: 'M0 0H100V100H62V73A12 12 0 0 0 38 73V100H0Z',
  archVoid: 'M38 100V73A12 12 0 0 1 62 73V100Z',
  notchVoid: 'M38 0H62V38H38Z',
  pillars: 'M0 0H38V100H0Z M62 0H100V100H62Z'
};
export const concepts = [
  { id: 'A1', name: 'Staggered Pillars', d: p.a1, idea: 'Two blocks offset by a step; the gap between them is the way through.', note: 'Reads as a pause button. The offset is the only idea, and it\'s not enough.', s: [4,6,9,7,8,6] },
  { id: 'A2', name: 'Curved Passage', d: p.a2, idea: 'A single curved channel cuts a solid block in two: structure, with movement passing through it.', note: 'A striking silhouette and a genuine passage. But there\'s no letter, and it risks reading as a generic "corner".', s: [7,7,7,8,7,8] },
  { id: 'A3', name: 'Threshold', d: p.a3, idea: 'A solid block with an arched opening at its base: a doorway into the problem.', note: 'Clear and strong, but too literal on its own. A doorway, nothing more.', s: [5,7,9,8,8,7] },
  { id: 'B1', name: 'Notched Block', d: p.b1, idea: 'An H made only by subtraction: two identical notches removed from a square.', note: 'Correct but anonymous. Dozens of construction and storage brands already use this.', s: [4,7,10,8,9,6] },
  { id: 'B2', name: 'Structure & Passage', d: p.b2, idea: 'Subtraction H: the top cut is square (structure), the bottom cut is an arch (a way through).', note: 'The strongest idea. The draft proportions are heavy-handed: counters are too wide and the crossbar sits low.', s: [8,9,8,9,9,8] },
  { id: 'B3', name: 'Two Halves', d: p.b3, idea: 'Two independent halves whose crossbars almost meet, slightly offset: connected but independent.', note: 'The 4-unit gap and offset disappear below 32 px, so the idea vanishes where the mark is used most.', s: [6,7,7,7,5,6] },
  { id: 'C1', name: 'Displaced Halves', d: p.c1, idea: 'A circle split and shifted: two halves that make one whole only when read together.', note: 'Too close to yin-yang and countless "balance" marks.', s: [5,6,8,7,8,7] },
  { id: 'C2', name: 'Union', d: p.c2, idea: 'Square (structure) and circle (knowledge) overlap; their intersection is removed.', note: 'The most generic concept here. Overlapping-shape marks are the default for payments and SaaS brands.', s: [3,5,8,6,7,6] },
  { id: 'C3', name: 'Four Modules', d: p.c3, idea: 'A 2×2 grid of resources; one module has been resolved into a curve, the solution.', note: 'Well organised, but feels like an app-grid icon. Good as a pattern, weak as a signature.', s: [6,7,6,7,7,7] }
];
const w = [20,20,15,15,15,15];
const finals = ['B2','A2','C3'];
export const evalRows = concepts.map(c => {
  const total = c.s.reduce((a, v, i) => a + v * w[i], 0) / 10;
  return { ...c, total: total.toFixed(1), bg: finals.includes(c.id) ? '#F3F1EB' : '#FFFFFF', t: total };
}).sort((a, b) => b.t - a.t);

export const finalists = [
  { n: 'F1', id: 'B2', name: 'Threshold H', d: p.mark, before: p.b2, verdict: 'RECOMMENDED · 85.0', small: 'Both counters stay ≥ 3.8 px wide at 16 px, and the arch is still readable at 24 px. Holds up well.',
    guides: 'M38 -12V112 M62 -12V112 M-12 38H112 M-12 61H112 M-12 73H112 M50 -12V112 M62 73A12 12 0 0 0 38 73A12 12 0 0 0 62 73',
    notes: ['Counter narrowed from 32 to 24 units, so the two pillars carry the weight and the silhouette stays a solid block.', 'Arch radius = half the counter width (12), making it a true semicircle that sits flush with the counter walls.', 'Crossbar (23) ≈ counter width (24) for optical equality. It sits 0.5 units above centre, at the optical centre rather than the mathematical one.'] },
  { n: 'F2', id: 'A2', name: 'Curved Passage', d: p.a2r, before: p.a2, verdict: 'FINALIST · 73.0', small: 'The 18-unit channel survives at 16 px, but the quarter-disc fragment gets lost at that size.',
    guides: 'M0 -12V112 M-12 100H112 M40 100A40 40 0 0 0 0 60 M58 100A58 58 0 0 0 0 42 M-12 42H112 M-12 60H112',
    notes: ['Channel widened from 16 to 18 units so it doesn\'t close up at favicon sizes.', 'Inner disc radius set to 40 (0.4 of the side) for a clear 2:3 relationship between the parts.', 'Weakness unresolved: without a letter, recognition depends entirely on years of exposure.'] },
  { n: 'F3', id: 'C3', name: 'Four Modules', d: p.c3r, before: p.c3, verdict: 'FINALIST · 66.5', small: 'The 12-unit gutters hold at 16 px, but the curved module isn\'t distinctive at that size.',
    guides: 'M44 -12V112 M56 -12V112 M-12 44H112 M-12 56H112 M56 56L100 100',
    notes: ['Gutter increased from 8 to 12 units so the modules don\'t merge at small sizes.', 'The curved module stays bottom-right, the reading endpoint, so the "resolution" lands last.', 'Removal test: drop any square and the grid logic breaks. It\'s minimal, but generic.'] }
];

export const directions = [
  { letter: 'A', name: 'The Abstract Pathway', rows: [
    { k: 'Idea', v: 'There is a way through complexity. The mark is solid mass with a single, deliberate passage.' },
    { k: 'Relation', v: 'Hary\'s job is finding the route through a crowded field of tools, advice and cost.' },
    { k: 'Metaphor', v: 'A channel or threshold cut into stone. Architectural, not navigational.' },
    { k: 'Construction', v: 'Square mass; one void defined by straight lines or concentric arcs.' },
    { k: 'Negative space', v: 'The void is the subject. The positive shape is just what\'s left around it.' },
    { k: 'Distinctive', v: 'Avoids arrows entirely. The movement is implied by an opening, not pointed to.' },
    { k: 'Weakness', v: 'No letter, so recognition has to be earned through exposure. Risk of looking like a "corner" or a doorway.' } ] },
  { letter: 'B', name: 'The Abstract H', rows: [
    { k: 'Idea', v: 'The H isn\'t drawn; it\'s what\'s left once the unnecessary is removed from a block.' },
    { k: 'Relation', v: 'A direct visual expression of "Build without the unnecessary."' },
    { k: 'Metaphor', v: 'Subtraction. Two supports and a bridge, the most basic structure there is.' },
    { k: 'Construction', v: 'Square with two cuts. The character of the cuts carries the meaning.' },
    { k: 'Negative space', v: 'The counters do all the work. The mark has no outline and no added parts.' },
    { k: 'Distinctive', v: 'Owns the initial, which speeds up recall. Distinctive only if the cuts aren\'t symmetrical.' },
    { k: 'Weakness', v: 'Notched-block H forms already exist. It needs one clear deviation to be ownable.' } ] },
  { letter: 'C', name: 'The Unified Form', rows: [
    { k: 'Idea', v: 'Separate resources (knowledge, tools, people) organised into a single coherent whole.' },
    { k: 'Relation', v: 'Hary brings scattered options together and makes them make sense.' },
    { k: 'Metaphor', v: 'Modules, halves, and the resolution of parts into one form.' },
    { k: 'Construction', v: 'Modular grid or paired primitives, separated by consistent gutters.' },
    { k: 'Negative space', v: 'The gutters: separation is what makes the parts read as organised.' },
    { k: 'Distinctive', v: 'Possible through how a single module deviates from the rest.' },
    { k: 'Weakness', v: 'The most crowded territory. It quickly drifts into SaaS, fintech and app-grid clichés.' } ] }
];

export const tests = [
  { q: 'Genuinely original?', a: 'YES*', why: 'The notched H on its own is common. Pairing a square cut with an arched cut is what makes it ownable. *Never reproduce the mark without the arch.' },
  { q: 'Could it belong to hundreds of companies?', a: 'NO', why: 'Its meaning depends on the tagline. A competitor could draw it but couldn\'t explain it.' },
  { q: 'Silhouette recognisable without colour?', a: 'YES', why: 'It\'s a single solid shape. It has the same read in black, white and one-colour emboss.' },
  { q: 'Intelligence through construction?', a: 'YES', why: 'The two different cuts are a deliberate decision you can read in the mark. Restraint is what signals competence here.' },
  { q: 'Simple without generic?', a: 'YES', why: 'One closed path and two cuts. The arch is the single deviation from the generic form.' },
  { q: 'Real relationship to Hary?', a: 'YES', why: 'The H is the name and the arch is the way forward. Subtraction is the method.' },
  { q: 'Relevant as Hary evolves?', a: 'YES', why: 'It references no technology, service or sector.' },
  { q: 'Works at 16–32 px?', a: 'YES', why: 'Counters are 24% of the width, with no thin parts. The arch reads from 24 px; at 16 px it still reads as an H block.' },
  { q: 'Premium without effects?', a: 'YES', why: 'The quality comes from proportion. It\'s flat, sharp-cornered, and confident in its weight.' },
  { q: 'Would a studio present it as final?', a: 'YES', why: 'After the wordmark has been outlined and hand-kerned, which is the remaining production step.' }
];

export const colours = [
  { name: 'Charcoal', hex: '#171A19', rgb: '23 26 25', cmyk: '12 0 4 90', use: 'Logo, primary text, dark grounds.' },
  { name: 'Ivory', hex: '#F3F1EB', rgb: '243 241 235', cmyk: '0 1 3 5', use: 'Primary ground; reverse logo.' },
  { name: 'Sage', hex: '#7D8B78', rgb: '125 139 120', cmyk: '10 0 14 45', use: 'Accent grounds only; never logo ink.' },
  { name: 'White', hex: '#FFFFFF', rgb: '255 255 255', cmyk: '0 0 0 0', use: 'Documents, UI surfaces.' }
];
export const territories = [
  { key: 'mono', label: '1 · Monochrome', ink: '#171A19', ground: '#F3F1EB', accent: '#FFFFFF', note: 'The purest option, but cold over a long period, with no accent for marketing.' },
  { key: 'sage', label: '2 · Charcoal + Sage (recommended)', ink: '#171A19', ground: '#F3F1EB', accent: '#7D8B78', note: 'Intelligent and calm, and not tied to any sector. Gives just enough warmth.' },
  { key: 'navy', label: '3 · Navy + Ivory', ink: '#1B2433', ground: '#F3F1EB', accent: '#8C9096', note: 'Dependable but conventional. It sits too close to banks and consultancies.' },
  { key: 'bronze', label: '4 · Graphite + Bronze', ink: '#2A2C2B', ground: '#F3F1EB', accent: '#9A7B5A', note: 'Premium, but drifts towards luxury, which goes against "affordable".' }
];

const W2=[20,20,15,15,15,15];
export const r2 = [
  { id:'K1', name:'Keystone', d:p.mark, s:[8,9,8,9,7,8], idea:'An arch block, and the one piece that locks it. Understands the structure, finds the piece that matters.', note:'Strongest idea and silhouette. The joints need a small-size version, so it loses a point on versatility.' },
  { id:'K2', name:'The Fit', d:p.k2, s:[7,8,7,7,6,7], idea:'The solution takes the exact shape of the problem: a disc sitting in its own bite.', note:'Good idea, but the shape breaks out of its box and drifts toward "connector" and "plug" icons.' },
  { id:'K3', name:'Decisive Cut', d:p.k3, s:[4,6,9,7,8,7], idea:'One cut placed exactly where it should be, not through the centre.', note:'Split circles are everywhere. Precise, but not ownable.' },
  { id:'K4', name:'Insight Point', d:p.k4, s:[4,6,10,8,8,6], idea:'A solid block with one point found at the golden section.', note:'Reads as a hole punch or a camera. Placement alone can\'t carry the idea.' },
  { id:'K5', name:'Found Circle', d:p.k5, s:[5,7,7,8,8,7], idea:'Four parts organised so that a circle (the answer) appears between them.', note:'Owes too much to the Chase octagon and to window icons.' }
].map(c=>{ const t=c.s.reduce((a,v,i)=>a+v*W2[i],0)/10; return {...c,total:t.toFixed(1),bg:c.id==='K1'?'#FFFFFF':'#F3F1EB'}; });
export const lessons = [
  { ref:'Chase · Chermayeff & Geismar, 1961', lesson:'Abstraction signals confidence.', apply:'Widely described as the first entirely abstract corporate symbol. It depicts nothing, and that is the point. Hary shouldn\'t illustrate its services.' },
  { ref:'IBM · Paul Rand, 1972', lesson:'Authority comes from structure and optical correction.', apply:'The black stripes are drawn heavier than the white so they look equal. Hary\'s joints get the same treatment at small sizes.' },
  { ref:'Deloitte · 2003 / Accenture · 2001', lesson:'One precise gesture becomes the entire identity.', apply:'A dot and a ">" sign each carry a global firm. Hary needs one memorable detail, not several.' },
  { ref:'Sagi Haviv · C&G&H', lesson:'Appropriate, distinctive, simple. Silhouette before colour.', apply:'If someone can describe it in one sentence or draw it from memory, it passes. "A block with an arched door and a wedge at the top."' },
  { ref:'McKinsey · Wolff Olins, 2019', lesson:'Confidence is restraint and high contrast.', apply:'A deep colour against white to cut through noise. Hary stays with charcoal and ivory and uses sage only as a ground.' }
];
export const k1why = [
  { k:'Understands business', v:'An arch is how real structures are engineered to carry load. The mark shows knowing how things are built, not just how they look.' },
  { k:'Finds solutions', v:'The keystone is set apart by two precise cuts. The eye goes straight to it, the one piece that matters, picked out from the whole.' },
  { k:'Capable', v:'76% solid mass, two load-bearing pillars, a flat top and ground line. It looks like it can carry weight.' },
  { k:'Intelligent, not clever', v:'There\'s no hidden trick to decode. The geometry is derived (radial joints, a true semicircle), and the meaning is visible once explained.' },
  { k:'Future-proof', v:'It references no letter, technology, sector or service. A keystone means the same thing in any category Hary moves into.' }
];

export const r3 = [
  { id:'K1', name:'Keystone (baseline)', d:p.mark, ds:p.markSmall, s:[7,7,9,8,8,9,6,3], idea:'An arch block with a separated keystone.', note:'Strong idea, but the arch is a universal sign for "door". It leads the reading and drags the brand into the wrong sector.', risk:'Architecture, construction, real estate, a bank vault, a museum.' },
  { id:'R1', name:'Wedge Square', d:p.wsq, ds:p.wsqS, s:[7,6,7,9,8,9,6,7], idea:'Pure abstraction: two halves of a square, locked by a full-height wedge.', note:'The cleanest form, but there\'s no point of decision, so it reads as stripes or a stylised V. Calm without being intelligent.', risk:'A "V" monogram, a striped textile, a stationery brand.' },
  { id:'R2', name:'Locked H', d:p.lockH, ds:p.lockH, s:[8,7,8,7,8,8,6,6], idea:'The keystone becomes the crossbar of an H, held in place by two angled shelves.', note:'The H appears naturally, but the positive H shape is too readable, and the shelves disappear below 24 px.', risk:'Hospital or hotel signage, a helipad.' },
  { id:'R3', name:'Convergence', d:p.conv, ds:p.convSmall, s:[9,6,9,8,9,9,7,6], idea:'The wedge is set where two sides converge, and they continue below it as one line. Options, then the right piece, then a clear way forward.', note:'Strongest overall, but upright, the V plus the line reads directly as a Y. That costs distinctiveness and needs a trademark check. Next to the wordmark it risks reading as "Yhary".', risk:'A Y monogram, Y-in-a-square marks, a collar and tie.' },
  { id:'R4', name:'Held Disc', d:p.heldDisc, ds:p.heldDisc, s:[6,6,7,7,6,7,8,4], idea:'The wedge becomes a disc, held exactly where the options narrow.', note:'Strong at small sizes, but the disc over a V reads as a head and shoulders, or a funnel.', risk:'A user/avatar icon, a marketing funnel, ice cream.' },
  { id:'R5', name:'Missing Piece', d:p.missing, ds:p.missing, s:[5,6,6,9,6,8,9,6], idea:'Negative keystone: the piece is absent, to be found.', note:'Simple and legible, but absence reads as broken or unfinished, which is the opposite of capable.', risk:'A cup, a bucket, a "U" monogram.' }
].map(c=>({ ...c, score:c.s.reduce((a,v)=>a+v,0), bg:c.id==='R3'?'#F3F1EB':'#FFFFFF' }));
export const r3sorted = [...r3].sort((a,b)=>b.score-a.score);

export type TerritoryKey = "mono" | "sage" | "navy" | "bronze";
export type Territory = (typeof territories)[number];
