/* Data from docs/Hary Identity R4.dc.html renderVals(), copied verbatim. */

type Concept = {
  id: string;
  dir: "A" | "B" | "C";
  name: string;
  r: number[];
  gap: number | null;
  idea: string;
  principle: string;
  geo: string;
  rel: string;
  risk: string;
};

export const P: Record<string, string> = {
  A1: 'M19.1 94.66A50 50 0 1 1 80.9 94.66Z',
  A2: 'M50 0H100V50A50 50 0 0 1 50 100A50 50 0 0 1 0 50A50 50 0 0 1 50 0Z',
  A3: 'M14 0H100V38H86V100H0V38H14Z',
  A4: 'M0 0H70L100 30V100H0Z',
  B1: 'M0 0A46 50 0 0 1 0 100Z M100 0A46 50 0 0 0 100 100Z',
  B2: 'M0 0H42V100H0Z M50 0A50 50 0 0 1 50 100Z',
  B3: 'M0 0H62V30H30V100H0Z M100 100H38V70H70V0H100Z',
  B4: 'M0 50A24 24 0 1 0 48 50A24 24 0 1 0 0 50Z M52 26H100V74H52Z',
  C1: 'M0 0H57.1L0 92.39Z M66.5 0H100V100H4.7Z',
  C2: 'M24 6H100V30H24Z M12 38H88V62H12Z M0 70H76V94H0Z',
  C3: 'M0.64 58A50 50 0 1 1 99.36 58Z M2.63 66H97.37A50 50 0 0 1 2.63 66Z',
  C4: 'M0 47A35 35 0 0 1 70 47Z M30 53A35 35 0 0 0 100 53Z'
};
const C: Concept[] = [
  { id:'A1', dir:'A', name:'Grounded Circle', r:[3,2,3,3,3,3,3,3], gap:null,
    idea:'A full circle with one straight cut at its base. It can now stand.',
    principle:'A complete form plus a single intervention that changes what the form can do.',
    geo:'The cut makes a flat exactly 61.8% of the diameter: wide enough to read as intentional, small enough that the circle still dominates.',
    rel:'Possibility made practical. This is the difference between knowing solutions exist and making one work.',
    risk:'A sun on the horizon if the cut were deeper (it isn\'t). A pebble or a dot. So simple that similar marks may exist.' },
  { id:'A2', dir:'A', name:'The Corner', r:[2,2,3,2,3,3,1,2], gap:null,
    idea:'A circle with one quadrant resolved into a precise right angle.',
    principle:'Openness meeting precision at exactly one point.',
    geo:'One quadrant replaced by its bounding square. The square corner sits top-right, where the eye lands last.',
    rel:'Thinking broadly, then landing on something exact.',
    risk:'A speech bubble (chat apps), a leaf, a drop. The association is strong.' },
  { id:'A3', dir:'A', name:'The Shift', r:[2,2,3,2,2,3,2,2], gap:null,
    idea:'A square cut at the golden section, with the upper part moved one decisive step.',
    principle:'A subtle shift in alignment changes the whole.',
    geo:'Cut at 38, shifted 14. Any less looks like a mistake; any more becomes a staircase.',
    rel:'A small, correct adjustment makes a big difference.',
    risk:'A step, a Z or S form, a Tetris piece. It reads as movement, not judgement.' },
  { id:'A4', dir:'A', name:'Resolved Corner', r:[1,1,3,1,2,3,1,2], gap:null,
    idea:'A square with one corner taken off at 45°.',
    principle:'Removing exactly one unnecessary part.',
    geo:'The chamfer is 30% of the side, the smallest cut that reads as deliberate at 16 px.',
    rel:'A direct picture of "without the unnecessary".',
    risk:'A file or document icon, a price tag, a ticket. Generic.' },
  { id:'B1', dir:'B', name:'Turned Halves', r:[1,2,2,1,2,2,1,2], gap:8,
    idea:'A circle\'s two halves turned around so their curves face each other.',
    principle:'The same parts, rearranged so they relate.',
    geo:'Elliptical halves (46×50) so the 8-unit waist holds at small sizes.',
    rel:'Rethinking how existing resources fit together.',
    risk:'A bow tie, an hourglass, a spool. The idea needs explaining.' },
  { id:'B2', dir:'B', name:'Square & Circle', r:[2,2,3,3,3,2,2,3], gap:8,
    idea:'Half square, half circle: rigour and insight joined into one silhouette.',
    principle:'Two different ways of thinking resolved into one form.',
    geo:'The square half is 42 wide, so with the 8 gap the semicircle\'s flat edge sits exactly on the centre line.',
    rel:'Hary\'s method: structured analysis plus judgement.',
    risk:'Reads as a D, so "Dhary" next to the wordmark. Also a pause/play control.' },
  { id:'B3', dir:'B', name:'Interlock', r:[2,2,2,2,2,2,1,2], gap:8,
    idea:'Two identical L-forms that fit together into one square.',
    principle:'Complementary forms that only make sense together.',
    geo:'The two Ls are rotated 180° and leave a 40-unit square at the centre.',
    rel:'Matching the right tool to the right need.',
    risk:'A crop-tool icon (a strong match), a frame, a square spiral.' },
  { id:'B4', dir:'B', name:'The Pair', r:[1,1,2,2,2,2,1,2], gap:4,
    idea:'A circle and a square of equal height, almost touching.',
    principle:'Two different elements in balance.',
    geo:'Equal heights, with a 4-unit gap: the closest they can sit without merging.',
    rel:'Ideas and practice, side by side.',
    risk:'A collection of shapes, a children\'s shape sorter, payment-network pairings.' },
  { id:'C1', dir:'C', name:'Clear Line', r:[3,3,3,3,3,2,2,3], gap:8,
    idea:'A square divided by one straight line from a corner to the golden point of the opposite edge.',
    principle:'One line, placed correctly, organises the whole.',
    geo:'The line runs from the bottom-left corner to 61.8 on the top edge, so the two parts are asymmetric and neither is "half".',
    rel:'Separating what matters from what doesn\'t, decisively.',
    risk:'Split-square marks are common in software and finance. Could read as a sail or a slash.' },
  { id:'C2', dir:'C', name:'Settling', r:[1,1,2,1,1,2,1,2], gap:8,
    idea:'Three bars sliding into order.',
    principle:'Misaligned parts moving into alignment.',
    geo:'Each bar is offset 12 units along a consistent diagonal.',
    rel:'Bringing order to complexity.',
    risk:'A bar chart, a menu icon, an echo of IBM\'s stripes. Rejected.' },
  { id:'C3', dir:'C', name:'Horizon', r:[2,2,3,2,2,3,1,2], gap:8,
    idea:'A circle crossed by one line below its centre: before and after a decision.',
    principle:'One threshold line inside a whole.',
    geo:'The line sits at 62, the golden section of the height, so it doesn\'t split the circle evenly.',
    rel:'The point where understanding becomes action.',
    risk:'A sunset, the travel and energy sectors, a ball.' },
  { id:'C4', dir:'C', name:'Aligned Halves', r:[2,2,3,2,2,3,1,2], gap:6,
    idea:'Two half-discs, offset, sharing one horizontal alignment.',
    principle:'Different parts meeting a common line.',
    geo:'r 35, offset by 30 so the halves overlap by exactly 40 across the shared line.',
    rel:'Bringing different elements onto a common footing.',
    risk:'An S monogram, a wave or water sign. Reads as movement, not resolution.' }
];
const D = ['●○○','●●○','●●●'];
const fin = ['A1','C1','B2'];
export const all = C.map(c => ({ ...c, d:P[c.id], dots:c.r.map(v=>D[v-1]), gap: c.gap ? c.gap+' u' : 'none', px: c.gap ? (Math.round(1000/c.gap)/10)+' px' : 'any size', bg: fin.includes(c.id) ? '#F3F1EB' : '#FFFFFF' }));
export const dirs = [
  { letter:'A', name:'The Distinction', idea:'Intelligence is knowing what matters.', items: all.filter(c=>c.dir==='A') },
  { letter:'B', name:'The Resolution', idea:'Making separate elements work together.', items: all.filter(c=>c.dir==='B') },
  { letter:'C', name:'The Alignment', idea:'Turning complexity into clarity.', items: all.filter(c=>c.dir==='C') }
];
export const finalists = [
  { id:'A1', name:'Grounded Circle', d:P.A1, verdict:'RECOMMENDED',
    guides:'M-12 55.34H112 M-12 94.66H112 M19.1 -12V112 M80.9 -12V112 M50 -12V112 M100 55.34A50 50 0 0 0 0 55.34A50 50 0 0 0 100 55.34',
    notes:['Circle Ø100. The flat is 61.8 wide, so the cut sits 0.79 r below the centre. A shallower cut looks like a rendering error; a deeper one turns into a sun on the horizon.','The form is centred optically on its bounding box (89.3 tall), not on the circle\'s centre, so it doesn\'t appear to sink.','Removal test: the cut is the only thing that can be removed, and removing it leaves an anonymous dot. Nothing can be taken away without losing the idea.'],
    small:'There are no gaps or thin parts, so it needs no small-size version. The flat is still 9.9 px wide at 16 px.' },
  { id:'C1', name:'Clear Line', d:P.C1, verdict:'FINALIST',
    guides:'M-12 -12H112 M61.8 -12V112 M0 100L61.8 0 M-12 100H112',
    notes:['The line runs from the bottom-left corner to 61.8 on the top edge (31.7° from vertical). The two parts relate at roughly 1 : 1.6, and neither reads as a "half".','The gap is 8 units, measured perpendicular to the line rather than horizontally, so it looks the same width along its whole length.','The lower-left to upper-right diagonal suggests progress without becoming an arrow.'],
    small:'The 8-unit gap is 1.3 px at 16 px. It holds, but only just. A wider small-size cut would be justified if it\'s used as a favicon, though I haven\'t drawn one yet.' },
  { id:'B2', name:'Square & Circle', d:P.B2, verdict:'FINALIST',
    guides:'M42 -12V112 M50 -12V112 M-12 50H112 M50 0A50 50 0 0 1 50 100',
    notes:['The square half is 42 wide plus the 8 gap, so the semicircle\'s flat edge sits exactly on the centre line and the two halves have equal visual weight.','Removal test: without the gap it\'s a D, so the gap does all the conceptual work.','Its letter reading is the problem I can\'t design away.'],
    small:'The gap is 1.3 px at 16 px, and the silhouette survives because the two halves differ so much in shape.' }
];
export const research = [
  { title:'Paul Rand: a logo identifies; it doesn\'t explain', fact:'In his 1991 essay, Rand writes that a logo identifies rather than sells, is rarely a description of a business, and takes its meaning from the quality of what it stands for. He also says it must be reproducible in one colour and at very small sizes.', read:'Hary\'s symbol shouldn\'t try to show what Hary does. One colour and tiny sizes are hard requirements, not preferences.', links:[{t:'Rand, "Logos, Flags, and Escutcheons" (1991), paulrand.design', u:'https://www.paulrand.design/writing/articles/1991-logos-flags-and-escutcheons.html'}] },
  { title:'IBM: iteration and justified variants', fact:'The striped IBM logo dates from 1972. According to Wikipedia, the stripes were a half-toning technique to make the mark less heavy and more dynamic. There were eight- and thirteen-stripe versions, the finer one for stationery. Rand recalled an executive comparing it to a chain gang.', read:'Variants are fine when they solve a stated problem. That\'s why A1 has none and C1 might need one. A sceptical first reaction is not a verdict.', links:[{t:'Wikipedia: Paul Rand', u:'https://en.wikipedia.org/wiki/Paul_Rand'},{t:'"The Interface", paulrand.design', u:'https://www.paulrand.design/life/books-articles/articles/print/2011-the-interface.html'}] },
  { title:'Chase: one form replacing many', fact:'According to JPMorganChase\'s own history, the previous logo combined five elements from its heritage banks. The 1960 octagon was one of the first abstract logos in banking. Ivan Chermayeff later refuted the popular "water pipes" story.', read:'Simplifying from many elements to one is the precedent. Invented backstories get attached to marks anyway, so Hary\'s rationale should be short and true.', links:[{t:'JPMorganChase: Our history', u:'https://www.jpmorganchase.com/about/our-history'},{t:'Wikipedia: Chase Bank (logo section)', u:'https://en.wikipedia.org/wiki/Chase_Bank'},{t:'Logo Histories: Chase (secondary)', u:'https://www.logohistories.com/p/chase-manhattan-bank-logo-1960s-chermayeff'}] },
  { title:'Deloitte: one detail, an uncomfortable start', fact:'The green dot arrived with the 2003 rebrand. A Going Concern report on Deloitte\'s own account says some people thought it too unusual, even silly, and were reluctant to hand out cards with it. Deloitte later said stakeholders see a green dot and think Deloitte.', read:'One ownable detail is enough. A1\'s single cut is that detail. Initial discomfort with simple marks is normal.', links:[{t:'Deloitte: brand makeover', u:'https://www.deloitte.com/an/en/about/story/purpose-values/brand-makeover.html'},{t:'Going Concern on the green dot (secondary)', u:'https://www.goingconcern.com/til-deloitte-almost-didnt-do-the-green-dot-because-it-was-a-bit-silly/'}] },
  { title:'National Geographic: own a simple device', fact:'CG&H says it built the mark from the magazine\'s existing border, building on equity already established. The rectangle works on its own, without type.', read:'National Geographic had decades of equity in that border; Hary has none. Its device has to be simple enough to build equity through repetition, which favours a plain silhouette.', links:[{t:'CG&H: National Geographic', u:'https://cghnyc.com/work/project/national-geographic'}] },
  { title:'Sagi Haviv: appropriate, distinctive, simple', fact:'Haviv\'s three criteria are appropriate, distinctive and simple. He describes a logo as identification, not communication, and says colour waits until there\'s a distinctive, ownable silhouette.', read:'This is the method for this round. All work is in black and white first. Each concept is judged on personality and silhouette, not on how much it explains.', links:[{t:'Logo Geek podcast: Sagi Haviv', u:'https://logogeek.uk/podcast/sagi-haviv'},{t:'The Futur: What makes a logo great', u:'https://thefutur.com/content/what-makes-a-logo-great-with-sagi-haviv'}] }
];
export const decision = [
  { q:'Strongest relationship with Hary', a:'A1', why:'One cut turns possibility into something that can stand, the move from knowing solutions exist to making them work.' },
  { q:'Strongest independent silhouette', a:'A1', why:'It can be described in five words and drawn from memory. It has no gaps, so it reads the same from 16 px to signage.' },
  { q:'Feels most intelligent and capable', a:'C1 / A1', why:'C1 is more incisive; A1 is calmer and more grounded. Hary needs capability as much as cleverness, which tips it to A1.' },
  { q:'Greatest long-term potential', a:'A1', why:'Plain enough to take on meaning through use (the Chase precedent), and it ties to no sector, technology or letter.' },
  { q:'Most distinctive today', a:'C1', why:'The asymmetric split is more unusual at first sight. A1\'s distinctiveness depends on its exact proportion and on consistent use.' },
  { q:'Fewest unintended associations', a:'A1', why:'At worst a pebble or a dot. C1 risks fintech or a sail; B2 risks the letter D.' }
];
export const colours = [
  { name:'Charcoal', hex:'#171A19', rgb:'23 26 25', cmyk:'12 0 4 90', use:'Symbol, wordmark, text.', on:'#F3F1EB' },
  { name:'Ivory', hex:'#F3F1EB', rgb:'243 241 235', cmyk:'0 1 3 5', use:'Primary ground.', on:'#171A19' },
  { name:'White', hex:'#FFFFFF', rgb:'255 255 255', cmyk:'0 0 0 0', use:'Documents, UI.', on:'#171A19' },
  { name:'Slate', hex:'#5F6E6A', rgb:'95 110 106', cmyk:'14 0 4 57', use:'Secondary background colour only.', on:'#F3F1EB' }
];

export const win = { d: P.A1 };
