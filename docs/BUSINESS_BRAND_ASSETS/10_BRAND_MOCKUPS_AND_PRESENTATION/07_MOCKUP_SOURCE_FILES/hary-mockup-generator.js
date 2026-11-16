// Hary mockup generator v01. Composes approved previews into presentation scenes.
// Every output is marked MOCKUP and named HARY_MOCKUP_*. Mockups are for presentation only, never for production.
var HARY_MOCKUP = function (createCanvas, readImage, saveFile) {
  var C = { ch: '#171A19', iv: '#F3F1EB', wh: '#FFFFFF', sl: '#5F6E6A', st: '#D9D6CE', mi: '#ECE9E2', gr: '#3D413F', ash: '#5E625F' };
  var W = 2400, H = 1600;
  function scene(bg) { var c = createCanvas(W, H), x = c.getContext('2d'); x.fillStyle = bg || C.st; x.fillRect(0, 0, W, H); return { c: c, x: x }; }
  function item(x, img, cx, cy, w, rot, sh) {
    var h = w * img.height / img.width; x.save(); x.translate(cx, cy); x.rotate((rot || 0) * Math.PI / 180);
    x.shadowColor = 'rgba(23,26,25,' + (sh == null ? 0.22 : sh) + ')'; x.shadowBlur = w * 0.05; x.shadowOffsetY = w * 0.025;
    x.drawImage(img, -w / 2, -h / 2, w, h); x.restore(); return h;
  }
  function tag(x, dark) {
    x.save(); x.font = '500 26px "JetBrains Mono", monospace'; var t = 'MOCKUP · PRESENTATION ONLY · NOT FOR PRODUCTION', tw = x.measureText(t).width;
    x.fillStyle = dark ? C.iv : C.ch; x.fillRect(48, H - 96, tw + 48, 52); x.fillStyle = dark ? C.ch : C.iv; x.fillText(t, 72, H - 61); x.restore();
  }
  function rr(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
  function crop(img, sx, sy, sw, sh) { var c = createCanvas(sw, sh); c.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh); return c; }
  function trim(img, b, Wmm) { var k = img.width / (Wmm + 2 * b), p = Math.round(b * k); return crop(img, p, p, img.width - 2 * p, img.height - 2 * p); }
  return { C: C, W: W, H: H, scene: scene, item: item, tag: tag, rr: rr, crop: crop, trim: trim };
};
