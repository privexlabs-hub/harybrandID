// Export helper used by the build scripts: renders a template SVG to PNG with brand fonts embedded.
var HARY_SOCIAL_EXPORT = async function (svgText, W, H, b64, createCanvas) {
  var css = '<style>' + [['Instrument Sans', 600, b64[600]], ['Instrument Sans', 500, b64[500]], ['Instrument Sans', 400, b64[400]], ['JetBrains Mono', 400, b64.mono]].map(function (f) { return "@font-face{font-family:'" + f[0] + "';font-weight:" + f[1] + ';src:url(data:font/woff;base64,' + f[2] + ')}'; }).join('') + '</style>';
  var s = svgText.replace(/(<svg[^>]*>)/, '$1' + css).replace(/<g id="GUIDES_HIDDEN"[\s\S]*?<\/g>/, '');
  var img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); await img.decode();
  var c = createCanvas(W, H); c.getContext('2d').drawImage(img, 0, 0, W, H); return c;
};
