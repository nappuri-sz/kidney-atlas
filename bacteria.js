/* Original, schematic geometry. Biological scope and sources: README.md. */
window.createBacteria = function () {
  const { THREE: T } = Cell3D;
  const root = new T.Group();
  const cutPlane = new T.Plane(new T.Vector3(0, 0, -1), 2);
  const parts = {};
  const palette = { wall: 0x86b4a2, membrane: 0xe3af8b, cytoplasm: 0xc8d7ba, dna: 0x8d70b0, plasmid: 0x3e83cc, ribosomes: 0xd89a70, flagellum: 0x719785 };
  function group(name) { const g = new T.Group(); parts[name] = g; root.add(g); return g; }
  function material(color, extra = {}) { return new T.MeshStandardMaterial({ color, roughness: 0.43, metalness: 0, ...extra }); }
  function mesh(geometry, mat, parent) { const m = new T.Mesh(geometry, mat); parent.add(m); return m; }
  function tube(points, radius, mat, parent, closed = false, segments = 150) {
    return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points, closed), segments, radius, 8, closed), mat, parent);
  }
  // Stable placement keeps the same specimen between visits and makes visual checks reproducible.
  let seed = 42;
  function random() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }
  const shells = [];
  const rims = new T.Group(); root.add(rims); rims.visible = false;
  for (const [name, radius] of [['wall', 1.2], ['membrane', 1.09], ['cytoplasm', 1.01]]) {
    const geo = new T.CapsuleGeometry(radius, 2.6, 16, 64);
    geo.rotateZ(Math.PI / 2);
    const shell = mesh(geo, material(palette[name], { side: T.DoubleSide, clippingPlanes: [cutPlane] }), group(name));
    shells.push(shell);
    const rimPoints = [];
    const crossRadius = Math.sqrt(radius * radius - 0.28 * 0.28);
    for (let i = 0; i < 120; i++) {
      const angle = i / 120 * Math.PI * 2;
      rimPoints.push(new T.Vector3(Math.cos(angle) * crossRadius + (Math.cos(angle) >= 0 ? 1.3 : -1.3), Math.sin(angle) * crossRadius, 0.28));
    }
    tube(rimPoints, name === 'wall' ? 0.044 : 0.028, material(palette[name]), rims, true);
  }

  const bumpGeo = new T.SphereGeometry(1, 7, 5);
  const bumps = new T.InstancedMesh(bumpGeo, material(0x779f8c, { clippingPlanes: [cutPlane] }), 700);
  parts.wall.add(bumps);
  const dummy = new T.Object3D();
  const up = new T.Vector3(0, 1, 0);
  for (let i = 0; i < 700; i++) {
    const x = (random() * 2 - 1) * 2.47;
    const angle = random() * Math.PI * 2;
    const end = Math.max(0, Math.abs(x) - 1.3);
    const r = Math.sqrt(1.2 ** 2 - end ** 2);
    dummy.position.set(x, r * Math.cos(angle), r * Math.sin(angle));
    dummy.scale.setScalar(0.012 + random() * 0.018);
    dummy.updateMatrix(); bumps.setMatrixAt(i, dummy.matrix);
  }

  const fimbriae = group('fimbriae');
  const fimbriaMaterial = material(0x7eaa96, { clippingPlanes: [cutPlane] });
  for (let i = 0; i < 36; i++) {
    const x = (random() * 2 - 1) * 1.85;
    const angle = random() * Math.PI * 2;
    const r = Math.sqrt(1.2 ** 2 - Math.max(0, Math.abs(x) - 1.3) ** 2);
    const start = new T.Vector3(x, r * Math.cos(angle), r * Math.sin(angle));
    const end = start.clone().add(new T.Vector3((random() - 0.5) * 0.2, Math.cos(angle) * 0.32, Math.sin(angle) * 0.32));
    tube([start, start.clone().lerp(end, 0.5).add(new T.Vector3(0.025, 0, 0)), end], 0.014, fimbriaMaterial, fimbriae, false, 10);
  }

  const flagellum = group('flagellum');
  const flagPoints = [];
  for (let i = 0; i <= 160; i++) {
    const t = i / 160;
    const amplitude = Math.min(1, t * 5) * 0.22;
    flagPoints.push(new T.Vector3(-2.5 - t * 2.4, -0.05 + amplitude * Math.sin(t * Math.PI * 7), amplitude * Math.cos(t * Math.PI * 7)));
  }
  tube(flagPoints, 0.025, material(palette.flagellum), flagellum);

  const dna = group('dna');
  const strands = [[], []];
  for (let i = 0; i < 480; i++) {
    const t = i / 480 * Math.PI * 2;
    const center = new T.Vector3(1.18 * Math.cos(t) + 0.15 * Math.cos(t * 7), 0.36 * Math.sin(t * 3), 0.25 + 0.3 * Math.sin(t) + 0.13 * Math.cos(t * 9));
    for (let s = 0; s < 2; s++) {
      const phase = t * 34 + s * Math.PI;
      strands[s].push(center.clone().add(new T.Vector3(0.043 * Math.sin(phase), 0.047 * Math.cos(phase), 0.035 * Math.sin(phase))));
    }
  }
  tube(strands[0], 0.026, material(palette.dna), dna, true, 960);
  tube(strands[1], 0.023, material(0xb39acb), dna, true, 960);
  const bridges = new T.InstancedMesh(new T.CylinderGeometry(0.009, 0.009, 1, 5), material(0xc5b2d6), 120);
  dna.add(bridges);
  for (let i = 0; i < 120; i++) {
    const a = strands[0][i * 4], b = strands[1][i * 4];
    dummy.position.copy(a).lerp(b, 0.5);
    dummy.quaternion.setFromUnitVectors(up, b.clone().sub(a).normalize());
    dummy.scale.set(1, a.distanceTo(b), 1); dummy.updateMatrix(); bridges.setMatrixAt(i, dummy.matrix);
  }

  const plasmid = group('plasmid');
  const plasmidCenter = new T.Vector3(-1.8, -0.12, 0.42);
  const plasmidStrands = [[], []];
  for (let i = 0; i < 160; i++) {
    const t = i / 160 * Math.PI * 2;
    for (let s = 0; s < 2; s++) {
      const phase = t * 12 + s * Math.PI;
      plasmidStrands[s].push(plasmidCenter.clone().add(new T.Vector3(
        (0.28 + 0.022 * Math.cos(phase)) * Math.cos(t),
        (0.21 + 0.022 * Math.cos(phase)) * Math.sin(t),
        0.022 * Math.sin(phase)
      )));
    }
  }
  const plasmidMeshes = [
    tube(plasmidStrands[0], 0.018, material(palette.plasmid), plasmid, true, 320),
    tube(plasmidStrands[1], 0.016, material(0x91bdec), plasmid, true, 320)
  ];
  const closedPlasmid = plasmidMeshes.map(m => m.geometry.attributes.position.array.slice());
  let bubbleAngle = null;
  function openTranscriptionBubble(angle) {
    if (angle === bubbleAngle) return;
    bubbleAngle = angle;
    plasmidMeshes.forEach((strand, s) => {
      const positions = strand.geometry.attributes.position, rest = closedPlasmid[s];
      positions.array.set(rest);
      if (angle !== null) {
        for (let i = 0; i <= 320; i++) {
          const center = strand.geometry.parameters.path.getPointAt(i / 320);
          const t = Math.atan2((center.y - plasmidCenter.y) / 0.21, (center.x - plasmidCenter.x) / 0.28);
          const difference = Math.atan2(Math.sin(t - angle), Math.cos(t - angle));
          const opening = Math.exp(-Math.pow(difference / 0.48, 4));
          const separation = s === 0 ? 0.085 : -0.085;
          const dx = (plasmidCenter.x + (0.28 + separation) * Math.cos(t) - center.x) * opening;
          const dy = (plasmidCenter.y + (0.21 + separation) * Math.sin(t) - center.y) * opening;
          const dz = (plasmidCenter.z - center.z) * opening;
          for (let j = 0; j <= 8; j++) {
            const vertex = i * 9 + j, k = vertex * 3;
            positions.setXYZ(vertex, rest[k] + dx, rest[k + 1] + dy, rest[k + 2] + dz);
          }
        }
      }
      positions.needsUpdate = true; strand.geometry.computeVertexNormals(); strand.geometry.computeBoundingSphere();
    });
  }
  console.assert(plasmidStrands.flat().every(p => Math.max(0, Math.abs(p.x) - 1.3) ** 2 + p.y ** 2 + p.z ** 2 < 0.98 ** 2), 'Plasmid must remain inside the cytoplasm');

  const ribosomes = group('ribosomes');
  const ribosomeGeometry = new T.SphereGeometry(1, 40, 28);
  const positions = ribosomeGeometry.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), y = positions.getY(i), z = positions.getZ(i);
    const bump = 1 + 0.1 * Math.sin(x * 7 + z * 4) * Math.cos(y * 6 - z * 3);
    positions.setXYZ(i, x * bump, y * bump, z * bump);
  }
  ribosomeGeometry.computeVertexNormals();
  const big = material(palette.ribosomes), small = material(0xefc69b);
  const ribosomeCenters = [new T.Vector3(1.45, 0.34, 0.56)];
  while (ribosomeCenters.length < 64) {
    const p = new T.Vector3((random() * 2 - 1) * 2.1, (random() * 2 - 1) * 0.79, (random() * 2 - 1) * 0.7);
    const cap = Math.max(0, Math.abs(p.x) - 1.3);
    if (cap * cap + p.y * p.y + p.z * p.z > 0.76 || (Math.abs(p.x) < 1.35 && Math.abs(p.y) < 0.5)) continue;
    if (p.distanceTo(plasmidCenter) < 0.52) continue;
    if (ribosomeCenters.some(q => q.distanceTo(p) < 0.22)) continue;
    ribosomeCenters.push(p);
  }
  ribosomeCenters.forEach((p, i) => {
    const ribosome = new T.Group(); ribosomes.add(ribosome);
    ribosome.position.copy(p); ribosome.rotation.set(random(), random(), random() * 3);
    ribosome.userData.restRotation = ribosome.rotation.clone();
    const scale = i === 0 ? 0.16 : 0.085 + random() * 0.035;
    const a = mesh(ribosomeGeometry, big, ribosome); a.scale.set(scale * 1.2, scale * 0.83, scale);
    const b = mesh(ribosomeGeometry, small, ribosome); b.scale.set(scale, scale * 0.42, scale * 0.86); b.position.y = -scale * 1.06;
  });

  const inclusions = group('inclusions');
  const granules = new T.InstancedMesh(new T.SphereGeometry(1, 12, 8), material(0xe8cd88), 14);
  inclusions.add(granules);
  for (let i = 0; i < 14; i++) {
    dummy.position.set((random() * 2 - 1) * 1.8, (i % 2 ? 1 : -1) * (0.5 + random() * 0.12), random() * 0.45 - 0.15);
    dummy.quaternion.identity(); dummy.scale.setScalar(0.035 + random() * 0.025); dummy.updateMatrix(); granules.setMatrixAt(i, dummy.matrix);
  }

  const anchors = {
    wall: new T.Vector3(-0.75, 1.1, 0.4), membrane: new T.Vector3(0.8, -1.01, 0.28),
    dna: new T.Vector3(-0.42, 0.35, 0.65), plasmid: plasmidCenter.clone(), ribosomes: ribosomeCenters[0].clone(),
    flagellum: new T.Vector3(-3.65, 0.1, 0.1)
  };
  // A direct tac/LacI teaching sequence; all coordinates stay beside the plasmid.
  const expression = new T.Group(); root.add(expression); expression.visible = false;
  Object.assign(palette, { lacI: 0xa66b88, iptg: 0xe4b13f, polymerase: 0x537e89, mrna: 0xc58a36, translating: palette.ribosomes, protein: 0x3c9689 });
  function actor(name) {
    const g = group(name); expression.add(g); anchors[name] = new T.Vector3(); return g;
  }
  const ringPoint = angle => plasmidCenter.clone().add(new T.Vector3(0.28 * Math.cos(angle), 0.21 * Math.sin(angle), 0.04));
  const genePoints = Array.from({ length: 33 }, (_, i) => ringPoint(1.8 - i / 32 * 1.8));
  const gene = tube(genePoints, 0.027, material(palette.protein), expression, false, 64);
  gene.userData.part = 'plasmid';
  const promoter = mesh(new T.BoxGeometry(0.065, 0.04, 0.03), material(palette.polymerase), expression);
  promoter.position.copy(ringPoint(2.65)); promoter.userData.part = 'plasmid';
  const operator = mesh(new T.BoxGeometry(0.065, 0.04, 0.03), material(palette.lacI), expression);
  operator.position.copy(ringPoint(2.15)); operator.userData.part = 'plasmid';
  Object.assign(palette, { promoter: palette.polymerase, operator: palette.lacI, gene: palette.protein, bubble: palette.plasmid });
  anchors.promoter = promoter.position.clone(); anchors.operator = operator.position.clone(); anchors.gene = ringPoint(0.65);
  anchors.bubble = new T.Vector3();
  const lacI = actor('lacI');
  for (let i = 0; i < 4; i++) {
    const lobe = mesh(ribosomeGeometry, material(palette.lacI), lacI);
    lobe.scale.set(0.045, 0.06, 0.035); lobe.position.set((i % 2 - 0.5) * 0.065, (Math.floor(i / 2) - 0.5) * 0.055, 0);
  }
  const iptg = actor('iptg');
  mesh(new T.IcosahedronGeometry(0.028, 0), material(palette.iptg), iptg);
  const polymerase = actor('polymerase');
  const enzyme = mesh(ribosomeGeometry, material(palette.polymerase, { transparent: true, opacity: 0.65, depthWrite: false }), polymerase); enzyme.scale.set(0.075, 0.06, 0.05);
  const mrna = actor('mrna');
  const rnaCurve = new T.CatmullRomCurve3([
    new T.Vector3(-1.04, -0.35, 0.57), new T.Vector3(-1.19, -0.39, 0.57),
    new T.Vector3(-1.37, -0.26, 0.57), new T.Vector3(-1.52, -0.12, 0.52)
  ]);
  const rna = mesh(new T.TubeGeometry(rnaCurve, 80, 0.012, 8, false), material(palette.mrna), mrna);
  const translating = actor('translating');
  const largeSubunit = mesh(ribosomeGeometry, big, translating); largeSubunit.scale.set(0.075, 0.052, 0.06); largeSubunit.position.y = 0.038;
  const smallSubunit = mesh(ribosomeGeometry, small, translating); smallSubunit.scale.set(0.065, 0.026, 0.05); smallSubunit.position.y = -0.025;
  const protein = actor('protein');
  const peptidePoints = Array.from({ length: 41 }, (_, i) => new T.Vector3(0.025 * Math.sin(i * 0.65), i * 0.0045, 0.018 * Math.sin(i * 0.4)));
  const peptide = tube(peptidePoints, 0.013, material(palette.protein), protein, false, 80);
  const folded = new T.Group(); protein.add(folded);
  for (let i = 0; i < 5; i++) {
    const lobe = mesh(ribosomeGeometry, material(palette.protein), folded);
    lobe.scale.setScalar(0.035); lobe.position.set(Math.sin(i * 2.4) * 0.035, Math.cos(i * 2.4) * 0.035, (i % 2) * 0.022);
  }
  const bound = operator.position.clone().add(new T.Vector3(0, 0, 0.055));
  const released = new T.Vector3(-1.78, 0.39, 0.53);
  const inducerStart = new T.Vector3(-1.98, 0.3, 0.5);
  const rnaEnd = rnaCurve.getPoint(1);
  function reveal(object, fraction) {
    object.geometry.setDrawRange(0, Math.floor(object.geometry.index.count * fraction / 3) * 3);
  }
  function setExpression(stage, progress) {
    expression.visible = stage >= 0;
    const p = T.MathUtils.clamp(progress, 0, 1);
    openTranscriptionBubble(stage === 2 ? 1.8 * (1 - p) : null);
    gene.visible = stage !== 2;
    // Suppress surrounding interiors only in the molecular close-up, to expose the mechanism.
    for (const name of ['dna', 'ribosomes', 'inclusions']) parts[name].visible = stage < 0;
    if (stage < 0) return;
    const release = stage > 1 ? 1 : stage === 1 ? T.MathUtils.smoothstep(p, 0.45, 1) : 0;
    lacI.position.lerpVectors(bound, released, release);
    lacI.rotation.z = release * 0.55;
    iptg.visible = stage >= 1;
    const binding = stage === 0 ? 0 : stage > 1 ? 1 : T.MathUtils.smoothstep(p, 0, 0.45);
    lacI.scale.x = 1 + binding * 0.18;
    iptg.position.copy(inducerStart).lerp(lacI.position.clone().add(new T.Vector3(-0.055, 0.02, 0.025)), binding);
    polymerase.visible = stage === 2;
    polymerase.position.copy(ringPoint(1.8 * (1 - p))); polymerase.position.z += 0.04;
    anchors.bubble.copy(polymerase.position).add(new T.Vector3(0, 0, -0.06));
    mrna.visible = stage >= 2;
    mrna.position.set(0, 0, 0);
    if (stage === 2) mrna.position.copy(polymerase.position).sub(rnaEnd);
    else mrna.position.set(0.18, -0.12, 0);
    const count = Math.floor(rna.geometry.index.count * (stage === 2 ? p : 1) / 48) * 48;
    rna.geometry.setDrawRange(rna.geometry.index.count - count, count);
    translating.visible = stage >= 3;
    translating.position.copy(rnaCurve.getPoint(stage === 3 ? p * 0.88 : 0.88)).add(mrna.position);
    protein.visible = stage >= 3;
    protein.position.copy(translating.position).add(new T.Vector3(0, 0.08, 0));
    peptide.visible = stage === 3 || p < 0.5;
    folded.visible = stage === 4 && p >= 0.5;
    reveal(peptide, stage === 3 ? p : 1);
    if (stage === 4) {
      protein.position.x += p * 0.26; protein.position.y += p * 0.16;
      folded.scale.setScalar(0.5 + p * 0.5);
      largeSubunit.position.y = 0.038 + p * 0.055;
      smallSubunit.position.y = -0.025 - p * 0.04;
    } else { largeSubunit.position.y = 0.038; smallSubunit.position.y = -0.025; }
    for (const name of ['lacI', 'iptg', 'polymerase', 'translating', 'protein']) anchors[name].copy(parts[name].position);
    anchors.mrna.copy(rnaCurve.getPoint(stage === 2 ? 1 - p : 0.25)).add(mrna.position);
  }
  function animate(time) {
    ribosomes.children.forEach((ribosome, i) => {
      const rest = ribosomeCenters[i];
      ribosome.position.set(rest.x + Math.sin(time * 0.6 + i) * 0.012, rest.y + Math.sin(time * 0.5 + i * 2) * 0.012, rest.z + Math.sin(time * 0.4 + i * 3) * 0.01);
      ribosome.rotation.x = ribosome.userData.restRotation.x + Math.sin(time * 0.45 + i) * 0.07;
      ribosome.rotation.z = ribosome.userData.restRotation.z + Math.sin(time * 0.35 + i * 2) * 0.05;
    });
    dna.rotation.x = Math.sin(time * 0.3) * 0.014;
    dna.rotation.z = Math.sin(time * 0.24) * 0.009;
    anchors.ribosomes.copy(ribosomes.children[0].position);
  }
  return { root, parts, cutPlane, rims, anchors, palette, ribosomeCenters, animate, setExpression };
};
