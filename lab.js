// ═════════════════════════ 면역 실험실 ═════════════════════════
const INFO = {
  skin: "<b>피부(표피)</b> — 촘촘한 세포층과 바깥쪽의 죽은 세포층(각질)이 병원체가 몸 안으로 들어오는 것을 막는다. 땀·피지는 약한 산성이라 세균 번식을 억제한다.",
  dermis: "<b>진피</b> — 표피 아래 결합 조직. 모세 혈관과 비만세포, 조직에 머무는 대식세포가 있다.",
  cap: "<b>모세 혈관</b> — 염증 반응 때 히스타민 때문에 넓어지고(확장) 벽의 틈이 커져(투과성 증가) 백혈구와 혈장이 조직으로 나온다.",
  rbc: "<b>적혈구</b> — 혈관 안에서 산소를 운반한다.",
  mast: "<b>비만세포</b> — 조직이 손상되면 <b>히스타민</b>을 분비해 염증 반응을 일으킨다.",
  hist: "<b>히스타민</b> — 모세 혈관을 확장시키고 투과성을 높인다. 그래서 상처 부위가 붉어지고 부어오르며 열이 난다.",
  neu: "<b>호중구</b>(백혈구) — 염증 부위로 가장 먼저 모이는 식세포. 모세 혈관 벽을 빠져나와 병원체를 삼킨다. 핵이 여러 엽으로 나뉘어 있다.",
  mac: "<b>대식세포</b> — 큰 식세포. 병원체를 삼켜(식세포 작용) 리소좀의 효소로 분해한다. 분해한 항원 조각을 세포 표면에 내보여 <b>보조 T 림프구</b>에게 알린다(항원 제시).",
  bac: "<b>세균(병원체)</b> — 표면의 독특한 분자가 <b>항원</b>이 된다. 면역 세포는 이 항원을 알아보고 반응한다.",
  ag: "<b>항원</b> — 면역 반응을 일으키는 물질. 병원체 표면의 단백질 등이다. 항체는 특정 항원에만 결합한다(<b>특이성</b>).",
  wound: "<b>상처</b> — 피부가 손상되면 병원체가 몸 안으로 들어올 수 있다.",
  th: "<b>보조 T 림프구</b> — 대식세포가 제시한 항원을 인식하고 활성화되어, B 림프구와 세포독성 T 림프구의 활성화를 돕는다(신호 물질 분비).",
  b: "<b>B 림프구</b> — 골수에서 만들어지고 성숙한다. 항원과 보조 T 림프구의 도움을 받으면 증식하여 <b>형질 세포</b>와 <b>기억 세포</b>로 분화한다.",
  plasma: "<b>형질 세포</b> — B 림프구가 분화한 세포. 많은 양의 <b>항체</b>를 만들어 분비한다(체액성 면역). 항체를 만드는 거친면 소포체가 발달해 있다.",
  mem: "<b>기억 세포</b> — 오래 남아 있다가 같은 항원이 다시 들어오면 빠르게 형질 세포로 분화해 많은 항체를 만든다(<b>2차 면역 반응</b>).",
  ab: "<b>항체</b> — Y자 모양의 단백질(면역 단백질). 두 팔 끝의 <b>항원 결합 부위</b>가 특정 항원에만 결합한다. 항원-항체 반응으로 병원체가 뭉치면 식세포가 쉽게 제거한다.",
  cyto: "<b>신호 물질</b> — 활성화된 보조 T 림프구가 분비하여 B 림프구와 세포독성 T 림프구를 활성화한다.",
  tc: "<b>세포독성 T 림프구</b> — 병원체에 감염된 세포를 직접 찾아 파괴한다(<b>세포성 면역</b>).",
  inf: "<b>바이러스에 감염된 세포</b> — 세포 표면에 바이러스 항원 조각을 내보인다. 세포독성 T 림프구가 이것을 알아보고 파괴한다.",
  virus: "<b>바이러스</b> — 스스로 증식하지 못하고 숙주 세포 안에서 증식한다. 세포 안에 숨어 있으면 항체가 닿지 못하므로 세포성 면역이 필요하다.",
  well: "<b>표준 혈청</b> — 항A 혈청에는 응집소 α(항A 항체), 항B 혈청에는 응집소 β(항B 항체), 항Rh 혈청에는 Rh 응집소가 들어 있다.",
  rbcA: "<b>적혈구와 응집원</b> — A형은 응집원 A, B형은 응집원 B, AB형은 둘 다, O형은 둘 다 없다. Rh⁺형은 Rh 응집원이 있다.",
  slide: "<b>받침 유리</b> — 혈액 한 방울과 표준 혈청을 섞어 응집 여부를 본다.",
};
const XQ = B.Quaternion.RotationAxis(new V(0, 0, 1), -Math.PI / 2);
const XQn = () => XQ.clone();
const BLUE = "#7cc4ff";
// ── 공용 모양 ──
function merge(parts) { return B.Mesh.MergeMeshes(parts, true, true, undefined, false, true); }
function yMesh(tip) {   // 항체(Y): 흰 줄기·팔, 끝(항원 결합 부위)은 색
  const parts = [], cap = (a, b, r, hex) => { const d = b.subtract(a), c = B.MeshBuilder.CreateCapsule("y", { radius: r, height: d.length() + 2 * r, tessellation: 10, subdivisions: 1 }, scene); c.position = V.Center(a, b); c.rotationQuaternion = upTo(d, new B.Quaternion()); c.material = M(hex, { e: 0.35 }); parts.push(c); };
  const O = new V(0, 0.05, 0);
  cap(new V(0, -0.85, 0), O, 0.13, "#e9edff");
  for (const s of [-1, 1]) { const d = new V(s * Math.sin(0.62), Math.cos(0.62), 0), e = O.add(d.scale(0.75)); cap(O, e, 0.12, "#e9edff"); cap(e, e.add(d.scale(0.32)), 0.15, tip); }
  return merge(parts);
}
function dynMerged(mesh, n, info) { const d = new Dyn(mesh, n, "#ffffff", info); d.m.material = mesh._mm || d.m.material; return d; }
function keepMat(mesh) { mesh._mm = mesh.material; return mesh; }
function bacMesh(agHex, body = "#7be3a4") {   // 막대 세균 + 표면 항원(원뿔)
  const parts = []; const c = B.MeshBuilder.CreateCapsule("bc", { radius: 0.42, height: 1.9, tessellation: 14 }, scene); c.rotationQuaternion = XQn(); c.material = M(body, { e: 0.3 }); parts.push(c);
  for (let k = 0; k < 10; k++) { const a = (k * 2.4) % (2 * Math.PI), x = -0.65 + (k % 5) * 0.32, n = new V(0, Math.cos(a), Math.sin(a));
    const s = B.MeshBuilder.CreateCylinder("ag", { height: 0.22, diameterTop: 0, diameterBottom: 0.2, tessellation: 6 }, scene); s.position = new V(x, 0, 0).add(n.scale(0.48)); s.rotationQuaternion = upTo(n, new B.Quaternion()); s.material = M(agHex, { e: 0.45 }); parts.push(s); }
  return keepMat(merge(parts));
}
function cell(d, sv, hex, a = 0.55, amp = 0.07) { const m = lumpy(d, sv, amp); m.material = memOwn("c" + sv + hex, hex, hex, a); return m; }
function nucleus(parent, d, hex, off = V.Zero()) { const n = lumpy(d, d * 3, 0.06); n.parent = parent; n.position = off; n.material = M(hex, { e: 0.3 }); n.isPickable = false; return n; }
function rbcMesh() {
  const prof = [[0, 0.1], [0.35, 0.12], [0.7, 0.22], [0.92, 0.22], [1.0, 0.08], [1.0, -0.08], [0.92, -0.22], [0.7, -0.22], [0.35, -0.12], [0, -0.1]].map(([x, y]) => new V(x, y, 0));
  const m = B.MeshBuilder.CreateLathe("rbc", { shape: prof, tessellation: 28, closed: true, cap: B.Mesh.CAP_ALL }, scene); m.material = M("#e2364a", { e: 0.25 }); return m;
}
function moveTo(m, p) { m.position.copyFrom(p); }
const jit = (t, ph, a) => new V(Math.sin(t * 1.3 + ph) * a, Math.cos(t * 1.1 + ph * 1.7) * a, Math.sin(t * 0.9 + ph * 2.3) * a);

// ═════════════════════════ ① 비특이적 방어 ═════════════════════════
const N1 = {};
const ST1 = [
  { n: "피부와 점막", t0: 0, t1: 3, d: "<b>피부</b>의 촘촘한 세포층과 각질층이 병원체를 막는다. 점막의 점액, 눈물·침의 <b>라이소자임</b>도 병원체의 침입을 막는다(1차 방어선)." },
  { n: "상처로 병원체 침입", t0: 3, t1: 6.5, d: "피부에 <b>상처</b>가 나면 세균이 몸 안(진피)으로 들어와 증식한다." },
  { n: "염증 반응", t0: 6.5, t1: 10, d: "손상된 조직의 <b>비만세포</b>가 <b>히스타민</b>을 분비한다 → 모세 혈관이 <b>확장</b>되고 투과성이 커진다 → 붉어짐, 부어오름, 열, 통증." },
  { n: "백혈구가 혈관 밖으로", t0: 10, t1: 14, d: "혈류가 늘어난 모세 혈관에서 <b>호중구</b>(백혈구)가 혈관 벽을 빠져나와 감염 부위로 이동한다." },
  { n: "식세포 작용", t0: 14, t1: 20, d: "호중구와 <b>대식세포</b>가 세균을 삼킨 뒤(<b>식세포 작용</b>) 리소좀의 분해 효소로 분해한다." },
  { n: "회복", t0: 20, t1: 24, d: "병원체가 제거되면 혈관이 원래대로 돌아오고 염증이 가라앉는다. 이 방어는 병원체의 종류를 가리지 않는다(<b>비특이적 방어</b>)." }];
const CAPY = -3.4, CAPR = (t) => 1.0 + 0.45 * smooth(6.8, 9, t) * (1 - smooth(20, 23, t));
function buildInnate() {
  seed = 3;
  // 표피(세포 4층) — 상처 부분은 갈라진다
  N1.ep = []; const ex = [];
  for (let r = 0; r < 4; r++) for (let x = -13; x <= 13; x += 1.05) for (let z = -4; z <= 4; z += 1.05) { const xx = x + (r % 2) * 0.5; N1.ep.push({ x: xx, y: 2.75 + r * 0.42, z, r }); }
  N1.epD = new Dyn(B.MeshBuilder.CreateSphere("ep", { diameter: 1, segments: 8 }, scene), N1.ep.length, "#f4c9b0", INFO.skin, M("#ffffff", { e: 0.2 }));
  N1.ep.forEach((c, i) => N1.epD.setCol(i, rgbOf(c.r === 3 ? "#f3e6d4" : c.r === 2 ? "#f0cdb4" : "#e7a98e")));
  N1.epD.flush(true);
  const der = B.MeshBuilder.CreateBox("der", { width: 27, height: 9.2, depth: 9 }, scene); der.position.set(0, -2.1, 0); der.material = memOwn("derm", "#f3a7a0", "#ff8080", 0.14); der.metadata = { info: INFO.dermis }; N1.der = der.material;
  for (let k = 0; k < 7; k++) { const pts = []; const y0 = rr(-5.5, 1.6), z0 = rr(-3.5, 3.5); for (let x = -13; x <= 13; x += 1) pts.push(new V(x, y0 + 0.4 * Math.sin(x * 0.6 + k), z0 + 0.4 * Math.cos(x * 0.5 + k))); tube(pts, () => 0.06, M("#f6dcd2", { a: 0.5, e: 0.2 }), INFO.dermis, 6); }
  const cp = B.MeshBuilder.CreateCylinder("cap", { height: 27, diameter: 2, tessellation: 40, cap: B.Mesh.NO_CAP }, scene); cp.rotationQuaternion = XQn(); cp.position.set(0, CAPY, 0);
  cp.material = memOwn("capm", "#ff6b6b", "#ff3b3b", 0.45); cp.material.backFaceCulling = false; cp.metadata = { info: INFO.cap }; N1.cap = cp;
  N1.rb = []; for (let i = 0; i < 26; i++) N1.rb.push({ x0: rr(-13, 13), y: rr(-0.55, 0.55), z: rr(-0.55, 0.55), sp: rr(2.2, 3), ry: rr(0, 3) });
  N1.rbD = new Dyn(rbcMesh(), 26, "#e2364a", INFO.rbc, M("#ffffff", { e: 0.25 }));
  // 비만세포와 과립
  const mc = cell(2.0, 4.1, "#c3a4ff", 0.55); mc.position.set(-5.2, 0.2, -0.8); mc.metadata = { info: INFO.mast }; N1.mcM = mc.material;
  nucleus(mc, 0.8, "#6a4ab0", new V(0.2, 0, 0));
  const gr = []; for (let i = 0; i < 16; i++) gr.push({ p: mc.position.add(randDir().scale(rr(0.3, 0.75))), s: [0.2, 0.2, 0.2], q: B.Quaternion.Identity() });
  const grm = B.MeshBuilder.CreateSphere("gr", { diameter: 1, segments: 6 }, scene);
  { const buf = new Float32Array(16 * gr.length), Mx = new B.Matrix(); gr.forEach((o, i) => { B.Matrix.ComposeToRef(new V(0.2, 0.2, 0.2), B.Quaternion.Identity(), o.p, Mx); Mx.copyToArray(buf, i * 16); }); grm.thinInstanceSetBuffer("matrix", buf, 16, true); grm.material = M("#8a5cff", { e: 0.45 }); grm.isPickable = false; }
  N1.hs = []; for (let i = 0; i < 40; i++) N1.hs.push({ o: randDir().scale(0.6), tgt: new V(rr(-6, 2), CAPY + rr(0.6, 1.4), rr(-1.5, 1.5)), ph: rr(0, 6), ts: 6.6 + i * 0.04 });
  N1.hsD = new Dyn(sphereM(6), 40, "#b58cff", INFO.hist, M("#d2b6ff", { e: 0.6 }));
  // 대식세포(조직에 머문다)
  const mac = cell(3.0, 7.3, "#7cc4ff", 0.42, 0.12); mac.position.set(5.2, 0.4, 1.0); mac.metadata = { info: INFO.mac }; N1.mac = mac; nucleus(mac, 1.0, "#3a5c9a", new V(0.4, -0.2, 0.2));
  // 호중구(혈관 안 → 밖)
  N1.neu = [-1.2, 1.6, 3.6].map((x, k) => { const c = cell(1.5, 11 + k, "#a8e0ff", 0.5); c.metadata = { info: INFO.neu };
    for (const o of [new V(-0.25, 0.1, 0), new V(0.15, 0.22, 0.1), new V(0.22, -0.15, -0.05)]) { const l = nucleus(c, 0.42, "#5a4ab0", o); }
    return { m: c, x, start: new V(-13 + k * 2.5, CAPY, 0.1 * k) }; });
  // 세균
  N1.bac = [];
  for (let i = 0; i < 3; i++) N1.bac.push({ surf: true, p: new V([-7, -3.2, 7.5][i], 4.55, [0.8, -1.2, 0.4][i]), rot: rr(0, 3) });
  const targets = [[1.2, 0.6, 0.4], [-0.6, -0.4, -0.8], [2.6, -1.0, 0.9], [0.4, 1.6, -0.3], [3.3, 0.9, -1.1], [-1.4, 1.0, 0.9], [4.1, -0.6, 0.3], [1.9, 1.9, 1.3], [-0.1, -1.4, 0.6]];
  targets.forEach((q, i) => N1.bac.push({ surf: false, p0: new V(rr(-0.4, 0.4), 6.2 + i * 0.2, rr(-1, 1)), p1: new V(...q), ti: 3.4 + i * 0.28, rot: rr(0, 3), eat: i % 3 === 0 ? -1 : (i % 3) - 1 + (i < 3 ? 0 : i < 6 ? 1 : 2) % 3, te: 14.6 + i * 0.4 }));
  // 먹을 세포 정하기: 대식세포(-1) 3개, 호중구 0·1·2 가 2개씩
  N1.bac.filter((b) => !b.surf).forEach((b, k) => { b.eat = [-1, 0, 1, -1, 2, 0, -1, 1, 2][k]; });
  N1.bD = dynMerged(bacMesh("#ff9a4a"), N1.bac.length, INFO.bac);
  N1.lys = new Dyn(sphereM(8), 9, "#ffd24a", null, M("#ffe27a", { e: 0.7 }));
  tag("피부 (표피)", new V(-10.5, 4.9, -1), "big"); tag("세균은 들어오지 못한다", win(0, 3.2, () => new V(-6.6, 5.6, 0.8)), "dim"); tag("진피", new V(-11, 0.8, -2), "dim");
  tag("모세 혈관", new V(-10.8, CAPY + 1.7, -1), ""); tag("비만세포", new V(-7.4, 0.9, -0.8), ""); tag("대식세포", () => N1.mac.position.add(new V(2.4, -1.3, 0)), "");
  tag("상처", win(3.3, 10, () => new V(0, 4.9, -2.5)), "hot"); tag("세균", win(3.6, 14, () => N1.bac[6].pp ? N1.bac[6].pp.add(new V(0.9, 0.6, 0)) : null), "na");
  tag("히스타민", win(6.6, 10.5, () => N1.hsPos), "k"); tag("호중구", win(9.8, 20, () => N1.neu[1].m.position.add(new V(1.2, 0.9, 0))), "");
  tag("혈관 확장", win(7.6, 20, () => new V(8.5, CAPY + CAPR(TL.t) + 0.5, -1)), "hot"); tag("식세포 작용", win(14.6, 20, () => N1.neu[0].m.position.add(new V(-1.4, 1.3, 0))), "hot");
}
function neuPos(k, t) {
  const n = N1.neu[k], wall = new V(n.x, CAPY + 0.2, 0), out = new V(n.x, CAPY + CAPR(t) + 0.8, 0);
  const eaten = N1.bac.filter((b) => !b.surf && b.eat === k), goal = eaten.reduce((s, b) => s.add(b.p1), V.Zero()).scale(1 / eaten.length).add(new V(0, -0.2, 0));
  if (t < 9.2) { const u = clamp(t / 9.2); return V.Lerp(n.start, wall.add(new V(-1.5, 0, 0)), u).add(new V(0, 0.2 * Math.sin(t * 3 + k), 0)); }
  if (t < 10.4) return V.Lerp(wall.add(new V(-1.5, 0, 0)), wall, smooth(9.2, 10.4, t));
  if (t < 12) return V.Lerp(wall, out, smooth(10.4, 12, t));
  return V.Lerp(out, goal, smooth(12, 14.5, t));
}
function updInnate(t) {
  // 상처: 가운데 세포가 비켜난다
  const open = smooth(3, 4.2, t) * (1 - smooth(21, 23.5, t));
  N1.ep.forEach((c, i) => { const d = c.x; let x = c.x; if (Math.abs(d) < 2.2) x = c.x + Math.sign(d || 1) * open * (1.1 - Math.abs(d) * 0.3);
    const s = Math.abs(c.x) < 0.6 && c.r >= 1 ? 1 - open * 0.9 : 1;
    if (s < 0.05) N1.epD.hide(i); else N1.epD.set(i, new V(x, c.y, c.z), null, 1.15 * s, 0.5 * s, 1.15 * s); });
  N1.epD.flush();
  const R = CAPR(t); N1.cap.scaling.x = R; N1.cap.scaling.z = R;
  flash(N1.cap.material, 0.35 * smooth(6.8, 9, t) * (1 - smooth(20, 23, t)), "#ff5050");
  flash(N1.der, 0.5 * smooth(7, 9.5, t) * (1 - smooth(19.5, 23, t)), "#ff5050");
  N1.rb.forEach((r, i) => { const sp = r.sp * (1 + 0.4 * smooth(7, 9, t)); const x = ((r.x0 + 13 + t * sp) % 26) - 13; N1.rbD.set(i, new V(x, CAPY + r.y * R, r.z * R), new V(Math.sin(t + r.ry), 0.3, Math.cos(t + r.ry)), 0.55, 0.55, 0.55); });
  N1.rbD.flush();
  flash(N1.mcM, 0.6 * bump(t, 7, 0.6), "#d2b6ff");
  N1.hsPos = null;
  N1.hs.forEach((h, i) => { const u = smooth(h.ts, h.ts + 2.2, t), p = V.Lerp(new V(-5.2, 0.2, -0.8).add(h.o), h.tgt, u).add(jit(t, h.ph, 0.15)); const a = u > 0 ? 1 - smooth(10, 11.5, t) : 0;
    if (a < 0.02) N1.hsD.hide(i); else N1.hsD.set(i, p, null, 0.14); if (i === 5) N1.hsPos = p.add(new V(0.6, 0.5, 0)); });
  N1.hsD.flush();
  N1.neu.forEach((n, k) => { n.m.position = neuPos(k, t); const sq = t > 10.4 && t < 12 ? 1 - 0.35 * Math.sin(Math.PI * (t - 10.4) / 1.6) : 1; n.m.scaling.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq)); n.m.setEnabled(true); });
  N1.mac.position = V.Lerp(new V(5.2, 0.4, 1.0), new V(3.0, 0.4, 0.2), smooth(12, 14.5, t));
  let li = 0;
  N1.bac.forEach((b, i) => {
    let p, s = 1;
    if (b.surf) p = b.p.add(new V(0, 0, 0.1 * Math.sin(t + i)));
    else {
      const pre = V.Lerp(b.p0, b.p1, smooth(b.ti, b.ti + 2.4, t)).add(jit(t, i, 0.12));
      if (t < b.ti) { s = 0; p = b.p0; } else p = pre;
      const host = b.eat < 0 ? N1.mac : N1.neu[b.eat].m;
      if (t > b.te) { const u = smooth(b.te, b.te + 1.1, t); p = V.Lerp(pre, host.position.add(new V(((i % 3) - 1) * 0.35, 0.1, ((i % 2) - 0.5) * 0.3)), u); s = 1 - 0.35 * u; }
      const dg = smooth(17.2 + (i % 4) * 0.3, 19.2 + (i % 4) * 0.3, t); s *= 1 - dg;
      if (t > b.te + 1 && li < 9) { const lp = p.add(new V(0.3, 0.3, -0.2)), la = bump(t, b.te + 2.2, 0.9); if (la > 0.05) N1.lys.set(li, lp, null, 0.28 * la); else N1.lys.hide(li); li++; }
      b.pp = p;
    }
    if (s < 0.03) N1.bD.hide(i); else N1.bD.set(i, p, new V(Math.sin(b.rot + t * 0.3), 1, Math.cos(b.rot)), 0.55 * s);
  });
  for (; li < 9; li++) N1.lys.hide(li);
  N1.lys.flush(); N1.bD.flush();
}

// ═════════════════════════ ② 특이적 방어 ═════════════════════════
const N2 = {};
const ST2 = [
  { n: "항원 제시", t0: 0, t1: 4, d: "<b>대식세포</b>가 세균을 삼켜 분해한 뒤, 항원 조각을 세포 표면에 내보인다(<b>항원 제시</b>)." },
  { n: "보조 T 림프구 활성화", t0: 4, t1: 8, d: "<b>보조 T 림프구</b>가 제시된 항원을 인식하고 활성화되어 <b>신호 물질</b>을 분비한다." },
  { n: "B 림프구의 증식·분화", t0: 8, t1: 13, d: "항원을 인식한 <b>B 림프구</b>가 보조 T 림프구의 도움을 받아 증식하고, <b>형질 세포</b>와 <b>기억 세포</b>로 분화한다." },
  { n: "항체 생성과 항원-항체 반응", t0: 13, t1: 19, d: "형질 세포가 <b>항체</b>를 분비한다. 항체는 세균 표면의 항원에만 결합하여 세균을 서로 뭉치게 한다(<b>체액성 면역</b>)." },
  { n: "식세포가 제거", t0: 19, t1: 23, d: "항원-항체 반응으로 뭉친 세균을 <b>대식세포</b>가 쉽게 삼켜 제거한다." },
  { n: "세포독성 T 림프구", t0: 23, t1: 29, d: "활성화된 <b>세포독성 T 림프구</b>가 바이러스에 <b>감염된 세포</b>를 찾아 직접 파괴한다(<b>세포성 면역</b>)." },
  { n: "기억 세포가 남는다", t0: 29, t1: 33, d: "형질 세포와 작용을 마친 세포는 사라지고, <b>기억 세포</b>가 오래 남아 같은 항원이 다시 들어오는 것에 대비한다." }];
const P2 = { apc: new V(-10, 1.5, 0), th0: new V(-14, 9.5, 0), th1: new V(-10, 5.0, 0), b: new V(-3.2, 1.0, 0), clump: new V(9.5, 2.6, 0), mac2: new V(14, -4, 0), inf: new V(6.5, -6.2, 0), tc0: new V(-7.5, -6.5, 0) };
function buildAdaptive() {
  seed = 41;
  const apc = cell(3.4, 2.2, "#7cc4ff", 0.42, 0.13); apc.position = P2.apc; apc.metadata = { info: INFO.mac }; nucleus(apc, 1.1, "#3a5c9a", new V(-0.5, -0.3, 0)); N2.apc = apc;
  N2.pres = []; for (let k = 0; k < 4; k++) { const a = Math.PI / 2 + (k - 1.5) * 0.35, n = new V(Math.cos(a), Math.sin(a), 0);
    const s = B.MeshBuilder.CreateCylinder("pa", { height: 0.32, diameterTop: 0, diameterBottom: 0.28, tessellation: 6 }, scene); s.position = P2.apc.add(n.scale(1.75)); s.rotationQuaternion = upTo(n, new B.Quaternion()); s.material = M("#ff9a4a", { e: 0.5 }); s.metadata = { info: INFO.ag }; N2.pres.push(s); }
  const th = cell(1.9, 5.5, "#ffd27a", 0.55); th.metadata = { info: INFO.th }; nucleus(th, 1.2, "#b07a20"); N2.th = th;
  const b = cell(1.9, 6.1, "#9fe0ff", 0.55); b.position = P2.b; b.metadata = { info: INFO.b }; nucleus(b, 1.2, "#3a7ab0"); N2.b = b;
  N2.bRec = [];
  for (let k = 0; k < 8; k++) { const a = (k / 8) * 2 * Math.PI, n = new V(Math.cos(a), Math.sin(a), 0.2 * Math.sin(3 * a)).normalize(); N2.bRec.push(n); }
  N2.recD = dynMerged(yMesh("#ff9a4a"), 8, INFO.ab);
  // 분화한 세포: 형질 세포 3, 기억 세포 2
  N2.pl = [new V(1.2, 4.2, 0), new V(2.8, 0.4, 0.5), new V(0.8, -3.0, -0.4)].map((p, k) => { const c = cell(2.4, 20 + k, "#c3a4ff", 0.5); c.metadata = { info: INFO.plasma }; nucleus(c, 0.9, "#6a4ab0", new V(-0.55, 0.2, 0));
    for (let j = 0; j < 4; j++) { const er = B.MeshBuilder.CreateTorus("er", { diameter: 0.9 + j * 0.25, thickness: 0.05, tessellation: 24, arc: 0.55 }, scene); er.parent = c; er.position.set(0.35, 0, 0); er.rotation.set(Math.PI / 2, 0, -0.9); er.material = M("#8a5cff", { e: 0.4 }); er.isPickable = false; }
    return { m: c, p }; });
  N2.mem = [new V(-6.5, -3.2, 0.4), new V(-3.4, -4.6, -0.3)].map((p, k) => { const c = cell(1.6, 30 + k, "#5fa8ff", 0.6); c.metadata = { info: INFO.mem }; nucleus(c, 1.05, "#2a4a90"); return { m: c, p }; });
  // 세균 무리 + 항체
  N2.bac = []; for (let i = 0; i < 9; i++) N2.bac.push({ h: new V(rr(6, 13.5), rr(-1, 6.5), rr(-1.5, 1.5)), c: P2.clump.add(new V(((i % 3) - 1) * 1.05, (Math.floor(i / 3) - 1) * 1.0, rr(-0.4, 0.4))), ph: rr(0, 6), rot: rr(0, 3) });
  N2.bac.push({ h: new V(-4.5, 6.5, 0), eatenByApc: true, ph: 0, rot: 1 }, { h: new V(-1.0, 4.2, 0.6), bound: true, ph: 1, rot: 2 });
  N2.bD = dynMerged(bacMesh("#ff9a4a"), N2.bac.length, INFO.bac);
  N2.ab = []; for (let i = 0; i < 54; i++) { const pl = N2.pl[i % 3], bi = i % 9; N2.ab.push({ pl, bi, ts: 13.2 + (i % 18) * 0.12 + Math.floor(i / 18) * 0.5, off: randDir().scale(0.62), ph: rr(0, 6), dir: randDir() }); }
  N2.abD = dynMerged(yMesh("#ff9a4a"), 54, INFO.ab);
  const m2 = cell(3.4, 9.9, "#7cc4ff", 0.42, 0.13); m2.metadata = { info: INFO.mac }; nucleus(m2, 1.1, "#3a5c9a", new V(0.5, -0.3, 0)); N2.mac2 = m2;
  // 신호 물질
  N2.cy = []; for (let i = 0; i < 24; i++) N2.cy.push({ to: i % 3 === 2 ? "tc" : "b", ph: rr(0, 6), o: randDir().scale(0.6), ts: 6.2 + (i % 8) * 0.12 });
  N2.cyD = new Dyn(sphereM(6), 24, "#ffd27a", INFO.cyto, M("#ffe9a8", { e: 0.7 }));
  // 감염 세포 + 바이러스, 세포독성 T
  const inf = cell(3.6, 13.3, "#ffb3c6", 0.4, 0.1); inf.position = P2.inf; inf.metadata = { info: INFO.inf }; nucleus(inf, 1.3, "#b05a80", new V(-0.4, 0, 0)); N2.inf = inf;
  const vir = merge([B.MeshBuilder.CreateIcoSphere("vi", { radius: 0.22, subdivisions: 1 }, scene)].map((m) => { m.material = M("#ff5a7a", { e: 0.5 }); return m; }));
  const vp = []; for (let i = 0; i < 10; i++) vp.push(P2.inf.add(randDir().scale(rr(0.5, 1.3))));
  { const buf = new Float32Array(16 * vp.length), Mx = new B.Matrix(); vp.forEach((p, i) => { B.Matrix.ComposeToRef(new V(1, 1, 1), B.Quaternion.Identity(), p, Mx); Mx.copyToArray(buf, i * 16); }); vir.thinInstanceSetBuffer("matrix", buf, 16, true); vir.metadata = { info: INFO.virus }; N2.vir = vir; }
  N2.infAg = []; for (let k = 0; k < 6; k++) { const a = -0.3 + k * 0.5, n = new V(-Math.cos(a), Math.sin(a) * 0.6, -0.5).normalize();
    const s = B.MeshBuilder.CreateBox("va", { size: 0.26 }, scene); s.position = P2.inf.add(n.scale(1.85)); s.rotationQuaternion = upTo(n, new B.Quaternion()); s.material = M("#ff5a7a", { e: 0.5 }); s.metadata = { info: INFO.ag }; s.parent = null; N2.infAg.push(s); }
  N2.frag = []; for (let i = 0; i < 14; i++) N2.frag.push({ d: randDir().scale(rr(1.6, 3.2)), s: rr(0.4, 0.8) });
  N2.frD = new Dyn(sphereM(8), 14, "#ffb3c6", INFO.inf, M("#ffb3c6", { a: 0.6, e: 0.3 }));
  const tc = cell(1.9, 8.8, "#66e09a", 0.55); tc.metadata = { info: INFO.tc }; nucleus(tc, 1.2, "#1e8a5a"); N2.tc = tc;
  N2.perf = []; for (let i = 0; i < 16; i++) N2.perf.push({ d: randDir(), ph: rr(0, 6) });
  N2.pfD = new Dyn(sphereM(6), 16, "#66e09a", INFO.tc, M("#bfffd8", { e: 0.7 }));
  tag("대식세포 (항원 제시)", new V(-13.6, -0.8, 0), ""); tag("제시된 항원", win(2.6, 8, () => P2.apc.add(new V(1.9, 2.0, -0.5))), "na");
  tag("보조 T 림프구", () => N2.th.position.add(new V(2.6, 0.7, 0)), ""); tag("신호 물질", win(6.2, 10.5, () => N2.cyPos), "na");
  tag("B 림프구", win(0, 11.4, () => N2.b.position.add(new V(0, -1.6, -0.5))), ""); tag("형질 세포", win(10.4, 30.5, () => N2.pl[0].m.position.add(new V(0, 1.9, 0))), "");
  tag("기억 세포", win(10.4, 33.1, () => N2.mem[1].m.position.add(new V(0, -1.6, 0))), "hot"); tag("항체", win(13.4, 19.5, () => N2.abPos), "na");
  tag("세균", new V(12.6, 7.6, 0), "dim"); tag("항원-항체 반응 (응집)", win(16.4, 21, () => P2.clump.add(new V(0, 2.6, 0))), "hot");
  tag("대식세포", win(18.8, 23.5, () => N2.mac2.position.add(new V(2.0, -1.6, 0))), "");
  tag("세포독성 T 림프구", () => N2.tc.position.add(new V(-0.6, -1.6, -0.4)), ""); tag("감염된 세포", () => (TL.t < 27.6 ? P2.inf.add(new V(2.6, -1.4, 0)) : null), "");
}
function updAdaptive(t) {
  // 대식세포가 세균 하나를 삼키고 항원 제시
  const pres = smooth(2.4, 3.6, t);
  N2.pres.forEach((s) => { s.setEnabled(pres > 0.02); s.scaling.setAll(Math.max(0.01, pres)); });
  N2.th.position = V.Lerp(P2.th0, P2.th1, smooth(3.6, 5.6, t)).add(jit(t, 1, 0.1));
  flash(N2.th.material, 0.7 * smooth(5.4, 6.2, t) * (1 - smooth(11, 13, t)), "#fff2a8");
  // 신호 물질
  N2.cyPos = null;
  N2.cy.forEach((c, i) => { const to = c.to === "b" ? N2.b.position : N2.tc.position, u = smooth(c.ts, c.ts + 2.6, t), p = V.Lerp(N2.th.position.add(c.o), to.add(c.o.scale(0.8)), u).add(jit(t, c.ph, 0.2 * Math.sin(Math.PI * u)));
    const a = t > c.ts ? 1 - smooth(9.6, 10.4, t) : 0; if (a < 0.02) N2.cyD.hide(i); else N2.cyD.set(i, p, null, 0.2); if (i === 3) N2.cyPos = p.add(new V(0.5, 0.5, 0)); });
  N2.cyD.flush();
  // B 림프구: 수용체(막의 항체)가 항원에 결합 → 활성화 → 분열·분화
  N2.b.position = P2.b.add(jit(t, 2, 0.08)); flash(N2.b.material, 0.6 * smooth(7.6, 8.6, t) * (1 - smooth(11.5, 12.5, t)), "#e0fbff");
  N2.recD.m.setEnabled(t < 11.4);
  N2.bRec.forEach((n, k) => N2.recD.set(k, N2.b.position.add(n.scale(1.08)), n, 0.38)); N2.recD.flush();
  const split = smooth(9.6, 11.6, t);
  N2.b.scaling.setAll(1 - 0.85 * smooth(10.8, 11.6, t)); N2.b.setEnabled(t < 11.6);
  N2.pl.forEach((o, k) => { const u = smooth(9.6 + k * 0.25, 11.4 + k * 0.25, t), fade = 1 - smooth(29, 31, t); o.m.position = V.Lerp(P2.b, o.p, u).add(jit(t, k, 0.07)); o.m.scaling.setAll(Math.max(0.01, (0.4 + 0.6 * u) * fade)); o.m.setEnabled(u > 0.01 && fade > 0.01); });
  N2.mem.forEach((o, k) => { const u = smooth(9.8 + k * 0.3, 11.8 + k * 0.3, t); o.m.position = V.Lerp(P2.b, o.p, u).add(jit(t, 5 + k, 0.07)); o.m.scaling.setAll(Math.max(0.01, 0.4 + 0.6 * u)); o.m.setEnabled(u > 0.01); flash(o.m.material, 0.6 * smooth(29, 30.5, t), "#cfe6ff"); });
  // 세균
  const gather = smooth(15.8, 18.4, t), eatU = smooth(20.2, 22.6, t);
  N2.mac2.position = V.Lerp(P2.mac2, P2.clump.add(new V(1.4, -1.2, 0.3)), smooth(18.6, 20.6, t)).add(jit(t, 7, 0.08));
  N2.bac.forEach((b, i) => {
    let p, s = 0.55;
    if (b.eatenByApc) { p = V.Lerp(b.h, P2.apc.add(new V(0.3, 0.3, 0)), smooth(0.4, 2.2, t)); s = 0.55 * (1 - smooth(2.2, 3.2, t)); }
    else if (b.bound) { p = V.Lerp(b.h, P2.b.add(N2.bRec[2].scale(1.95)), smooth(6.4, 8.0, t)); s = 0.5 * (1 - smooth(9.6, 10.6, t)); }
    else { const free = b.h.add(jit(t, b.ph, 0.35)); p = V.Lerp(free, b.c, gather); if (eatU > 0) { p = V.Lerp(p, N2.mac2.position, eatU * 0.85); s = 0.55 * (1 - smooth(21.8, 23, t)); } }
    b.pp = p; if (s < 0.02) N2.bD.hide(i); else N2.bD.set(i, p, new V(Math.sin(b.rot + t * 0.2 * (1 - gather)), 1, Math.cos(b.rot)), s);
  });
  N2.bD.flush();
  N2.abPos = null;
  N2.ab.forEach((a, i) => {
    const bac = N2.bac[a.bi]; let p, d = a.dir;
    if (t < a.ts) { N2.abD.hide(i); return; }
    const src = a.pl.m.position, hit = bac.pp.add(a.off), u = smooth(a.ts, a.ts + 2.4, t);
    p = V.Lerp(src, hit.add(a.off.scale(0.9)), u).add(jit(t, a.ph, 0.4 * Math.sin(Math.PI * u)));
    d = V.Lerp(a.dir, a.off.scale(-1).normalize(), u);
    const sc = 0.42 * (1 - smooth(21.6, 23, t)); if (sc < 0.02) N2.abD.hide(i); else N2.abD.set(i, p, d, sc);
    if (i === 7) N2.abPos = p.add(new V(0.5, 0.5, 0));
  });
  N2.abD.flush();
  // 세포성 면역
  const tcGo = smooth(23.2, 25.4, t);
  N2.tc.position = V.Lerp(P2.tc0, P2.inf.add(new V(-2.6, 0.4, -0.6)), tcGo).add(jit(t, 3, 0.08));
  flash(N2.tc.material, 0.6 * smooth(9.6, 10.6, t) * (1 - smooth(27.5, 29, t)), "#d8ffe9");
  N2.pfD.m.setEnabled(t > 25.2 && t < 27.4);
  N2.perf.forEach((pf, i) => { const u = ((t - 25.2) * 0.9 + i / 16) % 1; N2.pfD.set(i, V.Lerp(N2.tc.position.add(new V(0.9, 0, 0)), P2.inf.add(pf.d.scale(1.0)), u), null, 0.16); }); N2.pfD.flush();
  const burst = smooth(26.6, 28.4, t);
  N2.inf.scaling.setAll(Math.max(0.01, 1 - burst)); N2.inf.setEnabled(burst < 0.99); N2.vir.setEnabled(burst < 0.9); N2.vir.scaling.setAll(1);
  N2.infAg.forEach((s) => { s.setEnabled(burst < 0.6); });
  N2.frD.m.setEnabled(burst > 0.01 && t < 30);
  N2.frag.forEach((f, i) => N2.frD.set(i, P2.inf.add(f.d.scale(0.4 + burst * 0.8)), null, f.s * (burst < 0.02 ? 0 : 1 - smooth(28.6, 30, t)))); N2.frD.flush();
}

// ═════════════════════════ ③ 1차·2차 면역 반응 ═════════════════════════
const N3 = {};
const DAY = (t) => t * 1.5;   // 1초 = 1.5일, 40초 = 60일
const peak = (u, L, T, A) => { if (u <= L) return 0; const x = (u - L) / T; return A * x * x * Math.exp(2 * (1 - x)); };
const AbX = (d) => peak(d, 4, 10, 1) + peak(d - 30, 1.2, 5, 6);
const AbY = (d) => peak(d - 30, 4, 10, 1);
const AgX = (d) => (d < 0 ? 0 : Math.exp(-d / 6.5) * (d < 30 ? 1 : 0)) + (d >= 30 ? Math.exp(-(d - 30) / 2.2) : 0);
const AgY = (d) => (d >= 30 ? Math.exp(-(d - 30) / 6.5) : 0);
const MemX = (d) => 4 * smooth(7, 15, d) + 5 * smooth(32, 38, d);
const MemY = (d) => 4 * smooth(37, 45, d);
const PlX = (d) => peak(d, 3, 8, 3) + peak(d - 30, 0.8, 3.6, 8);
const PlY = (d) => peak(d - 30, 3, 8, 3);
const ST3 = [
  { n: "항원 X 첫 침입", t0: 0, t1: 4, d: "항원 X가 처음 들어왔다. 이 항원을 알아보는 B 림프구가 아직 적어서 항체가 바로 만들어지지 않는다(<b>잠복기</b>)." },
  { n: "1차 면역 반응", t0: 4, t1: 13, d: "B 림프구가 형질 세포로 분화해 항체를 만든다. 항체 농도는 <b>천천히, 조금만</b> 올라간다. 이때 <b>기억 세포</b>도 만들어진다." },
  { n: "기억 세포가 남는다", t0: 13, t1: 20, d: "항원이 제거되면 형질 세포와 항체는 줄어들지만 <b>항원 X에 대한 기억 세포</b>는 오래 남는다." },
  { n: "X 재침입 · Y 첫 침입", t0: 20, t1: 26, d: "30일째에 항원 X와 처음 보는 항원 Y가 함께 들어왔다. X의 기억 세포가 <b>빠르게 형질 세포로 분화</b>한다." },
  { n: "2차 면역 반응", t0: 26, t1: 40, d: "X에 대한 항체는 <b>더 빨리, 더 많이</b> 만들어진다(2차 면역 반응). Y는 처음이므로 1차 면역 반응이 일어난다." }];
function buildMemory() {
  seed = 61;
  const zone = (x, w, hex, txt) => { const d = B.MeshBuilder.CreateDisc("zn", { radius: w, tessellation: 64 }, scene); d.rotation.x = Math.PI / 2; d.position.set(x, -4.2, 0); d.material = M(hex, { a: 0.18, e: 0.4 }); d.isPickable = false; tag(txt, new V(x, -4.6, -w - 0.3), "big"); };
  zone(-11, 4.2, "#ff9a4a", "항원 (병원체)"); zone(0, 5.2, "#7cc4ff", "림프구"); zone(11.5, 4.6, "#ffd24a", "항체");
  const pos = (cx, r, n, y0 = -3, y1 = 3) => { const a = []; for (let i = 0; i < n; i++) a.push(new V(cx + rr(-r, r), rr(y0, y1), rr(-r * 0.6, r * 0.6))); return a; };
  N3.agXp = pos(-11, 3.4, 14); N3.agYp = pos(-11, 3.4, 14);
  N3.agX = dynMerged(bacMesh("#ff9a4a"), 14, INFO.bac); N3.agY = dynMerged(bacMesh("#66e09a", "#c3a4ff"), 14, INFO.bac);
  N3.abXp = pos(11.5, 3.8, 60); N3.abYp = pos(11.5, 3.8, 14);
  N3.abX = dynMerged(yMesh("#ff9a4a"), 60, INFO.ab); N3.abY = dynMerged(yMesh("#66e09a"), 14, INFO.ab);
  N3.dirs = []; for (let i = 0; i < 80; i++) N3.dirs.push(randDir());
  const memMesh = (hex) => { const c = lumpy(1, 2, 0.05); c.material = M("#5fa8ff", { e: 0.35 }); const r = B.MeshBuilder.CreateTorus("mr", { diameter: 1.1, thickness: 0.14, tessellation: 24 }, scene); r.material = M(hex, { e: 0.6 }); return keepMat(merge([c, r])); };
  N3.mXp = pos(-1.5, 3.2, 10, -3, 0.4); N3.mYp = pos(2.2, 2.4, 5, -3, 0.4);
  N3.mX = dynMerged(memMesh("#ff9a4a"), 10, INFO.mem); N3.mY = dynMerged(memMesh("#66e09a"), 5, INFO.mem);
  const plMesh = (hex) => { const c = lumpy(1, 5, 0.06); c.material = M("#c3a4ff", { e: 0.3 }); const n = B.MeshBuilder.CreateSphere("pn", { diameter: 0.45, segments: 8 }, scene); n.position.set(-0.25, 0.15, -0.3); n.material = M(hex, { e: 0.6 }); return keepMat(merge([c, n])); };
  N3.pXp = pos(-1, 4.2, 8, 1, 4.2); N3.pYp = pos(1.5, 3, 3, 1, 4.2);
  N3.pX = dynMerged(plMesh("#ff9a4a"), 8, INFO.plasma); N3.pY = dynMerged(plMesh("#66e09a"), 3, INFO.plasma);
  tag("기억 세포", new V(-5.6, -2.6, -2), "hot"); tag("형질 세포", new V(-5.6, 3.4, -2), "");
  tag("항원 X", win(0, 40, () => (AgX(DAY(TL.t)) > 0.12 ? new V(-11, 4.2, -2) : null)), "na"); tag("항원 Y", win(20, 40, () => (AgY(DAY(TL.t)) > 0.12 ? new V(-11, 5.2, -2) : null)), "");
}
function showPop(D, P, n, t, s, dirMode) { for (let i = 0; i < D.n; i++) { const k = clamp(n - i, 0, 1); if (k < 0.03) D.hide(i); else D.set(i, P[i].add(jit(t, i, 0.25)), dirMode ? N3.dirs[i] : null, s * k); } D.flush(); }
function updMemory(t) {
  const d = DAY(t);
  showPop(N3.agX, N3.agXp, 14 * AgX(d), t, 0.85, true); showPop(N3.agY, N3.agYp, 14 * AgY(d), t, 0.85, true);
  showPop(N3.abX, N3.abXp, 10 * AbX(d), t, 0.55, true); showPop(N3.abY, N3.abYp, 10 * AbY(d), t, 0.55, true);
  showPop(N3.mX, N3.mXp, MemX(d), t, 0.9, false); showPop(N3.mY, N3.mYp, MemY(d), t, 0.9, false);
  showPop(N3.pX, N3.pXp, PlX(d), t, 1.2, false); showPop(N3.pY, N3.pYp, PlY(d), t, 1.2, false);
}
function graphMemory(t) {
  const cv = $("graph"); if (!cv) return; const g = cv.getContext("2d"); g.clearRect(0, 0, cv.width, cv.height);
  const a = axes(g, cv.width, cv.height, 64, cv.width - 14, 14, 270, 0, 60, 0, 6.6, [0, 10, 20, 30, 40, 50, 60], [[0, "0"], [1, "1"], [6, "6"]], "항원 침입 후 날짜 (일)");
  for (const x of [0, 30]) { g.strokeStyle = "rgba(255,154,74,.6)"; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(a.X(x), 14); g.lineTo(a.X(x), 270); g.stroke(); g.setLineDash([]); }
  g.fillStyle = "#ff9a4a"; g.font = "bold 18px 'Noto Sans KR'"; g.fillText("X", a.X(0) + 6, 34); g.fillText("X, Y", a.X(30) + 6, 34);
  curve(g, AbX, 0, 60, a.X, a.Y, "#ff9a4a", 4); curve(g, AbY, 0, 60, a.X, a.Y, "#66e09a", 4);
  g.fillStyle = "#7c8ea4"; g.font = "18px 'Noto Sans KR'"; g.fillText("항체 농도", 70, 30);
  g.fillStyle = "#c9d6e6"; g.font = "18px 'Noto Sans KR'"; g.fillText("1차", a.X(13), a.Y(1.12)); g.fillText("2차", a.X(37), a.Y(6.1));
  nowLine(g, a, DAY(t), 14, 270);
}

// ═════════════════════════ ④ 혈액형 (ABO · Rh) ═════════════════════════
const N4 = { type: "A", rh: true };
const WELLS = [{ k: "A", name: "항A 혈청", tip: "#ffd24a", x: -8 }, { k: "B", name: "항B 혈청", tip: "#4fd3ff", x: 0 }, { k: "Rh", name: "항Rh 혈청", tip: "#66e09a", x: 8 }];
const hasAg = (k) => (k === "Rh" ? N4.rh : N4.type.includes(k));
function rbcType() {   // 적혈구 + 표면 응집원(종류별 모양)
  const parts = [rbcMesh()];
  const add = (shape, hex, n, ph) => { for (let i = 0; i < n; i++) { const a = ph + (i / n) * 2 * Math.PI, y = i % 2 ? 0.14 : -0.14, p = new V(Math.cos(a) * 1.0, y, Math.sin(a) * 1.0), nn = new V(Math.cos(a), 0, Math.sin(a));
      const m = shape === "A" ? B.MeshBuilder.CreateCylinder("aa", { height: 0.24, diameterTop: 0, diameterBottom: 0.22, tessellation: 3 }, scene) : shape === "B" ? B.MeshBuilder.CreateBox("ab", { size: 0.17 }, scene) : B.MeshBuilder.CreateSphere("ar", { diameter: 0.18, segments: 6 }, scene);
      m.position = p.add(nn.scale(0.08)); m.rotationQuaternion = upTo(nn, new B.Quaternion()); m.material = M(hex, { e: 0.5 }); parts.push(m); } };
  if (N4.type.includes("A")) add("A", "#ffd24a", 8, 0); if (N4.type.includes("B")) add("B", "#4fd3ff", 8, 0.4); if (N4.rh) add("Rh", "#66e09a", 6, 0.2);
  return keepMat(merge(parts));
}
const NR = 26, NAB = 22;
function buildBlood() {
  seed = 77;
  const sl = B.MeshBuilder.CreateBox("slide", { width: 26, height: 0.3, depth: 8.5 }, scene); sl.position.y = -0.4; sl.material = memOwn("glass", "#cfe6ff", "#9fc8ff", 0.35); sl.metadata = { info: INFO.slide };
  N4.w = WELLS.map((w, wi) => {
    const d = B.MeshBuilder.CreateCylinder("well", { height: 0.5, diameter: 7, tessellation: 64 }, scene); d.position.set(w.x, 0.0, 0); d.material = M("#ffe3c2", { a: 0.28, e: 0.3 }); d.metadata = { info: INFO.well };
    const rim = B.MeshBuilder.CreateTorus("rim", { diameter: 7, thickness: 0.12, tessellation: 64 }, scene); rim.position.set(w.x, 0.25, 0); rim.material = M(w.tip, { e: 0.6 }); rim.isPickable = false;
    const ag = hasAg(w.k);
    // 적혈구: 고르게 퍼진 자리 / 뭉친 자리
    const spread = [], clump = [], cc = [0, 1, 2].map((k) => new V(w.x + 1.45 * Math.cos(k * 2.09 + wi), 0.5, 1.45 * Math.sin(k * 2.09 + wi)));
    for (let i = 0; i < NR; i++) { let p, tries = 0; do { p = new V(w.x + rr(-2.8, 2.8), 0.45, rr(-2.8, 2.8)); tries++; } while (tries < 400 && (V.Distance(p, new V(w.x, 0.45, 0)) > 2.9 || spread.some((q) => V.Distance(p, q) < 0.9 - tries * 0.0015)));
      spread.push(p); const c = cc[i % 3], k = Math.floor(i / 3); clump.push(c.add(new V(Math.cos(k * 2.4) * 0.5 * Math.sqrt(k), 0.28 * (k % 3), Math.sin(k * 2.4) * 0.5 * Math.sqrt(k)))); }
    const R = []; for (let i = 0; i < NR; i++) R.push({ s: spread[i], c: clump[i], top: new V(w.x + rr(-2, 2), 5 + rr(0, 2), rr(-2, 2)), q: randDir(), ph: rr(0, 6) });
    const D = dynMerged(rbcType(), NR, INFO.rbcA);
    const A = []; for (let i = 0; i < NAB; i++) { const a = i % NR, b = (i + 4) % NR; A.push({ a, b, p: new V(w.x + rr(-2.8, 2.8), rr(0.3, 1.1), rr(-2.8, 2.8)), ph: rr(0, 6), d: randDir() }); }
    const AD = dynMerged(yMesh(w.tip), NAB, INFO.ab);
    tag(w.name, new V(w.x, 0.3, -4.3), "big");
    tag(ag ? "응집 ○" : "응집 ✕", win(8.5, 12.1, () => new V(w.x, 2.8, 0)), ag ? "hot" : "dim");
    return { w, ag, R, D, A, AD };
  });
}
function updBlood(t) {
  N4.w.forEach((o) => {
    const mix = smooth(2, 4, t), cl = o.ag ? smooth(4.4, 8.2, t) : 0;
    o.R.forEach((r, i) => {
      const drop = smooth(0, 1.8, t + 0 * i);
      let p = V.Lerp(r.top, r.s, drop).add(jit(t, r.ph, 0.18 * mix * (1 - cl)));
      if (cl > 0) p = V.Lerp(p, r.c, cl);
      const dir = V.Lerp(r.q, new V(0, 1, 0), cl * 0.6 + 0.3);
      o.D.set(i, p, dir, 0.5);
      r.pp = p;
    });
    o.D.flush();
    o.A.forEach((a, i) => {
      let p = a.p.add(jit(t, a.ph, 0.3)), d = a.d;
      if (o.ag && t > 4) { const m = V.Center(o.R[a.a].pp, o.R[(a.a + 1) % NR].pp).add(new V(0, 0.2, 0)); p = V.Lerp(p, m, smooth(4.2, 7.6, t)); d = V.Lerp(a.d, o.R[(a.a + 1) % NR].pp.subtract(o.R[a.a].pp).normalize(), smooth(4.2, 7.6, t)); }
      o.AD.set(i, p, d, 0.36);
    });
    o.AD.flush();
  });
}
function bloodResult() {
  const A = hasAg("A"), Bb = hasAg("B"), ab = N4.type === "AB" ? "없음" : N4.type === "A" ? "β" : N4.type === "B" ? "α" : "α, β";
  return `<tr><th>표준 혈청</th><th>항A</th><th>항B</th><th>항Rh</th></tr><tr><td>응집</td><td>${A ? "○" : "✕"}</td><td>${Bb ? "○" : "✕"}</td><td>${N4.rh ? "○" : "✕"}</td></tr>
    <tr><th>판정</th><td colspan="3"><b>${N4.type}형, Rh${N4.rh ? "⁺" : "⁻"}형</b></td></tr>
    <tr><th>응집원</th><td colspan="3">${[N4.type.includes("A") ? "A" : "", N4.type.includes("B") ? "B" : ""].filter(Boolean).join(", ") || "없음"}${N4.rh ? " + Rh 응집원" : ""}</td></tr>
    <tr><th>혈장의 응집소</th><td colspan="3">${ab}</td></tr>`;
}

// ═════════════════════════ 탭 ═════════════════════════
const legend1 = `<div class="legend"><span><i style="background:#7be3a4"></i>세균</span><span><i style="background:#a8e0ff"></i>호중구</span><span><i style="background:#7cc4ff"></i>대식세포</span><span><i style="background:#c3a4ff"></i>비만세포</span><span><i style="background:#b58cff"></i>히스타민</span><span><i style="background:#e2364a"></i>적혈구</span></div>`;
const legend2 = `<div class="legend"><span><i style="background:#7cc4ff"></i>대식세포</span><span><i style="background:#ffd27a"></i>보조 T</span><span><i style="background:#9fe0ff"></i>B 림프구</span><span><i style="background:#c3a4ff"></i>형질 세포</span><span><i style="background:#5fa8ff"></i>기억 세포</span><span><i style="background:#66e09a"></i>세포독성 T</span><span><i style="background:#ff9a4a"></i>항원</span><span><i style="background:#e9edff"></i>항체(Y)</span></div>`;
const TABS = {
  innate: { name: "① 비특이적 방어", unit: "s", build: buildInnate, update: updInnate, dur: 24, stages: ST1, noGlow: true, cam: [new V(0.5, 0.4, 0), 27, -Math.PI / 2 - 0.28, 1.28],
    panel: () => `<section class="card"><h2>비특이적 방어(선천성 면역)</h2>
      <p>병원체의 종류를 가리지 않고 <b>태어날 때부터</b> 갖춘 방어 작용이다. 피부·점막의 차단, 염증 반응, 식세포 작용이 있다. 피부를 잘라 옆에서 본 모습이다.</p>${legend1}</section>
      ${stagesCard()}${selCard}
      <section class="card"><h3>비특이적 방어 정리</h3><ul>
        <li><b>피부</b>: 각질층이 병원체 침입을 막고, 땀·피지가 약한 산성이다.</li>
        <li><b>점막</b>: 점액이 병원체를 붙잡는다. 눈물·침·콧물의 <b>라이소자임</b>은 세균의 세포벽을 분해한다.</li>
        <li><b>염증 반응</b>: 히스타민 → 모세 혈관 확장·투과성 증가 → 붉어짐, 부어오름, 열, 통증. 백혈구가 모여든다.</li>
        <li><b>식세포 작용</b>: 호중구, 대식세포가 병원체를 삼켜 분해한다.</li></ul></section>` },
  adaptive: { name: "② 특이적 방어", unit: "s", build: buildAdaptive, update: updAdaptive, dur: 33, stages: ST2, noGlow: true, cam: [new V(0.5, 0.6, 0), 29, -Math.PI / 2 - 0.12, 1.4],
    panel: () => `<section class="card"><h2>특이적 방어(후천성 면역)</h2>
      <p>특정 항원을 알아보고 그 항원에만 작용하는 방어이다. 림프구(T 림프구, B 림프구)가 맡는다. 항체가 작용하는 <b>체액성 면역</b>과 세포독성 T 림프구가 작용하는 <b>세포성 면역</b>이 있다.</p>${legend2}</section>
      ${stagesCard()}${selCard}
      <section class="card"><h3>림프구</h3><table class="cmp"><tr><th></th><th>만들어지는 곳</th><th>성숙하는 곳</th><th>하는 일</th></tr>
        <tr><td>B 림프구</td><td>골수</td><td><b>골수</b></td><td>형질 세포 → 항체 생산</td></tr>
        <tr><td>T 림프구</td><td>골수</td><td><b>가슴샘</b></td><td>보조 T: 활성화를 도움<br>세포독성 T: 감염 세포 파괴</td></tr></table></section>
      <section class="card"><h3>항원-항체 반응</h3><ul>
        <li>항체는 Y자 모양의 단백질이고, 두 팔 끝의 항원 결합 부위가 특정 항원에만 결합한다(<b>특이성</b>).</li>
        <li>항체 하나가 항원 두 개에 결합할 수 있어 병원체가 서로 뭉친다(응집) → 식세포가 쉽게 제거한다.</li></ul></section>` },
  memory: { name: "③ 1차·2차 면역 반응", unit: "s", build: buildMemory, update: updMemory, dur: 40, stages: ST3, noGlow: true, graph: graphMemory, cam: [new V(0, 0.2, 0), 31, -Math.PI / 2 - 0.2, 1.22],
    cap: (t, i) => `<span class="st">${i + 1}. ${ST3[i].n} · ${Math.floor(DAY(t))}일째</span>${ST3[i].d}`,
    meter: (t) => ["항체 X 농도", AbX(DAY(t)).toFixed(2)],
    panel: () => `<section class="card"><h2>1차 면역 반응과 2차 면역 반응</h2>
      <p>같은 항원이 두 번째 들어오면 <b>기억 세포</b> 덕분에 항체가 더 빨리, 더 많이 만들어진다. 3D 화면의 개수는 그때의 양을 나타낸다.</p>
      <div class="legend"><span><i style="background:#ff9a4a"></i>항원 X / X 항체</span><span><i style="background:#66e09a"></i>항원 Y / Y 항체</span><span><i style="background:#5fa8ff"></i>기억 세포</span><span><i style="background:#c3a4ff"></i>형질 세포</span></div></section>
      <section class="card"><h3>혈액 속 항체 농도</h3><canvas id="graph" class="gr" width="760" height="330"></canvas>
        <p style="font-size:12.5px">0일째에 항원 X, 30일째에 항원 X와 Y를 넣었다(점선). 2차 반응의 높이는 모형의 값이다.</p></section>
      ${stagesCard()}
      <section class="card"><h3>백신(예방 접종)</h3><ul>
        <li>병원성을 없애거나 약하게 한 항원을 미리 넣어 <b>1차 면역 반응</b>을 일으키고 <b>기억 세포</b>를 만들어 둔다.</li>
        <li>진짜 병원체가 들어오면 2차 면역 반응이 빠르게 일어나 병에 걸리지 않거나 가볍게 앓는다.</li>
        <li>다른 항원(Y)에 대해서는 기억 세포가 없으므로 1차 반응이 일어난다 — 면역은 <b>특이적</b>이다.</li></ul></section>` },
  blood: { name: "④ 혈액형 판정", unit: "s", build: buildBlood, update: updBlood, dur: 12, noGlow: true, cam: [new V(0, 0.4, 0), 25, -Math.PI / 2, 0.82],
    stages: [{ n: "혈액 떨어뜨리기", t0: 0, t1: 2, d: "받침 유리의 세 표준 혈청에 혈액을 한 방울씩 떨어뜨린다." }, { n: "섞기", t0: 2, t1: 4.2, d: "혈액과 혈청을 고루 섞는다." },
      { n: "응집 반응", t0: 4.2, t1: 8.5, d: "적혈구의 <b>응집원</b>과 혈청의 <b>응집소</b>(항체)가 맞으면 항체가 적혈구들을 이어 붙여 <b>뭉친다</b>." }, { n: "판정", t0: 8.5, t1: 12, d: "어느 혈청에서 응집했는지로 혈액형을 판정한다." }],
    ui: () => { const el = $("bres"); if (el && !el.dataset.done) { el.innerHTML = bloodResult(); el.dataset.done = 1; } },
    bind: () => { $("panel").querySelectorAll("[data-ty]").forEach((b) => (b.onclick = () => { N4.type = b.dataset.ty; openTab("blood"); })); $("panel").querySelectorAll("[data-rh]").forEach((b) => (b.onclick = () => { N4.rh = b.dataset.rh === "1"; openTab("blood"); })); },
    panel: () => `<section class="card"><h2>ABO식 · Rh식 혈액형</h2>
      <p>적혈구 표면의 <b>응집원</b>(항원)과 혈장 속 <b>응집소</b>(항체)의 반응으로 혈액형을 판정한다. 혈액형을 고르면 그 혈액으로 다시 실험한다.</p>
      <div class="opts"><span class="lab">ABO식</span>${["A", "B", "AB", "O"].map((k) => `<button type="button" data-ty="${k}" class="${N4.type === k ? "on" : ""}">${k}형</button>`).join("")}</div>
      <div class="opts"><span class="lab">Rh식</span><button type="button" data-rh="1" class="${N4.rh ? "on" : ""}">Rh⁺</button><button type="button" data-rh="0" class="${!N4.rh ? "on" : ""}">Rh⁻</button></div>
      <div class="legend"><span><i style="background:#ffd24a"></i>응집원 A · 항A</span><span><i style="background:#4fd3ff"></i>응집원 B · 항B</span><span><i style="background:#66e09a"></i>Rh 응집원 · 항Rh</span></div></section>
      <section class="card"><h3>실험 결과</h3><table class="cmp pt" id="bres"></table></section>
      ${stagesCard()}${selCard}
      <section class="card"><h3>ABO식 혈액형</h3><table class="cmp pt"><tr><th>혈액형</th><th>A형</th><th>B형</th><th>AB형</th><th>O형</th></tr>
        <tr><td>응집원(적혈구)</td><td>A</td><td>B</td><td>A, B</td><td>없음</td></tr><tr><td>응집소(혈장)</td><td>β</td><td>α</td><td>없음</td><td>α, β</td></tr></table>
        <ul><li>응집원 A는 응집소 α와, 응집원 B는 응집소 β와 만나면 응집한다.</li>
        <li>항A 혈청 = 응집소 α가 든 혈청, 항B 혈청 = 응집소 β가 든 혈청.</li>
        <li>Rh⁻형인 사람은 Rh 응집원에 노출된 뒤에야 Rh 응집소가 만들어진다.</li></ul></section>` },
};
