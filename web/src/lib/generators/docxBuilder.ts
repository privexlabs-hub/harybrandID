// Hary Word document builder v01 (typed port of
// 13_SOURCE_FILES_AND_WORKING_DOCUMENTS/06_PRESENTATION_SOURCE_FILES/hary-docx-builder.js),
// ported from docx 8.5 (passed in as `D`) to the bundled docx 9 module.
// Produces editable .docx files from simple content specs. createDocx(logoBytes, logoW, logoH).
import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  ImageRun,
  PageNumber,
  Paragraph,
  ShadingType,
  TabStopType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from "docx";

export type DocxChild = Paragraph | Table;
export interface RunOpts { mono?: boolean; pt?: number; b?: boolean; c?: string; caps?: boolean }
export interface ParaOpts extends RunOpts { before?: number; after?: number; line?: number; right?: boolean; rule?: number; keep?: boolean }
interface CellOpts extends RunOpts { w?: number; first?: boolean; fill?: string; top?: number; bot?: number; botc?: string; right?: boolean }
export interface TableOpts { mono?: number[]; right?: number[]; bold?: boolean; fill?: string }
export interface BuildSpec { title: string; headerRight?: string; body: DocxChild[] }
type CellContent = string | Paragraph | (string | Paragraph)[];

export function createDocx(logo: Uint8Array, lw: number, lh: number) {
  const F = "Instrument Sans", MONO = "JetBrains Mono", CH = "171A19", GR = "3D413F", ASH = "5E625F", ST = "D9D6CE";
  const mm = function (v: number) { return Math.round(v * 56.7); };
  const NB = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
  const NOB = { top: NB, bottom: NB, left: NB, right: NB, insideHorizontal: NB, insideVertical: NB };
  function run(t: string, o?: RunOpts) { o = o || {}; return new TextRun({ text: t, font: o.mono ? MONO : F, size: Math.round((o.pt || 10.5) * 2), bold: !!o.b, color: o.c || CH, characterSpacing: o.mono ? 20 : undefined, allCaps: !!o.caps }); }
  function p(t: string | TextRun[], o?: ParaOpts) {
    const op = o || {};
    const runs = Array.isArray(t) ? t : String(t).split("\n").map(function (l, i) { const r = run(l, op); return i ? [new TextRun({ break: 1 }), r] : [r]; }).reduce(function (a, b) { return a.concat(b); }, [] as TextRun[]);
    return new Paragraph({ children: runs, spacing: { before: op.before || 0, after: op.after == null ? 120 : op.after, line: op.line || 300 }, alignment: op.right ? AlignmentType.RIGHT : undefined, border: op.rule ? { bottom: { style: BorderStyle.SINGLE, size: op.rule, color: CH, space: 6 } } : undefined, keepNext: !!op.keep });
  }
  function label(t: string, o?: ParaOpts) { return p(t, Object.assign({ mono: true, pt: 7.5, c: ASH, caps: true, after: 60 }, o || {})); }
  function h1(t: string) { return [p(t, { pt: 24, b: true, after: 80, line: 260, keep: true }), groundLine(50)]; }
  function h2(t: string) { return p(t, { pt: 13, b: true, before: 280, after: 100, keep: true }); }
  function groundLine(w?: number) { return new Paragraph({ children: [], spacing: { after: 240 }, border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: CH, space: 1 } }, indent: { right: mm(170 - (w || 50)) } }); }
  function cell(c: CellContent, o?: CellOpts) {
    const op = o || {};
    const kids = (Array.isArray(c) ? c : [c]).map(function (x) { return typeof x === "string" ? p(x, { pt: op.pt || 9.5, b: op.b, c: op.c, mono: op.mono, caps: op.caps, after: 0, right: op.right, line: 260 }) : x; });
    return new TableCell({ children: kids, width: op.w ? { size: op.w, type: WidthType.PERCENTAGE } : undefined, margins: { top: 90, bottom: 90, left: op.first ? 0 : 100, right: 100 }, shading: op.fill ? { fill: op.fill, type: ShadingType.CLEAR, color: "auto" } : undefined,
      borders: { top: op.top ? { style: BorderStyle.SINGLE, size: op.top, color: CH } : NB, bottom: { style: BorderStyle.SINGLE, size: op.bot || 4, color: op.botc || ST }, left: NB, right: NB } });
  }
  function table(head: string[], rows: CellContent[][], widths: number[], opt?: TableOpts) {
    const op = opt || {};
    const tr = [new TableRow({ tableHeader: true, children: head.map(function (h, i) { return cell(h, { w: widths[i], mono: true, pt: 7, c: ASH, caps: true, top: 12, first: i === 0, right: !!op.right && op.right.indexOf(i) >= 0 }); }) })];
    rows.forEach(function (r) { tr.push(new TableRow({ cantSplit: true, children: r.map(function (c, i) { return cell(c, { w: widths[i], first: i === 0, mono: !!op.mono && op.mono.indexOf(i) >= 0, right: !!op.right && op.right.indexOf(i) >= 0, b: op.bold, fill: op.fill }); }) })); });
    return new Table({ rows: tr, width: { size: 100, type: WidthType.PERCENTAGE }, borders: NOB });
  }
  function kv(rows: CellContent[][], w?: number) { const ww = w || 32; return new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, borders: NOB, rows: rows.map(function (r, i) { return new TableRow({ cantSplit: true, children: [cell(r[0], { w: ww, mono: true, pt: 7.5, c: ASH, caps: true, first: true, top: i === 0 ? 12 : 0 }), cell(r[1], { w: 100 - ww, top: i === 0 ? 12 : 0 })] }); }) }); }
  function field(lbl: string, lines?: number) { const out: Paragraph[] = [label(lbl, { before: 160 })]; for (let i = 0; i < (lines || 1); i++) out.push(new Paragraph({ children: [run(" ")], spacing: { after: 0, line: 420 }, border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: ST, space: 1 } } })); return out; }
  function check(items: string[]) { return items.map(function (t) { return p([run("☐  ", { pt: 11 }), run(t)], { after: 100 }); }); }
  function totals(rows: CellContent[][]) { return new Table({ width: { size: 50, type: WidthType.PERCENTAGE }, alignment: AlignmentType.RIGHT, borders: NOB, rows: rows.map(function (r, i) { const last = i === rows.length - 1; return new TableRow({ children: [cell(r[0], { first: true, b: last, pt: last ? 11 : 9.5, c: last ? CH : GR, top: last ? 12 : 0, bot: last ? 0 : 4 }), cell(r[1], { mono: true, right: true, b: last, pt: last ? 11 : 9.5, top: last ? 12 : 0, bot: last ? 0 : 4 })] }); }) }); }
  function header(right?: string) {
    return new Header({ children: [new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, borders: NOB, rows: [new TableRow({ children: [
      new TableCell({ borders: NOB, width: { size: 50, type: WidthType.PERCENTAGE }, children: [new Paragraph({ children: [new ImageRun({ type: "png", data: logo, transformation: { width: lw, height: lh } })] })] }),
      new TableCell({ borders: NOB, width: { size: 50, type: WidthType.PERCENTAGE }, children: [p(right || "[Street address]\n[City, postcode]\n[hary.com]", { pt: 8, c: GR, right: true, after: 0, line: 240 })] })] })] })] });
  }
  function footer() { return new Footer({ children: [new Paragraph({ border: { top: { style: BorderStyle.SINGLE, size: 4, color: CH, space: 6 } }, tabStops: [{ type: TabStopType.RIGHT, position: mm(170) }], children: [run("[Hary legal entity name] · [Registered number] · [Registered address]", { pt: 7, c: ASH }), new TextRun({ children: ["\tPage ", PageNumber.CURRENT, " of ", PageNumber.TOTAL_PAGES], font: F, size: 14, color: ASH })] })] }); }
  function build(spec: BuildSpec) {
    return new Document({ creator: "Hary", title: spec.title, description: "Hary brand document template v01",
      styles: { default: { document: { run: { font: F, size: 21, color: CH }, paragraph: { spacing: { line: 300 } } } } },
      sections: [{ properties: { page: { size: { width: mm(210), height: mm(297) }, margin: { top: mm(42), bottom: mm(28), left: mm(20), right: mm(20), header: mm(14), footer: mm(12) } } }, headers: { default: header(spec.headerRight) }, footers: { default: footer() }, children: spec.body }] });
  }
  return { p: p, label: label, h1: h1, h2: h2, groundLine: groundLine, table: table, kv: kv, field: field, check: check, totals: totals, build: build, run: run, mm: mm };
}

export type DocxBuilder = ReturnType<typeof createDocx>;
