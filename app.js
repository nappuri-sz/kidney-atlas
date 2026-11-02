(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const loading = $('loading');
  function fail(message) {
    loading.hidden = false; loading.classList.add('error'); loading.textContent = message;
    document.querySelectorAll('.view-tools button').forEach(button => { button.disabled = true; });
  }
  if (!window.Cell3D) { fail('Three.js could not be loaded. Make sure the vendor folder is next to this file.'); return; }
  const { THREE: T, OrbitControls, RoomEnvironment } = Cell3D;
  const viewport = $('viewport');
  const stage = viewport.parentElement;
  const scene = new T.Scene();
  scene.background = new T.Color(0xf7f5ed);
  let renderer;
  try { renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); }
  catch { fail('The browser could not start WebGL 2. Enable graphics acceleration or try another browser. You can still read the structure descriptions.'); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.localClippingEnabled = true;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  viewport.prepend(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  const camera = new T.PerspectiveCamera(34, 1, 0.03, 80);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 0.9;
  controls.maxDistance = 24;
  controls.maxPolarAngle = Math.PI * 0.86;
  controls.zoomSpeed = 0.65;

  const environment = new RoomEnvironment();
  const pmrem = new T.PMREMGenerator(renderer);
  const environmentMap = pmrem.fromScene(environment, 0.04);
  scene.environment = environmentMap.texture;
  scene.environmentIntensity = 0.45;
  environment.dispose(); pmrem.dispose();
  scene.add(new T.HemisphereLight(0xfffdf3, 0x8b9e8b, 1));
  const keyLight = new T.DirectionalLight(0xfff4df, 2.2); keyLight.position.set(-3, 5, 7); scene.add(keyLight);
  const fill = new T.DirectionalLight(0xe5edff, 0.8); fill.position.set(4, 2, -3); scene.add(fill);
  const model = createBacteria();
  model.root.rotation.z = 0.24;
  scene.add(model.root); model.root.updateMatrixWorld(true);
  for (const [name, group] of Object.entries(model.parts)) group.userData.part = name;

  // A soft contact shadow grounds the schematic without a costly dynamic shadow pass.
  const shadowCanvas = document.createElement('canvas'); shadowCanvas.width = shadowCanvas.height = 128;
  const ctx = shadowCanvas.getContext('2d');
  const gradient = ctx.createRadialGradient(64, 64, 5, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(63,80,57,.22)'); gradient.addColorStop(0.5, 'rgba(63,80,57,.10)'); gradient.addColorStop(1, 'rgba(63,80,57,0)');
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 128, 128);
  const shadow = new T.Mesh(new T.PlaneGeometry(7.7, 3.9), new T.MeshBasicMaterial({ map: new T.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.set(-0.35, -1.8, 0); scene.add(shadow);

  const steps = [
    { title: 'Small.<br>But complete.', description: 'A bacterium packs the machinery of life into a single cell. Let’s look inside.', takeaway: 'Its DNA is not enclosed in a nucleus.', cut: false, target: [-0.65, 0, 0], distance: 12, labels: ['wall', 'flagellum'], caption: 'Exterior view' },
    { title: 'No nucleus.<br>Still organized.', description: 'The cutaway reveals the nucleoid, where chromosomal DNA is concentrated. The small blue ring represents a plasmid: DNA separate from the chromosome.', takeaway: 'The nucleoid is a region, not a membrane-bound compartment.', cut: true, target: [0, 0, 0.15], distance: 9, labels: ['dna', 'plasmid', 'membrane', 'ribosomes'], caption: 'Envelope cutaway · Interior preserved' }
  ];
  const inductionStart = steps.length;
  const expressionTarget = new T.Vector3(-1.45, -0.02, 0.5).applyMatrix4(model.root.matrixWorld).toArray();
  const induction = [
    { name: 'LacI represses', title: 'LacI restrains transcription.', description: 'LacI binds the lac operator beside a tac-type promoter on the blue plasmid. The green DNA segment is the gene of interest. This direct expression example uses bacterial RNA polymerase.', takeaway: 'Repression lowers transcription; it need not eliminate basal expression.', labels: ['lacI', 'promoter', 'gene'] },
    { name: 'IPTG binds', title: 'IPTG releases the brake.', description: 'IPTG binds LacI and changes its conformation, reducing its affinity for operator DNA. Watch IPTG bind first, then the complex move away. Entry into the cell is omitted.', takeaway: 'IPTG acts on LacI, not directly on the promoter or ribosome.', labels: ['lacI', 'iptg', 'operator', 'gene'] },
    { name: 'Transcription', title: 'DNA opens locally for transcription.', description: 'RNA polymerase locally unwinds and separates the two DNA strands, making a transcription bubble. It copies one strand into amber mRNA. DNA rewinds behind the enzyme; the plasmid remains circular.', takeaway: 'Local strand separation, not cutting the plasmid open. This is direct tac/LacI expression, not pET/T7.', labels: ['polymerase', 'mrna', 'bubble'] },
    { name: 'Translation', title: 'The ribosome reads mRNA.', description: 'A ribosome moves along mRNA from 5′ to 3′ while a polypeptide grows. tRNAs deliver amino acids; they and translation factors are omitted here.', takeaway: 'mRNA → protein. Bacterial transcription and translation can overlap; we separate them for clarity.', labels: ['translating', 'mrna', 'protein'] },
    { name: 'Protein produced', title: 'The new protein is released.', description: 'At a stop codon, release factors free the polypeptide and the ribosome is recycled. The chain is shown folding into one illustrative protein of interest.', takeaway: 'Expression does not guarantee correct folding, solubility or activity.', labels: ['protein', 'mrna'] }
  ];
  induction.forEach(data => steps.push({ ...data, cut: true, target: expressionTarget, distance: 2.7, caption: `${data.name} · Direct tac/LacI schematic` }));
  const details = {
    wall: { title: 'A protective<br>cell wall.', description: 'In this simplified Gram-positive envelope, the peptidoglycan wall surrounds the membrane and helps maintain the cell’s shape.', takeaway: 'The cell wall and the membrane are different structures.', step: 0, cut: false, distance: 10.4 },
    membrane: { title: 'A selective<br>boundary.', description: 'The plasma membrane encloses the cytoplasm. Its lipid bilayer and proteins regulate exchange with the environment.', takeaway: 'The membrane controls what enters and leaves the cell.', step: 1, cut: true, distance: 7.5 },
    dna: { title: 'DNA without<br>a nucleus.', description: 'Chromosomal DNA is concentrated in the nucleoid. The purple strands show its organization schematically, not a measured molecular structure.', takeaway: 'A bacterium has DNA even though it has no nucleus.', step: 1, cut: true, distance: 5 },
    plasmid: { title: 'A plasmid.<br>Extra DNA.', description: 'The blue ring represents a small, circular, double-stranded DNA molecule, separate from the bacterial chromosome. Its shape and size are schematic.', takeaway: 'Plasmids are extrachromosomal DNA; not all bacteria have them.', step: 1, cut: true, distance: 2.7 },
    ribosomes: { title: 'Where proteins are made.', description: 'Each ribosome combines ribosomal RNA and proteins. Its two subunits work together to synthesize new proteins.', takeaway: 'A ribosome makes proteins; it is not a single protein.', step: 1, cut: true, distance: 1.65 },
    flagellum: { title: 'A filament<br>for movement.', description: 'Some bacteria move using flagella. A motor in the cell envelope rotates the helical filament; here it is shown at rest.', takeaway: 'Not all bacteria have flagella.', step: 0, cut: false, distance: 7 }
  };
  const chinese = {
    0: { title: '微小，却完整。', description: '一个细菌就是一个细胞，却拥有维持生命所需的基本结构。让我们看看它的内部。', takeaway: '它的 DNA 并不包裹在细胞核中。' },
    1: { title: '没有细胞核，仍然有序。', description: '剖面显示了拟核，即染色体 DNA 集中的区域。蓝色小环代表质粒：一种独立于染色体的 DNA 分子。', takeaway: '拟核是一个区域，而不是由膜包围的结构。' },
    ribosomes: { title: '蛋白质在这里合成。', description: '核糖体由核糖体 RNA 和蛋白质组成。它的大小两个亚基相互配合，合成新的蛋白质。', takeaway: '核糖体负责合成蛋白质，但它本身并不是单个蛋白质。' },
    2: { title: 'LacI 抑制转录。', description: 'LacI 与蓝色质粒上 tac 型启动子附近的 lac 操纵序列结合。绿色 DNA 片段代表目的基因。这个直接表达系统使用细菌自身的 RNA 聚合酶。', takeaway: '抑制会降低转录，但仍可能存在基础表达。' },
    3: { title: 'IPTG 解除抑制。', description: 'IPTG 与 LacI 结合，使其构象发生变化，降低它对操纵序列的亲和力。动画先显示结合，再显示复合物离开 DNA；未展示 IPTG 进入细胞的过程。', takeaway: 'IPTG 作用于 LacI，并不直接激活启动子或核糖体。' },
    4: { title: 'DNA 局部解旋，开始转录。', description: 'RNA 聚合酶使 DNA 双链局部解旋并分开，形成转录泡，以其中一条链为模板合成琥珀色 mRNA。酶经过后，DNA 双链重新结合；质粒仍保持环状。', takeaway: '局部分开双链，不是剪断质粒。这是直接的 tac/LacI 表达，不是 pET/T7 系统。' },
    5: { title: '核糖体读取 mRNA。', description: '核糖体沿 mRNA 从 5′ 端向 3′ 端移动，多肽链逐渐延长。tRNA 负责递送氨基酸；本图省略了 tRNA 和翻译因子。', takeaway: 'mRNA → 蛋白质。细菌的转录与翻译可以同时进行；这里为便于理解而分步展示。' },
    6: { title: '新蛋白质被释放。', description: '遇到终止密码子时，释放因子使多肽链释放，核糖体随后被回收利用。动画用一个示意形状表示目的蛋白的折叠。', takeaway: '成功表达并不保证蛋白质正确折叠、可溶或具有活性。' },
    wall: { title: '细胞壁：提供保护。', description: '在这个简化的革兰氏阳性菌模型中，肽聚糖细胞壁包围着细胞膜，并帮助维持细胞形状。', takeaway: '细胞壁与细胞膜是不同的结构。' },
    membrane: { title: '细胞膜：选择性屏障。', description: '细胞膜包围着细胞质。它的脂质双层和膜蛋白调节细胞与外界之间的物质交换。', takeaway: '细胞膜调控物质的进出。' },
    dna: { title: '有 DNA，没有细胞核。', description: '染色体 DNA 集中在拟核区域。紫色线条是其空间组织的示意，并非实际测得的分子结构。', takeaway: '细菌虽然没有细胞核，但仍然具有 DNA。' },
    plasmid: { title: '质粒：额外的 DNA。', description: '蓝色小环代表一个小型环状双链 DNA 分子，它独立于细菌染色体。这里的形状和大小均为示意。', takeaway: '质粒是染色体外的 DNA，并非所有细菌都具有质粒。' },
    flagellum: { title: '鞭毛：帮助运动。', description: '一些细菌依靠鞭毛运动。细胞包被中的马达使螺旋状鞭毛丝旋转；本模型中的鞭毛处于静止状态。', takeaway: '并非所有细菌都具有鞭毛。' }
  };
  const labelNames = { wall: 'Cell wall', membrane: 'Plasma membrane', dna: 'Nucleoid · DNA', plasmid: 'Plasmid', ribosomes: 'Ribosome', flagellum: 'Flagellum', lacI: 'LacI repressor', iptg: 'IPTG', polymerase: 'RNA polymerase', mrna: 'mRNA', translating: 'Ribosome', protein: 'Protein of interest', promoter: 'tac promoter', operator: 'lac operator', gene: 'Gene of interest', bubble: 'Transcription bubble' };
  const expressionParts = { lacI: [2, '阻遏蛋白'], iptg: [3, '诱导物'], polymerase: [4, 'RNA 聚合酶'], mrna: [4, '信使 RNA'], translating: [5, '翻译中的核糖体'], protein: [6, '目的蛋白'] };
  for (const [name, [step, translation]] of Object.entries(expressionParts)) {
    details[name] = { ...steps[step], step }; chinese[name] = chinese[step];
    const button = document.createElement('button'); button.className = 'structure'; button.dataset.part = name;
    const swatch = document.createElement('span'); swatch.className = 'expression-swatch'; swatch.style.backgroundColor = `#${model.palette[name].toString(16)}`; swatch.setAttribute('aria-hidden', 'true');
    const text = document.createElement('span'), strong = document.createElement('strong'), small = document.createElement('small');
    strong.textContent = labelNames[name]; small.textContent = translation; small.lang = 'zh-Hans'; text.append(strong, small); button.append(swatch, text); $('expression-parts').append(button);
    const option = document.createElement('option'); option.value = name; option.textContent = `${labelNames[name]} · ${translation}`; $('expression-options').append(option);
  }
  const labelLeaders = {};
  const labels = Object.fromEntries(Object.entries(labelNames).map(([key, text]) => {
    const element = document.createElement('span'); element.className = 'label'; element.textContent = text;
    element.dataset.label = key;
    element.style.setProperty('--label-color', `#${model.palette[key].toString(16).padStart(6, '0')}`);
    const leader = document.createElement('span'); leader.className = 'label-leader'; leader.hidden = true; labelLeaders[key] = leader; $('labels').append(leader);
    $('labels').append(element); return [key, element];
  }));
  let currentStep = 0, selectedPart = null, cut = false, labelsVisible = true;
  let fullscreenPart = null;
  let activeLabels = steps[0].labels, transition = null, width = 1, height = 1;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let moving = !reducedMotion.matches, motionTime = 0;
  let expressionProgress = 0;
  function paintExpression() {
    model.setExpression(currentStep - inductionStart, expressionProgress);
    $('induction-progress').value = expressionProgress;
    if (currentStep >= inductionStart) {
      activeLabels = ['plasmid', 'promoter', 'operator', 'lacI', ...Object.keys(expressionParts).filter(name => model.parts[name].visible)];
      activeLabels.push(currentStep === inductionStart + 2 ? 'bubble' : 'gene');
    }
  }
  function setMotion(value) {
    moving = value;
    const text = value ? 'Pause motion' : 'Resume motion';
    $('motion').setAttribute('aria-pressed', String(value));
    $('motion').setAttribute('aria-label', text); $('motion').title = `${text} · Space`;
    $('motion').textContent = value ? 'Ⅱ' : '▷';
  }
  setMotion(moving);
  reducedMotion.addEventListener('change', event => {
    if (event.matches) { setMotion(false); transition = null; model.cutPlane.constant = cutTarget; expressionProgress = 1; paintExpression(); }
  });
  const lookDirection = new T.Vector3(0.18, 0.32, 1).normalize();
  const projected = new T.Vector3();
  let cutTarget = 2;
  function copyText(data) {
    const translation = chinese[selectedPart] || chinese[currentStep];
    for (const field of ['title', 'description', 'takeaway']) {
      $(field).textContent = translation[field];
      $(`${field}-en`).textContent = data[field].replace('<br>', ' ');
    }
  }
  function setCut(value) {
    cut = value; cutTarget = value ? 0.28 : 2;
    $('cut').setAttribute('aria-pressed', String(value));
    $('view-caption').textContent = value ? 'Envelope cutaway · Interior preserved' : 'Exterior view';
    if (reducedMotion.matches) model.cutPlane.constant = cutTarget;
  }
  function frame(target, distance, immediate = false) {
    const destination = new T.Vector3(...target);
    // Fit wide specimens in narrow canvases; close-ups keep the molecular scale readable.
    const bounds = stage.getBoundingClientRect();
    const aspect = bounds.width / bounds.height;
    const fit = (distance > 4 ? Math.max(1, 1.2 / aspect) : Math.max(1, 0.8 / aspect)) * height / bounds.height;
    const position = destination.clone().addScaledVector(lookDirection, Math.min(24, distance * fit));
    controls.update();
    if (immediate || reducedMotion.matches) {
      camera.position.copy(position); controls.target.copy(destination); transition = null; controls.update();
    } else {
      transition = { start: performance.now(), from: camera.position.clone(), fromTarget: controls.target.clone(), to: position, target: destination };
    }
  }
  function updateNavigation() {
    document.querySelectorAll('[data-step]').forEach(button => {
      if (Number(button.dataset.step) === currentStep) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-part]').forEach(button => {
      const selected = button.dataset.part === selectedPart;
      button.classList.toggle('selected', selected); button.setAttribute('aria-pressed', String(selected));
    });
    const n = String(currentStep + 1).padStart(2, '0');
    $('step-count').textContent = `${n} / ${String(steps.length).padStart(2, '0')}`;
    $('structure-select').value = selectedPart || '';
    const name = selectedPart ? labelNames[selectedPart] : steps[currentStep].name || ['The bacterium', 'Inside the cell'][currentStep];
    $('nav-title').textContent = name; $('nav-title').title = name; document.title = `${name} · Cell Atlas`;
    const expressing = currentStep >= inductionStart;
    $('induction-controls').hidden = !expressing;
    $('expression-parts').hidden = !expressing; $('expression-options').disabled = !expressing;
    $('cut').disabled = expressing;
    $('reset').setAttribute('aria-label', expressing ? 'Replay this stage' : 'Reset view');
    $('induction-back').disabled = currentStep === inductionStart;
    $('induction-next').disabled = currentStep === steps.length - 1;
    $('model-scope').textContent = expressing ? 'tac/LacI 教学示意；非按比例绘制。借用通用细胞背景，不代表大肠杆菌的细胞包被。' : '教学示意模型，非按比例绘制。简化的革兰氏阳性菌细胞包被。';
    labels.lacI.textContent = labelNames.lacI;
    labels.protein.textContent = currentStep === inductionStart + 3 ? 'Growing polypeptide' : labelNames.protein;
  }
  function goTo(index, immediate = false) {
    fullscreenPart = null;
    currentStep = Math.max(0, Math.min(steps.length - 1, index)); selectedPart = null;
    expressionProgress = reducedMotion.matches || currentStep === inductionStart ? 1 : 0; paintExpression();
    const data = steps[currentStep]; copyText(data); setCut(data.cut);
    if (currentStep < inductionStart) activeLabels = data.labels;
    $('view-caption').textContent = data.caption; frame(data.target, data.distance, immediate); updateNavigation();
  }
  function focusPart(part, geometryClick = false) {
    if (!details[part]) return;
    if (geometryClick && currentStep >= inductionStart) return;
    if (expressionParts[part]) {
      goTo(details[part].step);
      fullscreenPart = document.fullscreenElement ? part : null;
      selectedPart = part; copyText(details[part]); updateNavigation(); return;
    }
    fullscreenPart = document.fullscreenElement ? part : null;
    const data = details[part]; currentStep = data.step; selectedPart = part;
    paintExpression();
    copyText(data); setCut(data.cut); activeLabels = [part];
    const target = model.anchors[part].clone().applyMatrix4(model.root.matrixWorld);
    if (part === 'wall' || part === 'membrane') target.set(0, 0, 0);
    frame(target.toArray(), data.distance); updateNavigation();
  }
  function zoom(factor) {
    transition = null; controls.update();
    const offset = camera.position.clone().sub(controls.target);
    offset.setLength(T.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance));
    camera.position.copy(controls.target).add(offset); controls.update();
  }
  document.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => goTo(Number(button.dataset.step))));
  document.querySelectorAll('[data-part]').forEach(button => button.addEventListener('click', () => focusPart(button.dataset.part)));
  $('structure-select').addEventListener('change', event => { if (event.target.value) focusPart(event.target.value); });
  $('cut').addEventListener('click', () => { setCut(!cut); activeLabels = cut ? steps[1].labels : steps[0].labels; });
  $('zoom-in').addEventListener('click', () => zoom(0.8)); $('zoom-out').addEventListener('click', () => zoom(1.25));
  $('reset').addEventListener('click', () => goTo(currentStep));
  $('induction-back').addEventListener('click', () => goTo(currentStep - 1));
  $('induction-next').addEventListener('click', () => goTo(currentStep + 1));
  function toggleLabels() { labelsVisible = !labelsVisible; $('labels-toggle').setAttribute('aria-pressed', String(labelsVisible)); }
  $('labels-toggle').addEventListener('click', toggleLabels);
  $('motion').addEventListener('click', () => setMotion(!moving));
  const compactLayout = matchMedia('(max-width:850px)');
  function setPanel(side, hidden) {
    document.body.classList.toggle(`${side}-closed`, hidden);
    const button = $(`toggle-${side}`);
    const label = `${hidden ? 'Show' : 'Hide'} ${side === 'left' ? 'step navigation' : 'structure panel'}`;
    button.setAttribute('aria-expanded', String(!hidden)); button.setAttribute('aria-label', label); button.title = label;
    $(button.getAttribute('aria-controls')).inert = hidden;
  }
  for (const side of ['left', 'right']) {
    setPanel(side, compactLayout.matches);
    $(`toggle-${side}`).addEventListener('click', () => {
      const hidden = !document.body.classList.contains(`${side}-closed`);
      if (compactLayout.matches && !hidden) setPanel(side === 'left' ? 'right' : 'left', true);
      setPanel(side, hidden);
    });
  }
  compactLayout.addEventListener('change', event => {
    if (event.matches) { setPanel('left', true); setPanel('right', true); }
  });
  $('sources-open').addEventListener('click', () => $('sources').showModal());
  $('sources-close').addEventListener('click', () => $('sources').close());
  document.addEventListener('fullscreenchange', () => { fullscreenPart = null; });
  document.addEventListener('keydown', async event => {
    if ($('sources').open || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName) || event.target.isContentEditable || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key.toLowerCase() === 's' && !event.repeat) { event.preventDefault(); toggleLabels(); return; }
    if (event.key.toLowerCase() === 'f' && !event.repeat) {
      event.preventDefault();
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch { $('view-caption').textContent = 'This browser cannot enter fullscreen mode.'; }
      return;
    }
    if (event.code === 'Space' && !event.repeat && (document.fullscreenElement || event.target === document.body || viewport.contains(event.target))) {
      event.preventDefault(); setMotion(!moving); return;
    }
    if (event.key === 'ArrowRight') { event.preventDefault(); goTo(currentStep + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(currentStep - 1); }
  });
  controls.addEventListener('start', () => { transition = null; });
  const raycaster = new T.Raycaster();
  let pointerStart = null;
  renderer.domElement.addEventListener('pointerdown', e => { pointerStart = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointercancel', () => { pointerStart = null; });
  renderer.domElement.addEventListener('pointerup', event => {
    if (!pointerStart || Math.hypot(event.clientX - pointerStart[0], event.clientY - pointerStart[1]) > 5) return;
    pointerStart = null;
    const bounds = viewport.getBoundingClientRect();
    raycaster.setFromCamera(new T.Vector2((event.clientX - bounds.left) / width * 2 - 1, -(event.clientY - bounds.top) / height * 2 + 1), camera);
    for (const hit of raycaster.intersectObject(model.root, true)) {
      let ancestor = hit.object, hidden = false;
      while (ancestor) { if (!ancestor.visible) hidden = true; ancestor = ancestor.parent; }
      if (hidden) continue;
      if (hit.object.material.clippingPlanes?.some(plane => plane.distanceToPoint(hit.point) < 0)) continue;
      let object = hit.object;
      while (object && !object.userData.part) object = object.parent;
      if (details[object?.userData.part]) focusPart(object.userData.part, true);
      break;
    }
  });
  const observer = new ResizeObserver(() => {
    width = viewport.clientWidth; height = viewport.clientHeight;
    const bounds = stage.getBoundingClientRect();
    // Keep the focal point between the panels while the scene extends behind the glass.
    camera.setViewOffset(width, height, width / 2 - bounds.left - bounds.width / 2, height / 2 - bounds.top - bounds.height / 2, width, height);
    renderer.setSize(width, height);
    // Resizing clears the drawing buffer after the animation frame; repaint before the browser displays it.
    renderer.render(scene, camera);
  });
  observer.observe(viewport);
  observer.observe(stage);
  width = viewport.clientWidth; height = viewport.clientHeight;
  camera.aspect = width / height; camera.updateProjectionMatrix(); renderer.setSize(width, height);
  goTo(0, true);
  const timer = new T.Timer(); timer.connect(document);
  renderer.setAnimationLoop(() => {
    timer.update();
    const delta = Math.min(timer.getDelta(), 0.05);
    if (moving && !$('sources').open) {
      motionTime += delta;
      if (currentStep < inductionStart) model.animate(motionTime);
      else if (expressionProgress < 1) { expressionProgress = Math.min(1, expressionProgress + delta / 4); paintExpression(); }
    }
    if (transition) {
      const fraction = Math.min(1, (performance.now() - transition.start) / 600);
      const t = T.MathUtils.smoothstep(fraction, 0, 1);
      camera.position.lerpVectors(transition.from, transition.to, t);
      controls.target.lerpVectors(transition.fromTarget, transition.target, t);
      if (fraction === 1) transition = null;
    }
    model.cutPlane.constant = reducedMotion.matches ? cutTarget : T.MathUtils.damp(model.cutPlane.constant, cutTarget, 10, delta);
    model.rims.visible = cut && Math.abs(model.cutPlane.constant - 0.28) < 0.015;
    controls.update(); renderer.render(scene, camera);
    const occupied = [];
    const labelBounds = stage.getBoundingClientRect();
    const labelLeft = labelBounds.left + 8, labelRight = labelBounds.right - 8;
    const labelTop = labelBounds.top + 12, labelBottom = labelBounds.bottom - (document.fullscreenElement ? 12 : 88);
    for (const [name, element] of Object.entries(labels)) {
      const interior = !['wall', 'flagellum'].includes(name);
      let visible = document.fullscreenElement && currentStep < inductionStart ? name === fullscreenPart : labelsVisible && activeLabels.includes(name);
      if (expressionParts[name]) visible &&= currentStep >= inductionStart && model.parts[name].visible;
      visible &&= !interior || model.cutPlane.constant < 0.5;
      projected.copy(model.anchors[name]).applyMatrix4(model.root.matrixWorld).project(camera);
      visible &&= projected.z > -1 && projected.z < 1 && Math.abs(projected.x) < 0.93 && Math.abs(projected.y) < 0.79;
      if (visible && interior && camera.position.z < 0.35) visible = false;
      element.hidden = !visible;
      const leader = labelLeaders[name]; leader.hidden = true;
      if (!visible) continue;
      const anchorX = (projected.x * 0.5 + 0.5) * width, anchorY = (-projected.y * 0.5 + 0.5) * height;
      let x = T.MathUtils.clamp(anchorX + (name === 'iptg' ? -65 : 10), labelLeft, Math.max(labelLeft, labelRight - element.offsetWidth));
      const offsetY = name === 'iptg' ? 10 : name === 'lacI' && currentStep === inductionStart ? -78 : -30;
      let y = T.MathUtils.clamp(anchorY + offsetY, labelTop, labelBottom - element.offsetHeight);
      const box = { x, y, w: element.offsetWidth, h: element.offsetHeight };
      const overlaps = (cx, cy) => occupied.some(b => cx < b.x + b.w + 6 && cx + box.w + 6 > b.x && cy < b.y + b.h + 6 && cy + box.h + 6 > b.y);
      if (currentStep >= inductionStart) {
        // Move crowded tags instead of dropping molecule names mid-animation.
        const preferredY = y;
        for (let i = 1; overlaps(x, y) && i < 40; i++) {
          y = T.MathUtils.clamp(preferredY + Math.ceil(i / 2) * (i % 2 ? 1 : -1) * (box.h + 8), labelTop, labelBottom - box.h);
        }
        const endX = T.MathUtils.clamp(anchorX, x, x + box.w), endY = T.MathUtils.clamp(anchorY, y, y + box.h);
        leader.hidden = false; leader.style.width = `${Math.hypot(endX - anchorX, endY - anchorY)}px`;
        leader.style.transform = `translate(${anchorX}px, ${anchorY}px) rotate(${Math.atan2(endY - anchorY, endX - anchorX)}rad)`;
      } else if (overlaps(x, y)) { element.hidden = true; continue; }
      occupied.push({ ...box, x, y }); element.style.transform = `translate(${x}px, ${y}px)`;
    }
  });
  renderer.domElement.addEventListener('webglcontextlost', event => {
    event.preventDefault(); renderer.setAnimationLoop(null); fail('The graphics context was lost. Reload the page to restore the model.');
  });
  loading.hidden = true;
  // Geometry invariants catch accidental anatomical placement and invalid meshes during edits.
  console.assert(model.ribosomeCenters.length === 64, 'Expected 64 schematic ribosomes');
  model.root.traverse(object => {
    if (object.geometry) console.assert([...object.geometry.attributes.position.array].every(Number.isFinite), 'Non-finite geometry', object);
  });
})();
