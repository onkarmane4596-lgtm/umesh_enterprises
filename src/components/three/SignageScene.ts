import * as THREE from 'three';

export interface SignageSceneOptions {
  container: HTMLElement;
  initialProgress?: number;
  initialNightMode?: boolean;
}

/**
 * Creates a physical 6-layer dimensional signage assembly scene ("U" architectural monolith)
 * demonstrating:
 * 0.0 - 0.16 : Stage 1 Design (Vector CAD wireframe + drafting grid)
 * 0.16 - 0.34: Stage 2 Materials (Exploded layers in Z-space)
 * 0.34 - 0.52: Stage 3 Fabrication (Oblique inspection of metallic returns & bevels)
 * 0.52 - 0.72: Stage 4 Assembly (Precision layer alignment onto wall mount)
 * 0.72 - 0.88: Stage 5 Illumination (Dusk lighting + LED core + wall wash halo)
 * 0.88 - 1.00: Stage 6 Final Installation (Architectural reveal)
 */
export class SignageSceneController {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;

  private assemblyGroup: THREE.Group;
  private wallMesh: THREE.Mesh;
  private gridHelper: THREE.GridHelper;
  private standoffsGroup: THREE.Group;
  private backplateMesh: THREE.Mesh;
  private ledCoreMesh: THREE.Mesh;
  private returnMesh: THREE.Mesh;
  private acrylicFaceMesh: THREE.Mesh;
  private wireframeGroup: THREE.Group;

  private ambientLight: THREE.AmbientLight;
  private keyLight: THREE.DirectionalLight;
  private rimLight: THREE.DirectionalLight;
  private haloLight: THREE.PointLight;
  private faceLight: THREE.PointLight;

  private backplateMat: THREE.MeshStandardMaterial;
  private ledMat: THREE.MeshStandardMaterial;
  private returnMat: THREE.MeshStandardMaterial;
  private acrylicMat: THREE.MeshPhysicalMaterial;
  private wallMat: THREE.MeshStandardMaterial;
  private wireMat: THREE.LineBasicMaterial;
  private standoffMat: THREE.MeshStandardMaterial;

  private geometries: THREE.BufferGeometry[] = [];
  private targetProgress = 0;
  private currentProgress = 0;
  private targetNight = 0;
  private currentNight = 0;
  private pointerX = 0;
  private pointerY = 0;
  private needsRender = true;
  private isVisible = true;
  private rafId = 0;
  private disposed = false;
  private resizeObserver: ResizeObserver;

  constructor(options: SignageSceneOptions) {
    this.container = options.container;
    this.targetProgress = options.initialProgress ?? 0;
    this.currentProgress = this.targetProgress;
    this.targetNight = options.initialNightMode ? 1 : 0;
    this.currentNight = this.targetNight;

    const width = Math.max(this.container.clientWidth, 300);
    const height = Math.max(this.container.clientHeight, 280);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#090D13');

    this.camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    this.camera.position.set(0, 0.1, 7.2);

    // Lighting
    this.ambientLight = new THREE.AmbientLight('#b9c8dc', 0.9);
    this.scene.add(this.ambientLight);

    this.keyLight = new THREE.DirectionalLight('#ffffff', 2.2);
    this.keyLight.position.set(4.5, 5.5, 6);
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight('#4a90d9', 1.2);
    this.rimLight.position.set(-5, -2, 3);
    this.scene.add(this.rimLight);

    this.haloLight = new THREE.PointLight('#ffdca8', 0, 8, 1.6);
    this.haloLight.position.set(0, 0, -0.35);
    this.scene.add(this.haloLight);

    this.faceLight = new THREE.PointLight('#E31E24', 0, 6, 1.8);
    this.faceLight.position.set(0, 0, 1.2);
    this.scene.add(this.faceLight);

    // Technical CAD Grid (Stage 1)
    this.gridHelper = new THREE.GridHelper(10, 20, '#005AA5', '#1C2634');
    this.gridHelper.rotation.x = Math.PI / 2;
    this.gridHelper.position.z = -1.35;
    this.scene.add(this.gridHelper);

    // Architectural Wall Surface
    const wallGeo = new THREE.PlaneGeometry(14, 9);
    this.geometries.push(wallGeo);
    this.wallMat = new THREE.MeshStandardMaterial({
      color: '#171E27',
      roughness: 0.88,
      metalness: 0.08
    });
    this.wallMesh = new THREE.Mesh(wallGeo, this.wallMat);
    this.wallMesh.position.z = -1.4;
    this.scene.add(this.wallMesh);

    // Build Dimensional "U" Signage Shape (clean bold industrial profile)
    const outerShape = this.createArchitecturalUShape(1.0);
    const innerShape = this.createArchitecturalUShape(0.94);

    // 1. Backplate (ACP / Aluminum)
    const backGeo = new THREE.ExtrudeGeometry(outerShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
      curveSegments: 28
    });
    backGeo.center();
    this.geometries.push(backGeo);
    this.backplateMat = new THREE.MeshStandardMaterial({
      color: '#1A212B',
      metalness: 0.72,
      roughness: 0.42,
      transparent: true,
      opacity: 1
    });
    this.backplateMesh = new THREE.Mesh(backGeo, this.backplateMat);

    // 2. LED Emitter Core
    const ledGeo = new THREE.ExtrudeGeometry(innerShape, {
      depth: 0.06,
      bevelEnabled: false,
      curveSegments: 24
    });
    ledGeo.center();
    this.geometries.push(ledGeo);
    this.ledMat = new THREE.MeshStandardMaterial({
      color: '#fff5e4',
      emissive: '#ffcf87',
      emissiveIntensity: 0,
      roughness: 0.3,
      transparent: true,
      opacity: 1
    });
    this.ledCoreMesh = new THREE.Mesh(ledGeo, this.ledMat);

    // 3. Brushed Stainless Steel Return (deep dimensional body)
    const returnGeo = new THREE.ExtrudeGeometry(outerShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.015,
      bevelSegments: 3,
      curveSegments: 28
    });
    returnGeo.center();
    this.geometries.push(returnGeo);
    this.returnMat = new THREE.MeshStandardMaterial({
      color: '#C8D1DC',
      metalness: 0.9,
      roughness: 0.22,
      transparent: true,
      opacity: 1
    });
    this.returnMesh = new THREE.Mesh(returnGeo, this.returnMat);

    // 4. Cast Acrylic Front Face (Signal Red #E31E24 + clearcoat)
    const faceGeo = new THREE.ExtrudeGeometry(outerShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
      curveSegments: 28
    });
    faceGeo.center();
    this.geometries.push(faceGeo);
    this.acrylicMat = new THREE.MeshPhysicalMaterial({
      color: '#E31E24',
      emissive: '#6e0b10',
      emissiveIntensity: 0,
      roughness: 0.16,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 1
    });
    this.acrylicFaceMesh = new THREE.Mesh(faceGeo, this.acrylicMat);

    // 5. Vector CAD Wireframe Outline (Stage 1)
    const edgesGeo = new THREE.EdgesGeometry(returnGeo, 18);
    this.geometries.push(edgesGeo);
    this.wireMat = new THREE.LineBasicMaterial({
      color: '#4DA3FF',
      transparent: true,
      opacity: 0.95
    });
    const wireLines = new THREE.LineSegments(edgesGeo, this.wireMat);
    this.wireframeGroup = new THREE.Group();
    this.wireframeGroup.add(wireLines);

    // 6. Brushed Steel Standoff Pins
    this.standoffsGroup = new THREE.Group();
    const pinGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.34, 16);
    pinGeo.rotateX(Math.PI / 2);
    this.geometries.push(pinGeo);
    this.standoffMat = new THREE.MeshStandardMaterial({
      color: '#BEC7D1',
      metalness: 0.92,
      roughness: 0.2,
      transparent: true,
      opacity: 1
    });
    const pinPositions: Array<[number, number]> = [
      [-0.78, 0.92],
      [0.78, 0.92],
      [-0.65, -0.78],
      [0.65, -0.78]
    ];
    for (const [px, py] of pinPositions) {
      const pin = new THREE.Mesh(pinGeo, this.standoffMat);
      pin.position.set(px, py, 0);
      this.standoffsGroup.add(pin);
    }

    this.assemblyGroup = new THREE.Group();
    this.assemblyGroup.add(
      this.standoffsGroup,
      this.backplateMesh,
      this.ledCoreMesh,
      this.returnMesh,
      this.acrylicFaceMesh,
      this.wireframeGroup
    );
    this.scene.add(this.assemblyGroup);

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.container);

    this.applySceneState();
    this.startLoop();
  }

  private createArchitecturalUShape(scale: number): THREE.Shape {
    const s = new THREE.Shape();
    const outerW = 1.05 * scale;
    const innerW = 0.56 * scale;
    const topY = 1.18 * scale;
    const bottomY = -1.18 * scale;
    const innerBottomY = -0.64 * scale;

    s.moveTo(-outerW, topY);
    s.lineTo(-innerW, topY);
    s.lineTo(-innerW, innerBottomY + 0.28 * scale);
    s.quadraticCurveTo(-innerW, innerBottomY, 0, innerBottomY);
    s.quadraticCurveTo(innerW, innerBottomY, innerW, innerBottomY + 0.28 * scale);
    s.lineTo(innerW, topY);
    s.lineTo(outerW, topY);
    s.lineTo(outerW, bottomY + 0.72 * scale);
    s.quadraticCurveTo(outerW, bottomY, 0, bottomY);
    s.quadraticCurveTo(-outerW, bottomY, -outerW, bottomY + 0.72 * scale);
    s.closePath();

    return s;
  }

  public setProgress(progress: number) {
    const clamped = Math.max(0, Math.min(1, progress));
    if (Math.abs(clamped - this.targetProgress) > 0.0005) {
      this.targetProgress = clamped;
      this.needsRender = true;
    }
  }

  public setNightMode(night: boolean) {
    const val = night ? 1 : 0;
    if (val !== this.targetNight) {
      this.targetNight = val;
      this.needsRender = true;
    }
  }

  public setPointer(x: number, y: number) {
    this.pointerX = Math.max(-1, Math.min(1, x));
    this.pointerY = Math.max(-1, Math.min(1, y));
    this.needsRender = true;
  }

  public setVisibility(visible: boolean) {
    this.isVisible = visible;
    if (visible) this.needsRender = true;
  }

  private handleResize() {
    if (this.disposed) return;
    const width = Math.max(this.container.clientWidth, 300);
    const height = Math.max(this.container.clientHeight, 280);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.needsRender = true;
  }

  private lerp(a: number, b: number, t: number): number {
    return a + (b - a) * t;
  }

  private smoothstep(edge0: number, edge1: number, x: number): number {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  private applySceneState() {
    const p = this.currentProgress;

    // Stage envelopes
    const solidFade = this.smoothstep(0.1, 0.24, p);
    const explodeFactor =
      this.smoothstep(0.15, 0.3, p) * (1 - this.smoothstep(0.52, 0.72, p));
    const fabricationOrbit =
      this.smoothstep(0.28, 0.45, p) * (1 - this.smoothstep(0.65, 0.85, p));
    const autoIllumination = this.smoothstep(0.7, 0.88, p);
    const nightBlend = Math.max(autoIllumination, this.currentNight);

    // Wireframe fades out as physical surfaces take over
    this.wireMat.opacity = Math.max(0.06, 1 - this.smoothstep(0.14, 0.36, p));

    // Material opacity transitions from blueprint to solid fabrication
    this.backplateMat.opacity = solidFade;
    this.ledMat.opacity = solidFade;
    this.returnMat.opacity = solidFade;
    this.acrylicMat.opacity = solidFade;
    this.standoffMat.opacity = solidFade;

    // Z-Axis Layer Separation (Stage 2 Exploded -> Stage 4 Assembled)
    const wallAnchorZ = -1.1;
    this.standoffsGroup.position.z = wallAnchorZ + 0.14 + explodeFactor * 0.15;
    this.backplateMesh.position.z = wallAnchorZ + 0.32 + explodeFactor * 0.45;
    this.ledCoreMesh.position.z = wallAnchorZ + 0.39 + explodeFactor * 0.85;
    this.returnMesh.position.z = wallAnchorZ + 0.52 + explodeFactor * 1.25;
    this.acrylicFaceMesh.position.z = wallAnchorZ + 0.7 + explodeFactor * 1.7;
    this.wireframeGroup.position.z = this.returnMesh.position.z;

    // Subtle CAD grid fade in dark installation mode
    this.gridHelper.visible = p < 0.72;

    // Illumination & Day/Night Lighting
    this.ledMat.emissiveIntensity = nightBlend * 2.8;
    this.acrylicMat.emissiveIntensity = nightBlend * 0.55;
    this.haloLight.intensity = nightBlend * 7.5;
    this.faceLight.intensity = nightBlend * 2.4;

    this.ambientLight.intensity = this.lerp(1.15, 0.38, nightBlend);
    this.keyLight.intensity = this.lerp(2.4, 0.75, nightBlend);
    this.rimLight.intensity = this.lerp(1.1, 1.8, nightBlend);

    const bgDay = new THREE.Color('#131A24');
    const bgNight = new THREE.Color('#070A0F');
    (this.scene.background as THREE.Color).copy(bgDay).lerp(bgNight, nightBlend);
    this.wallMat.color.copy(new THREE.Color('#242D39')).lerp(new THREE.Color('#11161D'), nightBlend);

    // Camera choreography
    const camX =
      Math.sin(p * Math.PI * 1.15) * (0.85 + fabricationOrbit * 1.55) + this.pointerX * 0.25;
    const camY =
      this.lerp(0.35, -0.05, this.smoothstep(0.65, 1.0, p)) + this.pointerY * 0.16;
    const camZ = this.lerp(6.4, 5.45, this.smoothstep(0.25, 0.95, p)) - fabricationOrbit * 0.55;

    this.camera.position.set(camX, camY, camZ);
    this.camera.lookAt(0, 0, -0.35 + explodeFactor * 0.35);

    this.renderer.render(this.scene, this.camera);
  }

  private startLoop() {
    const tick = () => {
      if (this.disposed) return;
      this.rafId = requestAnimationFrame(tick);
      if (!this.isVisible) return;

      const diffProgress = Math.abs(this.targetProgress - this.currentProgress);
      const diffNight = Math.abs(this.targetNight - this.currentNight);

      if (diffProgress > 0.0005 || diffNight > 0.001 || this.needsRender) {
        this.currentProgress = this.lerp(this.currentProgress, this.targetProgress, 0.11);
        this.currentNight = this.lerp(this.currentNight, this.targetNight, 0.09);
        this.applySceneState();
        if (diffProgress <= 0.0005 && diffNight <= 0.001) {
          this.needsRender = false;
        }
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  public dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    this.resizeObserver.disconnect();
    for (const geo of this.geometries) {
      geo.dispose();
    }
    this.backplateMat.dispose();
    this.ledMat.dispose();
    this.returnMat.dispose();
    this.acrylicMat.dispose();
    this.wallMat.dispose();
    this.wireMat.dispose();
    this.standoffMat.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
