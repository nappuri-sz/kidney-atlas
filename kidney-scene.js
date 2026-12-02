(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const viewport = $('viewport');
  const loading = $('loading');
  const labelsRoot = $('labels');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const steps = [
    {
      kicker:'DEBATE CONTEXT', title:'Why look beyond human donors?',
      lead:'More people need a kidney transplant than there are suitable donor kidneys. Some patients spend years on dialysis while they wait. A pig kidney could expand the supply, but availability is only the first hurdle.',
      note:'Immune rejection occurs when the recipient’s immune system recognizes pig tissue as foreign and attacks the graft. Cross-species infection is a separate risk: a donor animal could carry a pathogen that infects the recipient. These risks make graft monitoring, donor screening, and long-term follow-up essential.',
      concept:'xeno', status:'CONTEXT · DONOR ORGAN SHORTAGE', cam:[5.5,7.8,10.4], target:[0,1.35,-.35]
    },
    {
      kicker:'HISTORICAL MILESTONES', title:'How did we reach kidney trials?',
      lead:'Progress depended on donor engineering, organ preservation, and immune control. Explore the milestones and the limits of each result.',
      note:'A functioning graft is a milestone, not proof of a cure. Animal studies, human decedent models, living recipients, and formal trials provide different levels of evidence.',
      concept:'xeno', status:'HISTORY · SELECTED EVIDENCE THROUGH NOV 2026', cam:[5.5,7.8,10.4], target:[0,1.35,-.35]
    },
    {
      kicker:'THE CLINICAL PROBLEM', title:'Waiting for a donor kidney',
      lead:'For a person with end-stage kidney disease, a donor kidney can restore enough function to stop dialysis. Some patients face a long wait for a suitable organ.',
      note:'The kidneys sit behind the abdominal cavity. The right kidney is usually slightly lower than the left, and both hila face inward toward the midline.',
      concept:'xeno', status:'ANATOMY · PATIENT IN OPERATING ROOM', cam:[5.5,7.8,10.4], target:[0,1.35,-.35]
    },
    {
      kicker:'APPROACH A · XENOTRANSPLANTATION', title:'Start with a fully formed organ',
      lead:'A pig kidney already has the structures needed for filtration, blood flow, and urine drainage. Genetic changes aim to reduce incompatibilities between species.',
      note:'In March 2024, a 62-year-old man with kidney failure and severe difficulty maintaining dialysis access received a gene-edited pig kidney. Follow his course below.',
      concept:'xeno', status:'APPROACH A · GENE-EDITED PIG KIDNEY', cam:[.40,4.55,2.13], target:[-.64,1.15,.18]
    },
    {
      kicker:'APPROACH B · BIOENGINEERING', title:'Build kidney tissue from human cells',
      lead:'Stem cells can organize into kidney-like structures. The goal is to build tissue that supports blood flow and performs the work of a kidney.',
      note:'Research priorities include a reliable blood supply, mature tissue, a connected collecting system, and lasting function.',
      concept:'bio', status:'APPROACH B · HUMAN CELLS AND SCAFFOLD', cam:[.40,4.55,2.13], target:[-.64,1.15,.18]
    },
    {
      kicker:'COMPARISON CRITERIA', title:'Compare both approaches for the same patients',
      lead:'Xenotransplantation starts with a complete organ. Bioengineering offers more control over which human cells and materials make up the tissue.',
      note:'For a defined patient group, compare kidney function, graft lifespan, safety, production capacity, and patient access.',
      concept:'xeno', status:'COMPARISON · FUNCTION, SAFETY, AND SCALE', cam:[2.1,5.3,4], target:[.25,1.12,.02]
    },
    {
      kicker:'RESEARCH PRIORITIES', title:'What evidence should come next?',
      lead:'Xenotransplant studies can track rejection, infection, and sustained kidney function. Bioengineering studies can assess vascular integration, filtration, and tissue maturity.',
      note:'Both approaches can progress in parallel through xenotransplant trials and research on using human cells to repair donor organs.',
      concept:'bio', status:'NEXT STEP · FUNCTIONAL VALIDATION', cam:[4.4,8.5,8.4], target:[0,1,-.65]
    }
  ];
  const conceptData = {
    xeno:{
      label:'XENOTRANSPLANTATION', state:'GENE-EDITED PIG KIDNEY',
      description:'Uses a fully formed pig kidney. Genetic changes aim to reduce immune recognition and address incompatibilities between pig and human tissues.',
      pros:['Complete kidney anatomy from the start.','Potential for a more predictable organ supply.'],
      cons:['Risk of rejection and need for immunosuppression.','Infection monitoring and uncertain graft lifespan.']
    },
    bio:{
      label:'BIOENGINEERING', state:'HUMAN CELLS AND SCAFFOLD',
      description:'Uses human cells in organoids or on scaffolds to build or repair tissue. The long-term goal is a replacement with a blood supply, urine drainage, and stable function.',
      pros:['Control over cell types and tissue composition.','Potential to reduce cross-species incompatibilities.'],
      cons:['Incomplete vasculature, tissue maturation, and architecture.','Challenges in consistent production and lasting function.']
    }
  };
  if (!window.Cell3D) { fail('Three.js could not load. Keep the vendor folder next to this page.'); return; }
  const {THREE:T,OrbitControls}=Cell3D;
  const scene=new T.Scene(); scene.background=new T.Color(0x182029); scene.fog=new T.Fog(0x182029,19,38);
  let renderer;
  try { renderer=new T.WebGLRenderer({antialias:true,stencil:true,powerPreference:'high-performance'}); }
  catch { fail('WebGL could not start. Enable hardware acceleration to explore the 3D scene. You can still open the source notes.'); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2)); renderer.outputColorSpace=T.SRGBColorSpace; renderer.toneMapping=T.ACESFilmicToneMapping; renderer.toneMappingExposure=1.12;
  viewport.prepend(renderer.domElement); renderer.domElement.setAttribute('aria-hidden','true');
  const camera=new T.PerspectiveCamera(36,1,.1,100); camera.position.set(...steps[0].cam);
  const controls=new OrbitControls(camera,renderer.domElement); controls.enableDamping=true; controls.dampingFactor=.06; controls.enablePan=false; controls.minDistance=1.55; controls.maxDistance=21; controls.maxPolarAngle=Math.PI*.36; controls.target.set(...steps[0].target); controls.update();
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  scene.add(new T.HemisphereLight(0xd9e8e8,0x425354,1.25));
  const key=new T.DirectionalLight(0xffeee0,3.1); key.position.set(-3,9,7); scene.add(key);
  key.castShadow = true;
  Object.assign(key.shadow.camera, {left:-6,right:6,top:4,bottom:-4,near:.2,far:22});
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.mapSize.set(1024,1024);
  key.shadow.normalBias = .012;
  const fill=new T.DirectionalLight(0x91c9cb,1.5); fill.position.set(6,4,1); scene.add(fill);
  const rim=new T.DirectionalLight(0xffc9b9,1.8); rim.position.set(1,4,-7); scene.add(rim);

  const mat=(color,roughness=.62,metalness=0,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});
  const room=new T.Group(); scene.add(room);
  const floor=new T.Mesh(new T.PlaneGeometry(80,80),mat(0x25383a,.92)); floor.rotation.x=-Math.PI/2; floor.position.y=-.12; room.add(floor);
  const backWall=new T.Mesh(new T.PlaneGeometry(24,11),mat(0x263b3d,.95)); backWall.position.set(0,4,-5); room.add(backWall);
  const wallSeam=mat(0x49605f,.9); for(let i=0;i<6;i++){const line=new T.Mesh(new T.BoxGeometry(.018,8,.018),wallSeam);line.position.set(-8+i*3.2,3.2,-4.96);room.add(line);}
  // The patient lies along the x-axis. The surgical field faces upward.
  function box(width, height, depth, material, x, y, z) {
    const mesh = new T.Mesh(new T.BoxGeometry(width, height, depth), material);
    mesh.position.set(x, y, z);
    room.add(mesh);
    return mesh;
  }

  const ovalGeometry = new T.SphereGeometry(1, 40, 28);
  function oval(parent, material, position, scale) {
    const mesh = new T.Mesh(ovalGeometry, material);
    mesh.position.set(...position);
    mesh.scale.set(...scale);
    parent.add(mesh);
    return mesh;
  }

  const steel = mat(0x45595e, .4, .45);
  const pad = mat(0x23434c);
  box(9.9, .17, 2.85, steel, 0, .54, 0);
  box(9.65, .19, 2.72, pad, 0, .71, 0).receiveShadow = true;
  for (const side of [-1,1]) {
    oval(room,pad,[-1.46,.79,side*1.31],[1.75,.09,.35]).receiveShadow = true;
  }
  box(2.0, .66, 1.36, steel, .1, .2, 0);
  box(3.1, .14, 1.65, steel, .1, -.03, 0);

  const patient = new T.Group();
  room.add(patient);
  const skin = mat(0xbc8875, .74);
  const linen = mat(0xa1bfbd, .96);
  oval(patient, linen, [-3.77,.945,0], [.77,.15,.61]);

  // Load the posed, indexed human surface locally, including when opened from disk.
  function bytes(encoded) {
    return Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
  }
  const asset = window.patientSurface;
  const points = Float32Array.from(new Int16Array(bytes(asset.vertices).buffer), value => value / 5000);
  const triangles = new Uint16Array(bytes(asset.triangles).buffer);
  const bodyGeometry = new T.BufferGeometry();
  bodyGeometry.setAttribute('position', new T.BufferAttribute(points, 3));
  bodyGeometry.setAttribute('color', new T.BufferAttribute(bytes(asset.colors), 3, true));
  bodyGeometry.setIndex(new T.BufferAttribute(triangles, 1));
  bodyGeometry.computeVertexNormals();

  // Fade only the tissue over the kidneys. Chest, pelvis and extremities stay opaque.
  const bodyMaterial = mat(0xffffff,.71,0,{vertexColors:true,transparent:true,depthWrite:false});
  bodyMaterial.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 bodyPoint;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nbodyPoint = position;');
    shader.fragmentShader = 'varying vec3 bodyPoint;\n' + shader.fragmentShader.replace(
      '#include <color_fragment>', '#include <color_fragment>\nfloat renalDistance=length((bodyPoint.xz-vec2(-.68,0.0))/vec2(1.07,1.04)); diffuseColor.a *= mix(.06,1.,smoothstep(.64,1.00,renalDistance));');
  };
  // Only abdominal triangles enter the transparency pass. The face and limbs
  // use ordinary opaque depth testing, even when seen against the surgical cap.
  const solidIndices = [];
  const abdominalIndices = [];
  for (let i = 0; i < triangles.length; i += 3) {
    const face = [triangles[i], triangles[i + 1], triangles[i + 2]];
    const nearKidneys = face.some(index => {
      const dx = (points[index * 3] + .68) / 1.07;
      const dz = points[index * 3 + 2] / 1.04;
      return dx * dx + dz * dz < 1.25;
    });
    (nearKidneys ? abdominalIndices : solidIndices).push(...face);
  }
  bodyGeometry.setIndex([...solidIndices, ...abdominalIndices]);
  bodyGeometry.addGroup(0, solidIndices.length, 0);
  bodyGeometry.addGroup(solidIndices.length, abdominalIndices.length, 1);
  const solidSkin = mat(0xffffff, .71, 0, {vertexColors:true, side:T.DoubleSide});
  const body = new T.Mesh(bodyGeometry, [solidSkin, bodyMaterial]);
  body.renderOrder = 1;
  body.castShadow = true;
  patient.add(body);

  // Sample the fitted garment from heights baked with the posed mesh.
  const support = asset.clothSupport;
  const supportHeights = new Uint16Array(bytes(support.data).buffer);
  for(const side of [-1,1]) {
    const x=.045-.52*7.28, z=side*.49*.306;
    oval(patient,skin,[x,1.23+.445*1.32,z],[.057,.048,.085]);
    tube([[x,1.842,z-.06],[x+.011,1.856,z],[x,1.842,z+.06]],.004,mat(0x66463d),patient,'');
  }

  function drapeHeight(x,z){
    const u = T.MathUtils.clamp((x-support.x0)/support.step,0,support.nx-1.001);
    const v = T.MathUtils.clamp((z-support.z0)/support.step,0,support.nz-1.001);
    const i=Math.floor(u), j=Math.floor(v), k=i*support.nz+j;
    const blend=T.MathUtils.lerp;
    return blend(blend(supportHeights[k],supportHeights[k+support.nz],u-i),
      blend(supportHeights[k+1],supportHeights[k+support.nz+1],u-i),v-j)/10000;

  }

  const fieldX = -.10;
  const fieldZ = 0;
  const cloth = new T.BufferGeometry();
  const clothVertices = [];
  const clothIndices = [];
  // A single sheet spans the hip and thigh, including the former incision site.
  const rows = 184, columns = 88, corner = .26;
  for (let row = 0; row <= rows; row++) {
    const u = 2 * row / rows - 1;
    const x = -.23 + 2.30 * u;
    const inset = Math.max(0, 2.30 * Math.abs(u) - (2.30 - corner));
    const halfWidth = 1.10 - corner + Math.sqrt(Math.max(0, corner ** 2 - inset ** 2));
    for (let col = 0; col <= columns; col++) {
      const v = 2 * col / columns - 1;
      const z = halfWidth * v;
      const hem = Math.max(Math.abs(u), Math.abs(v)) ** 2;
      const fold = .008 * hem * (1 + Math.sin(8*x + 14*z + 1.6*Math.sin(2*x)));
      clothVertices.push(x, drapeHeight(x,z) + .009 + fold, z);
      if (row < rows && col < columns) {
        const i = row * (columns + 1) + col;
        clothIndices.push(i, i+1, i+columns+1, i+1, i+columns+2, i+columns+1);
      }
    }
  }
  cloth.setAttribute('position', new T.Float32BufferAttribute(clothVertices, 3));
  cloth.setIndex(clothIndices);
  cloth.computeVertexNormals();
  // Fade the fabric only over the renal region, like an anatomical overlay.
  const clothMaterial = mat(0x408d8d,.97,0,{side:T.DoubleSide,transparent:true,depthWrite:false});
  clothMaterial.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 clothPosition;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nclothPosition = position;');
    shader.fragmentShader = 'varying vec3 clothPosition;\n' + shader.fragmentShader.replace(
      '#include <color_fragment>', '#include <color_fragment>\nfloat d = length((clothPosition.xz-vec2(-0.69,0.0))/vec2(1.16,1.06)); diffuseColor.a *= mix(0.12,1.0,smoothstep(0.67,1.05,d));');
  };
  const drape = new T.Mesh(cloth,clothMaterial);
  drape.renderOrder=2;
  patient.add(drape);

  const windowGroup = new T.Group();
  windowGroup.position.set(fieldX,1.075,fieldZ);
  windowGroup.rotation.x = -Math.PI/2;
  patient.add(windowGroup);

  const kidneyGroup = new T.Group();
  kidneyGroup.position.set(1.04, -.47, .11);
  kidneyGroup.rotation.z = -.24;
  kidneyGroup.scale.setScalar(.32);
  windowGroup.add(kidneyGroup);

  // Round a closed kidney contour into a continuous surface, preserving the hilar notch.
  const outline = new T.Shape();
  outline.moveTo(.27, 1.11);
  outline.bezierCurveTo(-.16, 1.28, -.73, .99, -.88, .47);
  outline.bezierCurveTo(-1.10, -.11, -.77, -.97, -.27, -1.10);
  outline.bezierCurveTo(.17, -1.21, .63, -.89, .66, -.55);
  outline.bezierCurveTo(.70, -.27, .52, -.14, .32, -.09);
  outline.bezierCurveTo(.04, -.01, .12, .23, .32, .34);
  outline.bezierCurveTo(.58, .48, .69, .67, .56, .89);
  outline.bezierCurveTo(.51, 1.00, .39, 1.07, .27, 1.11);
  const contourCenter = -.25;
  const contour = outline.getSpacedPoints(192).slice(0, -1).map(point => ({
    angle: Math.atan2(point.y, point.x - contourCenter),
    radius: Math.hypot(point.x - contourCenter, point.y)
  })).sort((a, b) => a.angle - b.angle);
  const first = contour[0];
  const last = contour[contour.length - 1];
  contour.unshift({ angle: last.angle - 2 * Math.PI, radius: last.radius });
  contour.push({ angle: first.angle + 2 * Math.PI, radius: first.radius });

  const kidneyGeo = new T.SphereGeometry(1, 112, 72);
  const positions = kidneyGeo.attributes.position;
  const colors = [];
  const tint = new T.Color();
  for (let i = 0; i < positions.count; i++) {
    const z = positions.getZ(i);
    const angle = Math.atan2(positions.getY(i), positions.getX(i));
    const next = contour.findIndex(point => point.angle >= angle);
    const a = contour[next - 1];
    const b = contour[next];
    const radius = T.MathUtils.lerp(a.radius, b.radius, (angle - a.angle) / (b.angle - a.angle));
    const x = contourCenter + positions.getX(i) * radius + .055 * z;
    const y = positions.getY(i) * radius;
    const grain = .018 * Math.sin(x * 51 + y * 35 + z * 17) * Math.sin(y * 69 - z * 31);
    const thickness = .48 - .12 * Math.exp(-((x - .28) ** 2 + y * y) / .10);
    positions.setXYZ(i, x, y, z * (thickness + grain));
    const shade = .88 + .10 * Math.sin(y * 2.7 - x * 1.8) + grain;
    tint.setRGB(shade, shade * .97, shade * .95);
    colors.push(tint.r, tint.g, tint.b);
  }
  kidneyGeo.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  kidneyGeo.computeVertexNormals();
  const pigMaterial = new T.MeshPhysicalMaterial({
    color: 0x9e393f, vertexColors: true, roughness: .42, clearcoat: .32, clearcoatRoughness: .38
  });
  const humanMaterial = new T.MeshPhysicalMaterial({
    color: 0x477975, vertexColors: true, roughness: .52, clearcoat: .20
  });
  const kidney = new T.Mesh(kidneyGeo, pigMaterial);
  kidney.userData.part = 'kidney';
  kidneyGroup.add(kidney);

  function tube(points, radius, material, parent, part) {
    const curve = new T.CatmullRomCurve3(points.map(point => new T.Vector3(...point)));
    const mesh = new T.Mesh(new T.TubeGeometry(curve, 32, radius, 12, false), material);
    mesh.userData.part = part;
    parent.add(mesh);
    return mesh;
  }

  const arteryMat = mat(0xc95649, .44);
  const veinMat = mat(0x537c99, .48);
  const ureterMat = mat(0xe2cfa7, .64);
  const aorta = tube([[.18,.12,.10],[.43,.15,.14],[.91,.35,.13],[1.58,.55,.02]], .085, arteryMat, kidneyGroup, 'artery');
  const vein = tube([[.17,.01,.03],[.49,.00,.09],[1.00,.11,.08],[1.65,.23,-.02]], .103, veinMat, kidneyGroup, 'vein');
  const ureter = tube([[.22,-.10,.09],[.49,-.24,.12],[.84,-.58,.13],[1.03,-1.22,.06]], .058, ureterMat, kidneyGroup, 'ureter');
  // Reserve the projected kidney silhouettes so contextual anatomy cannot veil them.
  for (const material of [pigMaterial,humanMaterial]) {
    material.stencilWrite=true;
    material.stencilRef=1;
    material.stencilZPass=T.ReplaceStencilOp;
  }
  const nativeMaterial = pigMaterial.clone();
  nativeMaterial.color.setHex(0x8d4145);

  function addNativeKidney(side, x, lateral) {
    const right = side === 'right';
    const group = right ? kidneyGroup : new T.Group();
    group.position.set(x, lateral, .12);
    // +x in the patient points toward the feet; the upper poles lean toward the midline.
    group.rotation.set(.08, right ? -.12 : .12, Math.PI / 2 + (right ? -.19 : .19), 'ZYX');
    group.scale.set(right ? .33 : -.33, .33, .33);
    const body = right ? kidney : new T.Mesh(kidneyGeo, nativeMaterial);
    body.userData.part = side;
    group.add(body);
    windowGroup.add(group);
    return { body, group };
  }

  const rightKidney = addNativeKidney('right', -.47, -.55);
  const leftKidney = addNativeKidney('left', -.68, .55);
  const neighbors = new T.Group();
  windowGroup.add(neighbors);
  const ghost = new T.ShaderMaterial({
    transparent:true, depthWrite:false, stencilWrite:true, stencilWriteMask:0,
    stencilRef:1, stencilFunc:T.NotEqualStencilFunc,
    vertexShader:`varying vec3 surfaceNormal, sight;
      void main(){vec4 eye=modelViewMatrix*vec4(position,1.);
        sight=-eye.xyz;surfaceNormal=normalMatrix*normal;gl_Position=projectionMatrix*eye;}`,
    fragmentShader:`varying vec3 surfaceNormal,sight;
      void main(){float rim=1.-abs(dot(normalize(surfaceNormal),normalize(sight)));
        gl_FragColor=vec4(vec3(.78),.048+.36*pow(rim,2.8));}`
  });
  // Field coordinates run toward the feet, patient left, and anteriorly.
  function visceralSurface(name, profiles) {
    const centers = new T.CatmullRomCurve3(profiles.map(p=>new T.Vector3(...p.slice(0,3))));
    const widths = new T.CatmullRomCurve3(profiles.map((p,i)=>new T.Vector3(i,p[3],p[4])));
    const vertices=[], indices=[];
    for(let i=0;i<=32;i++){
      const center=centers.getPoint(i/32), width=widths.getPoint(i/32);
      for(let j=0;j<48;j++){
        const angle=j*Math.PI/24;
        vertices.push(center.x,center.y+Math.cos(angle)*width.y,center.z+Math.sin(angle)*width.z);
        if(i<32){const a=i*48+j,b=i*48+(j+1)%48;indices.push(a,b,b+48,a,b+48,a+48);}
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(indices);geo.computeVertexNormals();
    const organ=new T.Mesh(geo,ghost);organ.name=name;neighbors.add(organ);
  }
  visceralSurface('Liver',[[-1.74,-.34,.32,.01,.01],[-1.57,-.30,.36,.59,.18],
    [-1.35,-.38,.39,.53,.23],[-1.02,-.55,.35,.34,.16],[-.74,-.67,.31,.03,.02]]);
  visceralSurface('Stomach',[[-1.66,.40,.42,.02,.02],[-1.46,.48,.43,.25,.16],
    [-1.21,.45,.45,.29,.17],[-1.04,.32,.44,.18,.11],[-.99,.08,.41,.05,.05]]);
  visceralSurface('Spleen',[[-1.52,.68,.25,.01,.01],[-1.35,.75,.26,.15,.14],
    [-1.08,.79,.24,.15,.13],[-.84,.76,.20,.025,.025]]);
  for(const [start,side] of [[-.47,-1],[-.68,1]]){
    visceralSurface('Adrenal gland',[[start-.52,side*.41,.21,.01,.01],
      [start-.42,side*.43,.23,.105,.066],[start-.31,side*.38,.22,.085,.053],
      [start-.24,side*.31,.20,.012,.015]]);
  }
  const pancreas=tube([[-.76,-.24,.34],[-.88,-.12,.37],[-.91,.20,.37],[-1.02,.47,.35],[-1.15,.68,.30]],
    .080,ghost,neighbors,'');pancreas.name='Pancreas';
  tube([[-.99,.08,.41],[-1.01,-.19,.40],[-.86,-.32,.34],[-.59,-.30,.32],[-.53,-.08,.32],[-.66,.14,.33]],
    .058,ghost,neighbors,'').name='Duodenum';
  tube([[.72,-.65,.28],[.08,-.72,.30],[-.58,-.76,.34],[-.75,-.66,.40],
    [-.48,-.38,.47],[-.33,.08,.46],[-.53,.50,.43],[-.92,.72,.37],[-.31,.76,.33],[.65,.68,.27]],
    .086,ghost,neighbors,'').name='Colon';
  tube([[-.66,.14,.33],[-.38,.31,.35],[-.20,.53,.36],[-.04,.42,.37],[-.19,.19,.34],
    [-.06,.05,.35],[.15,.21,.39],[.23,.45,.35],[.41,.39,.32],[.32,.12,.32],[.47,-.14,.31]],
    .058,ghost,neighbors,'').name='Small intestine';
  const contextControl=$('context-organs');
  contextControl.addEventListener('change',()=>{neighbors.visible=contextControl.checked;});
  windowGroup.updateWorldMatrix(true, true);

  function pointInField(group, ...point) {
    return windowGroup.worldToLocal(group.localToWorld(new T.Vector3(...point))).toArray();
  }

  // In the cutaway, show both renal branches reaching the central vessels
  // and each ureter turning toward the pelvis.
  for (const { group } of [leftKidney]) {
    const entry = pointInField(group, .24, .1, .15);
    const exit = pointInField(group, .22, -.06, .22);
    const outlet = pointInField(group, .23, -.18, .12);
    tube([entry, [entry[0] + .04, entry[1] * .48, .15], [entry[0] + .03, .065, .12]],
      .023, arteryMat, windowGroup, '');
    tube([exit, [exit[0] + .07, exit[1] * .55, .19], [exit[0] + .12, -.055, .16]],
      .03, veinMat, windowGroup, '');
    tube([outlet, [outlet[0] + .31, outlet[1] * .65, .11], [.40, outlet[1] * .6, .08],
      [1.14, outlet[1] * .24, .07]], .016, ureterMat, windowGroup, '');
  }
  tube([[-1.32,.065,.12],[-.55,.065,.12],[.3,.065,.12],[.82,.13,.09]],
    .05, arteryMat, windowGroup, '');
  tube([[-1.35,-.055,.16],[-.50,-.055,.16],[.29,-.055,.14],[.83,-.13,.11]],
    .062, veinMat, windowGroup, '');

  // Bioengineering visualization: a delicate scaffold lattice and human-cell highlights.
  const scaffold=new T.Group();kidneyGroup.add(scaffold);
  const scaffoldMaterial=new T.LineBasicMaterial({color:0x80e0c7,transparent:true,opacity:.66});
  for(let j=-4;j<=4;j++){const y=j*.18;const half=.65*Math.sqrt(Math.max(.05,1-(y/1.02)**2));const pts=[];for(let k=0;k<=22;k++){const x=-half+2*half*k/22;const z=.48+.075*Math.sin(k*.55+j*.7);pts.push(new T.Vector3(x,y,z));}scaffold.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),scaffoldMaterial));}
  for(let j=-4;j<=4;j++){const x=j*.15;const half=1.0*Math.sqrt(Math.max(.05,1-(x/.79)**2));const pts=[];for(let k=0;k<=20;k++){const y=-half+2*half*k/20;pts.push(new T.Vector3(x,y,.5+.07*Math.sin(k*.45+j)));}scaffold.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),scaffoldMaterial));}
  const humanCells=new T.Group();kidneyGroup.add(humanCells);
  const cellGeo=new T.SphereGeometry(.035,10,8);const cellMat=new T.MeshStandardMaterial({color:0xb3f0d9,emissive:0x33856b,emissiveIntensity:.42,roughness:.3});
  for(let i=0;i<34;i++){const angle=i*2.399,rad=.18+Math.sqrt(i/34)*.52;const dot=new T.Mesh(cellGeo,cellMat);dot.position.set(Math.cos(angle)*rad,Math.sin(angle)*rad*1.36,.57+.055*Math.sin(i*1.7));humanCells.add(dot);}
  const geneMarks=new T.Group();kidneyGroup.add(geneMarks);
  for(let i=0;i<4;i++){const g=new T.Mesh(new T.SphereGeometry(.047,12,10),mat(0x97ead1,.32,.06,{emissive:0x1c614d,emissiveIntensity:.55}));g.position.set(.62+i*.07,.67-i*.16,.50);geneMarks.add(g);}

  // Illustrative immune particles are contained around the xenograft; they are not kinetics.
  const antibodies=new T.Group();kidneyGroup.add(antibodies);const immuneMat=new T.MeshStandardMaterial({color:0xe0be83,emissive:0x8b5934,emissiveIntensity:.18,roughness:.4});
  const immuneBeads=[];for(let i=0;i<12;i++){const bead=new T.Mesh(new T.SphereGeometry(.055,12,10),immuneMat);const a=i*2.4;bead.position.set(Math.cos(a)*(.98+(i%3)*.11),Math.sin(a)*1.27,.48+Math.sin(i*1.4)*.15);bead.userData.phase=i*.7;antibodies.add(bead);immuneBeads.push(bead);}


  // Architecture is concentrated behind the table and below its sightline.
  const enamel = mat(0x778188, .33, .48);
  const graphite = mat(0x263a47, .42, .54);
  const floorInset = mat(0x394048, .51, .30);
  const junction = mat(0x77959d, .36, .52);
  const aqua = new T.MeshStandardMaterial({
    color:0xb4d2dc, emissive:0x76a7bd, emissiveIntensity:.70, roughness:.4
  });
  const diffuser = new T.MeshStandardMaterial({
    color:0xe2eff1, emissive:0xd5f1fc, emissiveIntensity:1.2
  });
  // Flush floor panels and inset guidance lights surround the mobile table.
  for (let lane = -2; lane <= 2; lane++) {
    for (let tile = -3; tile <= 3; tile++) {
      box(2.16,.022,1.76,floorInset,tile*2.18,-.103,lane*1.78);
    }
  }
  for (const z of [-2.05,2.05]) {
    for (const x of [-4.2,-2.8,-1.4,0,1.4,2.8,4.2]) {
      box(1.26,.012,.035,aqua,x,-.082,z);
    }
  }
  // Modular equipment wall with recessed light channels and return-air grilles.
  for(let i=-3;i<=3;i++) {
    const x=i*2.4;
    box(2.35,3.45,.16,enamel,x,1.68,-4.86);
    box(2.34,.13,.19,graphite,x,.14,-4.72);
    box(2.22,.038,.038,aqua,x,3.23,-4.75);
    for(let slot=0;slot<5;slot++) {
      box(1.26,.023,.03,graphite,x,.45+slot*.075,-4.76);
    }
  }

  // Enamelled triangular supports and panelled service bays echo the reference room.
  const ochre = mat(0xde9d23,.39,.40);
  const gunmetal = mat(0x363e46,.34,.67);
  const rubber = mat(0x20252a,.84);
  function brace(start,end,width,depth,material) {
    const a=new T.Vector3(...start), b=new T.Vector3(...end);
    const beam=new T.Mesh(new T.BoxGeometry(width,a.distanceTo(b),depth),material);
    beam.position.copy(a).lerp(b,.5);
    beam.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());
    beam.castShadow=true;
    room.add(beam);
    return beam;
  }
  for (const x of [-6.6,-3.1,1.0,5.6]) {
    const lower=[x,.08,-4.44], upper=[x+.92,4.16,-4.27];
    brace(lower,upper,.51,.49,gunmetal);
    brace([x,.18,-4.165],[x+.88,4.05,-4.01],.285,.055,ochre);
    box(.85,.15,.77,rubber,x,.04,-4.4);
    brace(upper,[x+1.06,4.85,-2.5],.47,.42,gunmetal);
    for(const y of [.40,1.38,2.48,3.60]){
      const t=y/4.16;
      for(const offset of [-.096,.096])
        oval(room,steel,[x+.92*t+offset,y,-4.12+.16*t],[.026,.026,.014]);
    }
  }

  // A mobile imaging arm parks beyond the foot of the bed, open toward the patient.
  const gantryCenter=new T.Vector3(5.15,1.89,-.23);
  const curve=[];
  for(let i=0;i<=48;i++){
    const angle=(-116+232*i/48)*Math.PI/180;
    curve.push(new T.Vector3(gantryCenter.x+.44*Math.cos(angle),
      gantryCenter.y+1.47*Math.sin(angle),gantryCenter.z-1.54*Math.cos(angle)));
  }
  const gantryPath=new T.CatmullRomCurve3(curve);
  const hoop=new T.Mesh(new T.TubeGeometry(gantryPath,80,.19,12,false),gunmetal);
  hoop.castShadow=true; room.add(hoop);
  for(const point of [curve[0],curve[curve.length-1]]){
    box(.75,.29,.58,enamel,point.x,point.y,point.z);
    box(.65,.043,.48,graphite,point.x,point.y-.16,point.z);
  }
  box(.78,.29,1.49,graphite,5.55,.12,-1.64);
  brace([5.55,.25,-1.64],[5.62,1.88,-1.73],.39,.37,enamel);
  box(.19,.58,.045,ochre,5.63,1.15,-1.53);

  // Project the existing planning graphic onto a transparent bedside display.
  function glassConsole(texture){
    const frame=new T.Group();
    frame.position.set(-1.8,2.34,-1.85);
    frame.rotation.set(-.12,.24,0);
    room.add(frame);
    const glass=new T.Mesh(new T.BoxGeometry(2.14,1.06,.034),
      new T.MeshPhysicalMaterial({color:0x466477,transparent:true,opacity:.34,
        roughness:.16,metalness:.15,depthWrite:false}));
    frame.add(glass);
    const readout=new T.Mesh(new T.PlaneGeometry(1.92,.70),
      new T.MeshBasicMaterial({map:texture,blending:T.AdditiveBlending,
        transparent:true,opacity:.82,depthWrite:false,toneMapped:false}));
    readout.position.z=.021;
    readout.renderOrder=4; frame.add(readout);
    for(const y of [-.54,.54]){
      const rim=new T.Mesh(new T.BoxGeometry(2.18,.044,.065),junction);
      rim.position.y=y;frame.add(rim);
    }
    brace([-2.35,.60,-1.65],[-2.21,1.85,-1.77],.095,.085,graphite);
    box(.55,.11,.43,graphite,-2.35,.63,-1.65);
  }

  // Ceiling service bridge and jointed pendant carrying outlets and infusion pumps.
  box(6.0,.20,.34,enamel,-.5,5.22,-3.47);
  box(5.68,.045,.20,diffuser,-.5,5.10,-3.47);
  tube([[-3.2,5.2,-3.47],[-3.2,4.83,-3.47],[-4.06,4.82,-2.86]],
    .115,junction,room,'');
  box(.25,1.48,.25,enamel,-4.06,4.10,-2.86);
  box(.91,1.32,.66,graphite,-4.06,2.81,-2.86);
  for(let i=0;i<3;i++) {
    const y=2.39+i*.38;
    box(.85,.31,.11,enamel,-4.06,y,-2.47);
    box(.37,.13,.025,aqua,-4.18,y+.015,-2.404);
    oval(room,graphite,[-3.80,y,-2.394],[.067,.067,.032]);
  }
  tube([[-4.31,2.19,-2.61],[-4.37,1.28,-2.55],[-4.60,.87,-2.12],
    [-4.63,1.02,-1.59]],.028,graphite,room,'');

  // A wall-mounted planning console shows schematic renal images alongside telemetry.
  const planning = document.createElement('canvas');
  planning.width=768; planning.height=280;
  const display=planning.getContext('2d');
  display.fillStyle='#102733'; display.fillRect(0,0,768,280);
  display.fillStyle='#bce7ea'; display.font='20px monospace';
  display.fillText('RENAL ANATOMY',24,35);
  display.font='13px monospace'; display.fillText('TEACHING MODEL',586,35);
  display.strokeStyle='#294653'; display.lineWidth=1;
  for(let x=24;x<740;x+=28){display.beginPath();display.moveTo(x,58);display.lineTo(x,253);display.stroke();}
  for(let y=58;y<260;y+=28){display.beginPath();display.moveTo(24,y);display.lineTo(740,y);display.stroke();}
  for(let view=0;view<3;view++){
    display.save();display.translate(140+view*244,153);
    display.strokeStyle='#547581';display.lineWidth=2;
    display.beginPath();display.ellipse(0,0,91,61,0,0,Math.PI*2);display.stroke();
    for(const side of [-1,1]){
      display.save();display.scale(side,1);display.translate(40,view*3);
      display.beginPath();display.moveTo(-8,-20);
      display.bezierCurveTo(14,-35,30,-10,21,12);
      display.bezierCurveTo(13,31,-12,25,-11,10);
      display.bezierCurveTo(4,3,2,-7,-8,-12);display.closePath();
      display.fillStyle='#568b92';display.fill();display.strokeStyle='#a4d8d6';display.stroke();display.restore();
    }
    display.restore();
  }
  const planTexture=new T.CanvasTexture(planning);
  planTexture.colorSpace=T.SRGBColorSpace;
  glassConsole(planTexture);
  box(3.71,1.43,.14,graphite,-.45,2.23,-4.62);
  const panel=new T.Mesh(new T.PlaneGeometry(3.54,1.29),
    new T.MeshBasicMaterial({map:planTexture,toneMapped:false}));
  panel.position.set(-.45,2.23,-4.54);room.add(panel);

  // Operating-room objects make the anatomy feel situated in a procedure, without showing surgical detail.
  // Stainless instrument trolley and a wall service rail behind the table.
  box(2.12,.07,.82,steel,2.9,1.47,-3.15);
  box(2.02,.055,.74,pad,2.9,.68,-3.15);
  for (const x of [1.98,3.82]) for (const z of [-3.45,-2.85]) {
    box(.045,1.38,.045,steel,x,.72,z);
    oval(room,pad,[x,.04,z],[.09,.09,.055]);
  }
  box(8,.17,.09,steel,0,2.26,-4.91);
  for (const x of [-3,-2.76,-.4,-.16,2.5,2.74]) box(.15,.12,.08,linen,x,2.26,-4.83);
  const lampGroup=new T.Group();lampGroup.position.set(2.8,4.5,-2.1);lampGroup.rotation.x=1.15;room.add(lampGroup);
  const lampHousing=new T.Mesh(new T.CylinderGeometry(1.12,1.34,.36,48),mat(0xc9d1cb,.36,.52));lampHousing.rotation.x=Math.PI/2;lampGroup.add(lampHousing);
  const lampFace=new T.Mesh(new T.CircleGeometry(1.12,48),new T.MeshStandardMaterial({color:0xf4f0df,emissive:0xe5dcc5,emissiveIntensity:.7,roughness:.4}));lampFace.position.z=.2;lampGroup.add(lampFace);
  const lampRings=new T.Group();lampGroup.add(lampRings);for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const bulb=new T.Mesh(new T.SphereGeometry(.055,10,8),new T.MeshBasicMaterial({color:0xfff3cb}));bulb.position.set(Math.cos(a)*.82,Math.sin(a)*.82,.24);lampRings.add(bulb);}
  for(let pod=0;pod<5;pod++){
    const angle=pod*2*Math.PI/5;
    const x=.55*Math.cos(angle), y=.55*Math.sin(angle);
    const bezel=new T.Mesh(new T.TorusGeometry(.24,.044,10,32),graphite);
    bezel.position.set(x,y,.23);lampGroup.add(bezel);
    for(let emitter=0;emitter<6;emitter++){
      const phi=emitter*Math.PI/3;
      oval(lampGroup,diffuser,[x+.12*Math.cos(phi),y+.12*Math.sin(phi),.255],[.048,.048,.02]);
    }
  }
  const lampArm=tube([[4.5,6.9,-2.5],[4.5,5.5,-2.5],[2.8,4.6,-2.1]],.065,mat(0xaebcba,.32,.6),room,'');
  const monitor=new T.Group();monitor.position.set(-5.3,3.35,-1.15);room.add(monitor);
  const monitorBody=new T.Mesh(new T.BoxGeometry(1.75,1.3,.17),mat(0x263638,.3,.45));monitor.add(monitorBody);
  const monitorScreen=new T.Mesh(new T.PlaneGeometry(1.55,1.1),new T.MeshBasicMaterial({map:createMonitorTexture(),toneMapped:false}));monitorScreen.position.z=.091;monitor.add(monitorScreen);
  tube([[-5.1,2.7,-1.12],[-5.1,2.25,-.65],[-4.75,1.8,-.4]],.035,mat(0x70817f,.3,.6),room,'');
  const screenGlow=new T.PointLight(0x6bdbc0,1.5,4);screenGlow.position.set(-5,3.3,.2);scene.add(screenGlow);

  function createMonitorTexture(){const c=document.createElement('canvas');c.width=512;c.height=320;const x=c.getContext('2d');x.fillStyle='#14292a';x.fillRect(0,0,512,320);x.strokeStyle='#385857';x.lineWidth=1;for(let i=1;i<5;i++){x.beginPath();x.moveTo(0,i*64);x.lineTo(512,i*64);x.stroke();}x.strokeStyle='#8dd5bf';x.lineWidth=3;x.beginPath();x.moveTo(0,171);for(let i=0;i<512;i+=8){const y=166+Math.sin(i*.035)*7+(i>160&&i<208?Math.sin((i-160)*.25)*31:0);x.lineTo(i,y);}x.stroke();x.fillStyle='#b9d1ca';x.font='17px monospace';x.fillText('RENAL PERFUSION',24,32);x.fillStyle='#e0be83';x.fillText('eGFR  /  MONITORING',24,290);return new T.CanvasTexture(c);}

  room.updateMatrixWorld(true);
  const organPoint = (x, y, z) => kidneyGroup.localToWorld(new T.Vector3(x, y, z));
  const anchorVectors = {
    right: rightKidney.group.localToWorld(new T.Vector3(-.44, .24, .40)),
    left: leftKidney.group.localToWorld(new T.Vector3(-.44, .24, .40)),
    kidney: organPoint(-.44, .4, .40),
    artery: organPoint(1.1, .43, .16),
    vein: organPoint(1.22, .14, .11),
    ureter: organPoint(.86, -.75, .15),
    immune: organPoint(.74, .82, .55),
    cells: organPoint(-.40, .55, .56)
  };
  const labelElements={};
  const labelSpecs={left:['LEFT KIDNEY','#e99282'],right:['RIGHT KIDNEY','#e99282'],kidney:['RIGHT RENAL TISSUE','#e99282'],artery:['RENAL ARTERY','#db7669'],vein:['RENAL VEIN','#8bb1d0'],ureter:['URETER','#e0be83'],immune:['IMMUNE RECOGNITION','#e0be83'],cells:['HUMAN CELLS','#8ccdbb']};
  for(const [key,[text,color]] of Object.entries(labelSpecs)){const el=document.createElement('span');el.className='scene-label';el.textContent=text;el.style.setProperty('--tag',color);labelsRoot.append(el);labelElements[key]=el;}

  const selectable=[]; // Keep the interaction registry explicit for reliable selection.
  kidney.userData.part='right'; aorta.userData.part='artery';vein.userData.part='vein';ureter.userData.part='ureter';
  selectable.push(rightKidney.body, leftKidney.body);
  const raycaster=new T.Raycaster(),pointer=new T.Vector2();let pointerDown=null;
  let selectedPart = null;
  const modeNodes={scaffold,humanCells,geneMarks,antibodies};let showOverlay=false;let currentConcept='xeno';let currentStep=0;let transition=null;let paused=reducedMotion.matches;
  function fail(message){loading.hidden=false;loading.classList.add('error');loading.textContent=message;document.querySelectorAll('.view-tools button').forEach(b=>b.disabled=true);}
  function setConcept(name){currentConcept=name;document.querySelectorAll('[data-concept]').forEach(b=>{const selected=b.dataset.concept===name;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected));});const data=conceptData[name];const copy=$('concept-copy');copy.dataset.mode=name;document.querySelector('.concept-label').textContent=data.label;document.querySelector('.concept-state').textContent=data.state;$('concept-description').textContent=data.description;$('advantages').replaceChildren(...data.pros.map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));$('limitations').replaceChildren(...data.cons.map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));kidney.material=name==='xeno'?pigMaterial:humanMaterial;modeNodes.scaffold.visible=showOverlay&&name==='bio';modeNodes.humanCells.visible=showOverlay&&name==='bio';modeNodes.geneMarks.visible=showOverlay&&name==='xeno';modeNodes.antibodies.visible=showOverlay&&name==='xeno';$('scene-status-text').textContent=name==='xeno'?'APPROACH A · GENE-EDITED PIG KIDNEY':'APPROACH B · HUMAN CELLS AND SCAFFOLD';}
  const caseOutcomes = {
    0: 'The transplanted kidney began working immediately. Blood creatinine fell and the patient was able to stop dialysis.',
    8: 'The patient developed T-cell–mediated rejection. Intensified immunosuppression reversed the episode. The right kidney is highlighted here to illustrate the immune response.',
    52: 'The patient died suddenly from cardiac causes while the kidney was still functioning. Autopsy found severe coronary disease and no evident graft rejection. Follow-up ended before long-term graft survival could be assessed.'
  };
  function showCaseDay(day) {
    $('case-outcome').textContent = caseOutcomes[day];
    document.querySelectorAll('[data-case-day]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.caseDay === day));
    });
    // A tissue highlight represents cellular rejection without depicting antibodies as T cells.
    antibodies.visible = false;
    pigMaterial.emissive.setHex(day === '8' ? 0x611c0c : 0x000000);
  }
  document.querySelectorAll('[data-case-day]').forEach(button => {
    button.addEventListener('click', () => showCaseDay(button.dataset.caseDay));
  });
  function setStep(index,immediate=false){currentStep=Math.max(0,Math.min(steps.length-1,index));const data=steps[currentStep];document.body.dataset.chapter=currentStep===0?'shortage':currentStep===1?'history':'anatomy';selectedPart=null;document.querySelectorAll('[data-part]').forEach(button=>button.classList.remove('selected'));$('chapter-counter').innerHTML=`${String(currentStep+1).padStart(2,'0')} <i>/</i> ${String(steps.length).padStart(2,'0')}`;$('step-index').textContent=`${String(currentStep+1).padStart(2,'0')} — ${String(steps.length).padStart(2,'0')}`;$('section-kicker').textContent=data.kicker;$('panel-title').textContent=data.title;$('panel-lead').textContent=data.lead;$('clinical-note').querySelector('p').textContent=data.note;$('shortage-visual').hidden=currentStep!==0;document.querySelector('.concept-switch').hidden=currentStep===0||currentStep===1;document.querySelector('.concept-copy').hidden=currentStep===0||currentStep===1;document.querySelector('.anatomy-picker').hidden=currentStep===0||currentStep===1;$('hero-title').innerHTML=currentStep===0?'The donor organ shortage':currentStep===1?'The road to kidney trials':currentStep===2?'Kidney replacement<br><em>Two approaches</em>':currentStep===3?'Xenotransplantation':currentStep===4?'Bioengineering':currentStep===5?'Comparing the approaches':'Research priorities';$('hero-deck').textContent=currentStep===0?'What would make a new source of kidneys safe enough for patients waiting for a transplant?':currentStep===2?'Which approach could expand the organ supply while providing safe, lasting kidney function?':data.lead;document.querySelectorAll('.chapter').forEach(b=>b.classList.toggle('active',Number(b.dataset.step)===currentStep));showOverlay=currentStep>=3;setConcept(data.concept);
    $('history-timeline').hidden = currentStep !== 1;
    $('history-guide').hidden = currentStep !== 1;
    $('xeno-process').hidden = currentStep !== 3;
    $('xeno-case').hidden = currentStep !== 3;
    pigMaterial.emissive.setHex(0x000000);
    if (currentStep === 3) showCaseDay('0');
    $('scene-status-text').textContent=data.status;const target=new T.Vector3(...data.target),position=new T.Vector3(...data.cam);if(immediate||reducedMotion.matches){controls.target.copy(target);camera.position.copy(position);camera.lookAt(target);controls.update();transition=null;}else transition={fromPos:camera.position.clone(),toPos:position,fromTarget:controls.target.clone(),toTarget:target,start:performance.now(),duration:850};}
  document.querySelectorAll('.chapter').forEach(b=>b.addEventListener('click',()=>{setStep(Number(b.dataset.step));if(innerWidth<=760){document.body.classList.remove('nav-open');document.body.classList.add('panel-open');syncPanelButtons();}}));
  document.querySelectorAll('[data-concept]').forEach(button => button.addEventListener('click', () => {
    setStep(button.dataset.concept === 'xeno' ? 3 : 4);
  }));
  $('show-kidneys').addEventListener('click', () => {
    setStep(2);
    const target = new T.Vector3(-.65, 1.17, -.16);
    const position = new T.Vector3(.30, 4.77, 1.65);
    if (reducedMotion.matches) {
      camera.position.copy(position);
      controls.target.copy(target);
      controls.update();
      return;
    }
    transition = {
      fromPos: camera.position.clone(), toPos: position,
      fromTarget: controls.target.clone(), toTarget: target,
      start: performance.now(), duration: 700
    };
  });
  $('zoom-in').addEventListener('click',()=>{camera.position.lerp(controls.target,.11);});$('zoom-out').addEventListener('click',()=>{camera.position.lerp(controls.target,-.12);});
  $('reset-view').addEventListener('click',()=>setStep(currentStep));$('pause-motion').addEventListener('click',()=>{paused=!paused;$('pause-motion').setAttribute('aria-pressed',String(paused));$('pause-motion').textContent=paused?'▶':'Ⅱ';$('pause-motion').setAttribute('aria-label',paused?'Resume animation':'Pause animation');});
  $('fullscreen').addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  });
  function syncPanelButtons(){
    const mobile=innerWidth<=760;
    const navOpen=mobile?document.body.classList.contains('nav-open'):!document.body.classList.contains('nav-collapsed');
    const panelOpen=mobile?document.body.classList.contains('panel-open'):!document.body.classList.contains('panel-collapsed');
    const navButton=$('nav-toggle'),panelButton=$('insight-toggle');
    navButton.setAttribute('aria-expanded',String(navOpen));
    navButton.setAttribute('aria-label',navOpen?'Collapse chapter menu':'Show chapter menu');
    navButton.title=navOpen?'Collapse chapter menu':'Show chapter menu';
    panelButton.setAttribute('aria-expanded',String(panelOpen));
    panelButton.setAttribute('aria-label',panelOpen?'Collapse information panel':'Show information panel');
    panelButton.title=panelOpen?'Collapse information panel':'Show information panel';
  }
  $('nav-toggle').addEventListener('click',()=>{
    const mobile=innerWidth<=760;
    document.body.classList.toggle(mobile?'nav-open':'nav-collapsed');
    syncPanelButtons();
  });
  $('insight-toggle').addEventListener('click',()=>{
    const mobile=innerWidth<=760;
    document.body.classList.toggle(mobile?'panel-open':'panel-collapsed');
    syncPanelButtons();
  });
  window.addEventListener('resize',syncPanelButtons);
  syncPanelButtons();
  $('sources-open').addEventListener('click',()=> $('sources-dialog').showModal());$('references-open').addEventListener('click',()=> $('sources-dialog').showModal());$('sources-close').addEventListener('click',()=> $('sources-dialog').close());$('sources-dialog').addEventListener('click',e=>{if(e.target===$('sources-dialog'))$('sources-dialog').close();});
  document.querySelectorAll('[data-part]').forEach(button=>button.addEventListener('click',()=>focusPart(button.dataset.part)));
  function focusPart(part){const native = part === 'left' || part === 'right';
    if (!native && !showOverlay) setStep(3, true);
    const p=anchorVectors[part];if(!p)return;selectedPart=part;document.querySelectorAll('[data-part]').forEach(b=>b.classList.toggle('selected',b.dataset.part===part));const target=p.clone();let direction=camera.position.clone().sub(controls.target).normalize();let dist=part==='kidney'?2.05:2.35;transition={fromPos:camera.position.clone(),toPos:target.clone().addScaledVector(direction,dist),fromTarget:controls.target.clone(),toTarget:target,start:performance.now(),duration:650};}
  document.addEventListener('keydown',e=>{if($('sources-dialog').open)return;if(e.key==='ArrowRight'){setStep(currentStep+1);e.preventDefault();}if(e.key==='ArrowLeft'){setStep(currentStep-1);e.preventDefault();}if(e.key.toLowerCase()==='f'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();$('fullscreen').click();}});
  viewport.addEventListener('pointerdown',e=>{pointerDown={x:e.clientX,y:e.clientY};});viewport.addEventListener('pointerup',e=>{if(!pointerDown||Math.hypot(e.clientX-pointerDown.x,e.clientY-pointerDown.y)>6){pointerDown=null;return;}pointerDown=null;const rect=renderer.domElement.getBoundingClientRect();pointer.x=((e.clientX-rect.left)/rect.width)*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(showOverlay ? [...selectable, kidney, aorta, vein, ureter] : selectable,false)[0];if(hit?.object.userData.part)focusPart(hit.object.userData.part);});
  function resize(){const r=viewport.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.fov=T.MathUtils.radToDeg(2*Math.atan(Math.tan(T.MathUtils.degToRad(19))/Math.min(1,camera.aspect)));camera.updateProjectionMatrix();renderer.render(scene,camera);}
  new ResizeObserver(resize).observe(viewport);window.addEventListener('resize',resize);resize();
  const labelOffsets = {
    right: [30, 38], left: [-44, -43], kidney: [-14, -54], artery: [80, -28], vein: [96, 19],
    ureter: [47, 57], immune: [96, -53], cells: [-21, -57]
  };
  function animateLabels() {
    const width = viewport.clientWidth;
    const height = viewport.clientHeight;
    const closeView = currentStep === 3 || currentStep === 4;
    for (const [key, element] of Object.entries(labelElements)) {
      const projected = anchorVectors[key].clone().project(camera);
      const x = (projected.x * .5 + .5) * width;
      const y = (.5 - projected.y * .5) * height;
      const native = key === 'left' || key === 'right';
      const allowed = selectedPart ? key === selectedPart
        : native || (showOverlay && closeView && key === 'ureter');
      const visible = allowed && projected.z < 1 && x > 12 && x < width - 12
        && y > 12 && y < height - 12;
      element.hidden = !visible;
      if (!visible) continue;
      const [dx, dy] = labelOffsets[key];
      const halfWidth = element.offsetWidth * .5 + 8;
      const labelX = T.MathUtils.clamp(x + dx, halfWidth, width - halfWidth);
      const labelY = T.MathUtils.clamp(y + dy, 22, height - 30);
      element.style.left = `${labelX}px`;
      element.style.top = `${labelY}px`;
      element.style.setProperty('--leader-length', `${Math.hypot(x - labelX, y - labelY)}px`);
      element.style.setProperty('--leader-angle', `${Math.atan2(y - labelY, x - labelX)}rad`);
    }
  }
  const shortageArt=$('shortage-art');
  const shortageStages=[
    {title:'A transplant begins with evaluation',stats:[['Clinical assessment','Advanced kidney disease is evaluated'],['Candidate decision','Surgery and long-term care considered'],['Waiting list','Eligible candidates are registered']]},
    {title:'Transplants remain far below global need',stats:[['150,000+','Solid-organ transplants in 2022'],['≤10%','Of estimated global need met'],['172,397','Transplants across 93 countries in 2023'],['111,135','Kidney transplants in 2023']]},
    {title:'China: deceased donation grew over time',stats:[['2,766 → 6,302','Deceased donors · 2015 to 2018'],['2.01 → 4.53','Donors per million · 2015 to 2018'],['6,744','Deceased donors in 2024'],['21,900+','Organs donated in 2024 · 23,905 transplants reported for 2023']]}
  ];
  const shortageStageDuration=14000;
  let shortageStage=0,shortagePaused=reducedMotion.matches,shortageStarted=performance.now(),shortagePausedAt=0;
  function setShortageStage(index){
    shortageStage=(index+shortageStages.length)%shortageStages.length;
    shortageStarted=performance.now();shortagePausedAt=0;
    shortageArt.dataset.stage=String(shortageStage);
    $('stage-caption').textContent=shortageStages[shortageStage].title;
    $('stage-stats').replaceChildren(...shortageStages[shortageStage].stats.map(([value,label])=>{
      const item=document.createElement('div');item.className='stage-stat';
      const strong=document.createElement('strong');strong.textContent=value;
      const span=document.createElement('span');span.textContent=label;item.append(strong,span);return item;
    }));
    document.querySelectorAll('[data-viz-stage]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.vizStage)===shortageStage)));
  }
  document.querySelectorAll('[data-viz-stage]').forEach(button=>button.addEventListener('click',()=>setShortageStage(Number(button.dataset.vizStage))));
  $('viz-pause').addEventListener('click',()=>{
    if(shortagePaused){shortageStarted=performance.now()-shortagePausedAt;shortagePaused=false;}
    else{shortagePausedAt=performance.now()-shortageStarted;shortagePaused=true;}
    shortageArt.classList.toggle('is-paused',shortagePaused);
    if(shortagePaused)shortageArt.pauseAnimations();else shortageArt.unpauseAnimations();
    $('viz-pause').textContent=shortagePaused?'▶':'Ⅱ';
    $('viz-pause').setAttribute('aria-label',shortagePaused?'Resume animation':'Pause animation');
  });
  if(shortagePaused){shortageArt.classList.add('is-paused');shortageArt.pauseAnimations();}
  setShortageStage(0);
  function tick(){
    requestAnimationFrame(tick);const now=performance.now(),shortageMode=document.body.dataset.chapter==='shortage';
    if(shortageMode&&!shortagePaused&&!reducedMotion.matches&&now-shortageStarted>shortageStageDuration)setShortageStage(shortageStage+1);
    if(transition){const t=Math.min(1,(now-transition.start)/transition.duration),e=t*t*(3-2*t);camera.position.lerpVectors(transition.fromPos,transition.toPos,e);controls.target.lerpVectors(transition.fromTarget,transition.toTarget,e);if(t>=1)transition=null;}
    if(!shortageMode&&!paused&&!reducedMotion.matches){immuneBeads.forEach(bead=>{const phase=now*.00042+bead.userData.phase;bead.position.z=.45+Math.sin(phase)*.12;bead.scale.setScalar(.84+.12*Math.sin(phase*1.3));});humanCells.children.forEach((cell,i)=>{cell.position.z=.57+.035*Math.sin(now*.0009+i);});}
    if(!shortageMode){controls.update();animateLabels();renderer.render(scene,camera);}
  }
  setStep(location.hash === '#history' ? 1 : location.hash === '#xenotransplantation' ? 3 : 0,true);tick();loading.hidden=true;
})();
