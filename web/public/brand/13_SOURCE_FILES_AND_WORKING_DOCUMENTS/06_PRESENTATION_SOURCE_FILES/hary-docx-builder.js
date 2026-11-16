// Hary Word document builder v01. Produces editable .docx files from simple content specs.
// HARY_DOCX(D, logoBytes, logoW, logoH) where D = docx library.
var HARY_DOCX = function (D, logo, lw, lh) {
  var F = 'Instrument Sans', MONO = 'JetBrains Mono', CH = '171A19', GR = '3D413F', ASH = '5E625F', ST = 'D9D6CE', IV = 'F3F1EB';
  var mm = function (v) { return Math.round(v * 56.7); };
  var NB = { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  var NOB = { top: NB, bottom: NB, left: NB, right: NB, insideHorizontal: NB, insideVertical: NB };
  function run(t, o) { o = o || {}; return new D.TextRun({ text: t, font: o.mono ? MONO : F, size: Math.round((o.pt || 10.5) * 2), bold: !!o.b, color: o.c || CH, characterSpacing: o.mono ? 20 : undefined, allCaps: !!o.caps }); }
  function p(t, o) { o = o || {}; var runs = Array.isArray(t) ? t : String(t).split('\n').map(function (l, i) { var r = run(l, o); return i ? [new D.TextRun({ break: 1 }), r] : [r]; }).reduce(function (a, b) { return a.concat(b); }, []); return new D.Paragraph({ children: runs, spacing: { before: o.before || 0, after: o.after == null ? 120 : o.after, line: o.line || 300 }, alignment: o.right ? D.AlignmentType.RIGHT : undefined, border: o.rule ? { bottom: { style: D.BorderStyle.SINGLE, size: o.rule, color: CH, space: 6 } } : undefined, keepNext: !!o.keep }); }
  function label(t, o) { return p(t, Object.assign({ mono: true, pt: 7.5, c: ASH, caps: true, after: 60 }, o || {})); }
  function h1(t) { return [p(t, { pt: 24, b: true, after: 80, line: 260, keep: true }), groundLine(50)]; }
  function h2(t) { return p(t, { pt: 13, b: true, before: 280, after: 100, keep: true }); }
  function groundLine(w) { return new D.Paragraph({ children: [], spacing: { after: 240 }, border: { bottom: { style: D.BorderStyle.SINGLE, size: 12, color: CH, space: 1 } }, indent: { right: mm(170 - (w || 50)) } }); }
  function cell(c, o) { o = o || {}; var kids = (Array.isArray(c) ? c : [c]).map(function (x) { return typeof x === 'string' ? p(x, { pt: o.pt || 9.5, b: o.b, c: o.c, mono: o.mono, caps: o.caps, after: 0, right: o.right, line: 260 }) : x; });
    return new D.TableCell({ children: kids, width: o.w ? { size: o.w, type: D.WidthType.PERCENTAGE } : undefined, margins: { top: 90, bottom: 90, left: o.first ? 0 : 100, right: 100 }, shading: o.fill ? { fill: o.fill, type: D.ShadingType.CLEAR, color: 'auto' } : undefined,
      borders: { top: o.top ? { style: D.BorderStyle.SINGLE, size: o.top, color: CH } : NB, bottom: { style: D.BorderStyle.SINGLE, size: o.bot || 4, color: o.botc || ST }, left: NB, right: NB } }); }
  function table(head, rows, widths, opt) { opt = opt || {};
    var tr = [new D.TableRow({ tableHeader: true, children: head.map(function (h, i) { return cell(h, { w: widths[i], mono: true, pt: 7, c: ASH, caps: true, top: 12, first: i === 0, right: opt.right && opt.right.indexOf(i) >= 0 }); }) })];
    rows.forEach(function (r) { tr.push(new D.TableRow({ cantSplit: true, children: r.map(function (c, i) { return cell(c, { w: widths[i], first: i === 0, mono: opt.mono && opt.mono.indexOf(i) >= 0, right: opt.right && opt.right.indexOf(i) >= 0, b: opt.bold, fill: opt.fill }); }) })); });
    return new D.Table({ rows: tr, width: { size: 100, type: D.WidthType.PERCENTAGE }, borders: NOB }); }
  function kv(rows, w) { w = w || 32; return new D.Table({ width: { size: 100, type: D.WidthType.PERCENTAGE }, borders: NOB, rows: rows.map(function (r, i) { return new D.TableRow({ cantSplit: true, children: [cell(r[0], { w: w, mono: true, pt: 7.5, c: ASH, caps: true, first: true, top: i === 0 ? 12 : 0 }), cell(r[1], { w: 100 - w, top: i === 0 ? 12 : 0 })] }); }) }); }
  function field(lbl, lines) { var out = [label(lbl, { before: 160 })]; for (var i = 0; i < (lines || 1); i++) out.push(new D.Paragraph({ children: [run(' ')], spacing: { after: 0, line: 420 }, border: { bottom: { style: D.BorderStyle.SINGLE, size: 4, color: ST, space: 1 } } })); return out; }
  function check(items) { return items.map(function (t) { return p([run('\u2610  ', { pt: 11 }), run(t)], { after: 100 }); }); }
  function totals(rows) { return new D.Table({ width: { size: 50, type: D.WidthType.PERCENTAGE }, alignment: D.AlignmentType.RIGHT, borders: NOB, rows: rows.map(function (r, i) { var last = i === rows.length - 1; return new D.TableRow({ children: [cell(r[0], { first: true, b: last, pt: last ? 11 : 9.5, c: last ? CH : GR, top: last ? 12 : 0, bot: last ? 0 : 4 }), cell(r[1], { mono: true, right: true, b: last, pt: last ? 11 : 9.5, top: last ? 12 : 0, bot: last ? 0 : 4 })] }); }) }); }
  function header(right) {
    return new D.Header({ children: [new D.Table({ width: { size: 100, type: D.WidthType.PERCENTAGE }, borders: NOB, rows: [new D.TableRow({ children: [
      new D.TableCell({ borders: NOB, width: { size: 50, type: D.WidthType.PERCENTAGE }, children: [new D.Paragraph({ children: [new D.ImageRun({ data: logo, transformation: { width: lw, height: lh } })] })] }),
      new D.TableCell({ borders: NOB, width: { size: 50, type: D.WidthType.PERCENTAGE }, children: [p(right || '[Street address]\n[City, postcode]\n[hary.com]', { pt: 8, c: GR, right: true, after: 0, line: 240 })] })] })] })] });
  }
  function footer() { return new D.Footer({ children: [new D.Paragraph({ border: { top: { style: D.BorderStyle.SINGLE, size: 4, color: CH, space: 6 } }, tabStops: [{ type: D.TabStopType.RIGHT, position: mm(170) }], children: [run('[Hary legal entity name] · [Registered number] · [Registered address]', { pt: 7, c: ASH }), new D.TextRun({ children: ['\tPage ', D.PageNumber.CURRENT, ' of ', D.PageNumber.TOTAL_PAGES], font: F, size: 14, color: ASH })] })] }); }
  function build(spec) {
    return new D.Document({ creator: 'Hary', title: spec.title, description: 'Hary brand document template v01',
      styles: { default: { document: { run: { font: F, size: 21, color: CH }, paragraph: { spacing: { line: 300 } } } } },
      sections: [{ properties: { page: { size: { width: mm(210), height: mm(297) }, margin: { top: mm(42), bottom: mm(28), left: mm(20), right: mm(20), header: mm(14), footer: mm(12) } } }, headers: { default: header(spec.headerRight) }, footers: { default: footer() }, children: spec.body }] });
  }
  return { p: p, label: label, h1: h1, h2: h2, groundLine: groundLine, table: table, kv: kv, field: field, check: check, totals: totals, build: build, run: run, mm: mm };
};
