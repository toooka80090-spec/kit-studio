// VAMOS 2027 - After Effects: File > Scripts > Run Script File... > this file (keep it next to the "footage" folder)
// One clean video (picture + sound, no copy) with every line and numeral above it as live type: CoFo Sans Pro Arabic / Figtree
(function () {
  try {
  var D = /*DATA*/null;
  var here = new File($.fileName).parent, dir = here.fsName + "/footage/", missing = [], fonts = {};
  if (!new File(dir + "VAMOS-2027-clean.mp4").exists) {   // script run from somewhere else: ask where the footage is
    var pick = Folder.selectDialog("Select the VAMOS-2027-AE folder (the one that contains \"footage\")"); if (!pick) { return; }
    here = new File(pick.fsName + "/footage/VAMOS-2027-clean.mp4").exists ? pick : pick.parent; dir = here.fsName + "/footage/";
  }
  var K = D.keys, BREAK = K.BREAK, HEAL = K.HEAL, FE = K.FE, FLIP = K.FLIP, RB = K.RB, DUR = D.total / D.fps;
  var AR = "CoFoSansProArabic-Bold", ARB = "CoFoSansProArabic-Black", NUM = "Figtree-Black";
  var LIME = [154 / 255, 208 / 255, 12 / 255], WHITE = [1, 1, 1], BLACK = [0, 0, 0];
  var fresh = !app.project || (app.project.numItems === 0 && !app.project.file);
  if (!app.project) { app.newProject(); }
  app.beginUndoGroup("VAMOS 2027");
  var bin = app.project.items.addFolder("VAMOS 2027 footage");
  var comp = app.project.items.addComp("VAMOS 2027", 1080, 1920, 1, DUR, D.fps);
  comp.bgColor = BLACK;

  function T(l, n) { return l.property("ADBE Transform Group").property("ADBE " + n); }
  // keys: [[time, value], ...]; ease: "lin", "io" (ease both), "out" (fast start, soft landing), "in", "hold"
  function anim(prop, keys, ease) {
    var i, k, n, a, b, dim;
    for (i = 0; i < keys.length; i++) { prop.setValueAtTime(keys[i][0], keys[i][1]); }
    for (i = 0; i < keys.length; i++) {
      k = prop.nearestKeyIndex(keys[i][0]);
      if (ease === "hold") { prop.setInterpolationTypeAtKey(k, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD); continue; }
      if (ease === "lin") { prop.setInterpolationTypeAtKey(k, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR); continue; }
      dim = prop.keyInTemporalEase(k).length; a = []; b = [];
      for (n = 0; n < dim; n++) {
        a.push(new KeyframeEase(0, ease === "in" ? 1 : 80)); b.push(new KeyframeEase(0, ease === "out" ? 1 : 80));
      }
      prop.setTemporalEaseAtKey(k, a, b);
    }
  }
  function s3(v) { return [v, v, 100]; }
  function shadow(l, color, opacity, soft, dist) {
    var e = l.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");
    e.property("ADBE Drop Shadow-0001").setValue(color); e.property("ADBE Drop Shadow-0002").setValue(opacity);
    e.property("ADBE Drop Shadow-0004").setValue(dist); e.property("ADBE Drop Shadow-0005").setValue(soft); return e;
  }
  function text(name, str, font, size, color, x, y, from, to, rtl) {
    var l = comp.layers.addText(str), p = l.property("ADBE Text Properties").property("ADBE Text Document"), d = p.value;
    try { d.resetCharStyle(); } catch (e0) {}
    d.font = font; d.fontSize = size; d.applyFill = true; d.fillColor = color; d.applyStroke = false; d.tracking = 0;
    d.justification = ParagraphJustification.CENTER_JUSTIFY;
    if (rtl) { try { d.composerEngine = ComposerEngine.UNIVERSAL_TYPE_ENGINE; } catch (e1) {} try { d.direction = ParagraphDirection.DIRECTION_RIGHT_TO_LEFT; } catch (e2) {} }
    p.setValue(d); if (p.value.font !== font) { fonts[font] = 1; }
    l.name = name; T(l, "Anchor Point").setValue([0, 0, 0]); T(l, "Position").setValue([x, y, 0]); l.inPoint = from; l.outPoint = to; return l;
  }
  function child(l, parent, x, y) { l.parent = parent; T(l, "Position").setValue([x, y, 0]); T(l, "Scale").setValue([100, 100, 100]); return l; }
  function nul(name, x, y, from) {
    var l = comp.layers.addNull(DUR); l.name = name; T(l, "Anchor Point").setValue([0, 0, 0]); T(l, "Position").setValue([x, y, 0]); T(l, "Opacity").setValue(0); l.inPoint = from; return l;
  }
  function fillAt(l, t) {   // black on lime, lime from the flip on
    var e = l.property("ADBE Effect Parade").addProperty("ADBE Fill"); anim(e.property("ADBE Fill-0002"), [[t - 1, [0, 0, 0, 1]], [t, [LIME[0], LIME[1], LIME[2], 1]]], "hold");
    var g = shadow(l, [LIME[0], LIME[1], LIME[2], 1], 0, 60, 0); anim(g.property("ADBE Drop Shadow-0002"), [[t - 1, 0], [t, 190]], "hold");
  }

  var l, i, q, f, clean = new File(dir + "VAMOS-2027-clean.mp4");
  if (clean.exists) { q = app.project.importFile(new ImportOptions(clean)); q.parentFolder = bin; l = comp.layers.add(q); l.name = "clean video + sound"; l.locked = true; } else { missing.push("VAMOS-2027-clean.mp4"); }

  // ---- Arabic copy
  for (i = 0; i < D.titles.length; i++) {
    q = D.titles[i]; l = text("title " + (i + 1), q.s, AR, 66, WHITE, 540, 156, q.a, q.b, true); shadow(l, [0, 0, 0, 1], 200, 60, 6);
    anim(T(l, "Opacity"), [[q.a + 0.1, 0], [q.a + 0.55, 100]], "out"); anim(T(l, "Position"), [[q.a + 0.1, [540, 186, 0]], [q.a + 0.55, [540, 156, 0]]], "out");
  }
  l = text("note", D.note, AR, 46, WHITE, 540, 1773, RB + 0.6, RB + 5.5, true); shadow(l, [0, 0, 0, 1], 200, 40, 4);
  anim(T(l, "Opacity"), [[RB + 0.7, 0], [RB + 1.1, 100], [RB + 5, 100], [RB + 5.4, 0]], "lin");
  var tags = [], w = [];   // two colours on one line, spaced from the widths the installed font really has
  for (i = 0; i < 2; i++) {
    q = D.tag[i]; l = text("tag " + (i + 1), q.s, i ? ARB : AR, 54, i ? LIME : WHITE, 540, 1772, BREAK + 1, HEAL + 0.45, true); w[i] = l.sourceRectAtTime(BREAK + 2, false).width; tags[i] = l;
  }
  D.tag[0].x = 540 + (w[1] + 16) / 2; D.tag[1].x = 540 - (w[0] + 16) / 2;
  for (i = 0; i < 2; i++) {
    q = D.tag[i]; l = tags[i]; shadow(l, [0, 0, 0, 1], 200, 44, 4);
    anim(T(l, "Position"), [[BREAK + 1.1, [q.x, 1812, 0]], [BREAK + 1.6, [q.x, 1772, 0]]], "out");
    anim(T(l, "Opacity"), [[BREAK + 1.1, 0], [BREAK + 1.5, 100], [HEAL + 0.15, 100], [HEAL + 0.4, 0]], "lin");
  }
  // ---- the end card: 2026 > 2027. END follows the shake that is in the video, YEAR carries the numerals
  var end = nul("END (shake)", 540, 960, FE), year = nul("YEAR", 540, 930, FE);
  T(end, "Position").expression = "var F=" + FLIP + ",B=" + D.bursts + ",s=time-F,k=0;\nif(s>=0){k=Math.exp(-s*6)*26;for(var i=0;i<B.length;i++){if(s>B[i][0]&&B[i][0]>0.2)k+=Math.exp(-(s-B[i][0])*12)*4*B[i][1];}}\n[value[0]+Math.sin(time*83)*k,value[1]+Math.cos(time*97)*k]";
  anim(T(end, "Scale"), [[FLIP, s3(100)], [FLIP + 6, s3(103)]], "lin");
  child(year, end, 0, -30);
  anim(T(year, "Scale"), [[FE + 0.75, s3(60)], [FE + 1.05, s3(104)], [FE + 1.25, s3(100)], [FLIP - 0.034, s3(100)], [FLIP, s3(145)], [FLIP + 0.5, s3(100)]], "out");
  for (i = 0; i < D.digits.length; i++) {
    q = D.digits[i]; f = i > 2;
    l = text(f ? "flip " + q.s : "digit " + (i + 1), q.s, NUM, 300, BLACK, q.x, 1035, i === 4 ? FLIP - 0.0722 : FE + 0.7, i === 3 ? FLIP - 0.0722 : DUR, false);
    child(l, year, q.x - 540, 0); T(l, "Anchor Point").setValue([0, -105, 0]); fillAt(l, FLIP);
    if (i !== 4) { anim(T(l, "Opacity"), [[FE + 0.75, 0], [FE + 0.9, 100]], "lin"); }
    if (f) { l.threeDLayer = true; if (i === 3) { anim(T(l, "Rotate X"), [[FLIP - 0.35, 0], [FLIP - 0.0722, -90]], "in"); } else { anim(T(l, "Rotate X"), [[FLIP - 0.0722, 90], [FLIP, 0]], "lin"); } }
  }
  l = text("greeting", D.wish, AR, 76, WHITE, 540, 1255, FLIP + 0.45, DUR, true); child(l, end, 0, 264); T(l, "Anchor Point").setValue([0, -31, 0]);
  anim(T(l, "Scale"), [[FLIP + 0.5, s3(60)], [FLIP + 0.74, s3(104)], [FLIP + 0.9, s3(100)]], "out"); anim(T(l, "Opacity"), [[FLIP + 0.5, 0], [FLIP + 0.65, 100]], "lin");
  q = [[RB, "Rebrand video"], [BREAK, "Glass break"], [HEAL, "Brand film"], [FE, "V window"], [FLIP, "2027"]];
  for (i = 0; i < q.length; i++) { comp.markerProperty.setValueAtTime(q[i][0], new MarkerValue(q[i][1])); }
  app.endUndoGroup();
  comp.openInViewer();
  var saved = false, aep = new File(here.fsName + "/VAMOS-2027.aep");
  if (fresh && !missing.length && !aep.exists) { try { app.project.save(aep); saved = aep.exists; } catch (e3) {} }
  q = []; for (i in fonts) { if (fonts.hasOwnProperty(i)) { q.push(i); } }
  if (missing.length || q.length) {
    alert((missing.length ? "Missing footage:\n" + missing.join("\n") + "\n\n" : "") + (q.length ? "Fonts not installed (activate them, then run the script again):\n" + q.join("\n") : ""));
  }
  alert(saved ? "Done. Project saved:\n" + aep.fsName : "Done. Save the project now: File > Save As");
  } catch (err) { alert("VAMOS script error, line " + err.line + ":\n" + err.message); }
}());
