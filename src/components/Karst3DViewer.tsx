import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCcw, ZoomIn, ZoomOut, ChevronDown, ChevronUp, Compass } from 'lucide-react';

interface ViewPreset {
  id: string;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
  caption: string;
}

const VIEW_PRESETS: ViewPreset[] = [
  {
    id: 'overview',
    label: 'Toàn cảnh Tràng An',
    position: [18, 12, 20],
    target: [0, 1.5, 0],
    caption: 'Quan sát toàn cảnh thung lũng núi đá vôi karst và dòng sông uốn lượn'
  },
  {
    id: 'hang-mua',
    label: 'Đỉnh Ngọa Long',
    position: [-14, 15, 11],
    target: [2, 1.2, -2],
    caption: 'Góc nhìn từ đỉnh núi cao xuống cánh đồng lúa vàng và bến thuyền'
  },
  {
    id: 'river',
    label: 'Dòng sông Ngô Đồng',
    position: [5, 3.8, 15],
    target: [0, 0.8, -1],
    caption: 'Góc nhìn cận cảnh mặt nước ngọc bích và những con thuyền nan chèo tay'
  },
  {
    id: 'temple',
    label: 'Cổ tự bên núi',
    position: [12, 6.2, -10],
    target: [4.5, 2.2, -4.5],
    caption: 'Ngôi đình mái đao cong ẩn mình bên sườn núi đá vôi Trường Yên'
  }
];

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

export function Karst3DViewer() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<string>('overview');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);

  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const autoRotateRef = useRef<boolean>(true);
  const transitionActiveRef = useRef<boolean>(false);
  const desiredCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(18, 12, 20));
  const desiredTargetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 1.5, 0));

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 900;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe6efe8);
    scene.fog = new THREE.FogExp2(0xe6efe8, 0.015);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.2, 160);
    camera.position.set(18, 12, 20);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance'
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 8;
    controls.maxDistance = 40;
    controls.minPolarAngle = 0.22;
    controls.maxPolarAngle = Math.PI * 0.46;
    controls.target.set(0, 1.5, 0);
    controls.autoRotate = !isSoftwareGl && autoRotateRef.current;
    controls.autoRotateSpeed = 0.7;
    controlsRef.current = controls;

    const onControlStart = () => {
      transitionActiveRef.current = false;
    };
    controls.addEventListener('start', onControlStart);

    // 3-point warm/cool lighting rig
    const hemiLight = new THREE.HemisphereLight(0xf6f9f2, 0x3b5b49, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.9);
    keyLight.position.set(22, 28, 16);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -26;
    keyLight.shadow.camera.right = 26;
    keyLight.shadow.camera.top = 26;
    keyLight.shadow.camera.bottom = -26;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xcbe8db, 0.55);
    rimLight.position.set(-18, 12, -20);
    scene.add(rimLight);

    // Disposables tracking
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    // River water surface
    const waterGeo = new THREE.PlaneGeometry(140, 140, 24, 24);
    waterGeo.rotateX(-Math.PI / 2);
    geometries.push(waterGeo);
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x166b58,
      roughness: 0.14,
      metalness: 0.12
    });
    materials.push(waterMat);
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.receiveShadow = true;
    scene.add(waterMesh);

    // Golden rice paddies along valley banks
    const riceMat = new THREE.MeshStandardMaterial({
      color: 0xd9a83e,
      roughness: 0.88,
      metalness: 0.02
    });
    const meadowMat = new THREE.MeshStandardMaterial({
      color: 0x457c4b,
      roughness: 0.9,
      metalness: 0.02
    });
    materials.push(riceMat, meadowMat);

    const paddyConfigs: [number, number, number, number, boolean][] = [
      [-5.5, -2.5, 6.8, 4.5, true],
      [-7.2, 4.2, 5.6, 5.2, true],
      [6.8, 5.5, 5.5, 4.2, true],
      [8.2, -7.2, 7.5, 5.0, false],
      [-12.0, -9.5, 8.0, 6.0, false]
    ];
    paddyConfigs.forEach(([px, pz, w, d, isRice]) => {
      const pGeo = new THREE.BoxGeometry(w, 0.25, d);
      geometries.push(pGeo);
      const pMesh = new THREE.Mesh(pGeo, isRice ? riceMat : meadowMat);
      pMesh.position.set(px, 0.06, pz);
      pMesh.receiveShadow = true;
      scene.add(pMesh);
    });

    // Procedural multi-part limestone karst peaks
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x626b64,
      roughness: 0.92,
      metalness: 0.04,
      flatShading: true
    });
    const mossCapMat = new THREE.MeshStandardMaterial({
      color: 0x265b3d,
      roughness: 0.85,
      metalness: 0.02,
      flatShading: true
    });
    materials.push(rockMat, mossCapMat);

    function createKarstPeak(
      x: number,
      z: number,
      radius: number,
      peakHeight: number,
      seed: number
    ) {
      const group = new THREE.Group();
      group.position.set(x, 0, z);

      // Base craggy rock core
      const baseGeo = new THREE.ConeGeometry(radius, peakHeight, 9, 5);
      const pos = baseGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vy = pos.getY(i);
        const vz = pos.getZ(i);
        const hRatio = (vy + peakHeight / 2) / peakHeight;
        if (hRatio > 0.05 && hRatio < 0.96) {
          const n = Math.sin(vx * 1.4 + seed) * Math.cos(vz * 1.4 - seed) * 0.42;
          pos.setX(i, vx * (1 + n * 0.35));
          pos.setZ(i, vz * (1 + n * 0.35));
        }
      }
      baseGeo.computeVertexNormals();
      geometries.push(baseGeo);

      const rockMesh = new THREE.Mesh(baseGeo, rockMat);
      rockMesh.position.y = peakHeight * 0.48;
      rockMesh.castShadow = true;
      rockMesh.receiveShadow = true;
      group.add(rockMesh);

      // Lush moss shoulder cap
      const capGeo = new THREE.ConeGeometry(radius * 0.72, peakHeight * 0.56, 8, 2);
      geometries.push(capGeo);
      const capMesh = new THREE.Mesh(capGeo, mossCapMat);
      capMesh.position.set(radius * 0.08, peakHeight * 0.68, -radius * 0.06);
      capMesh.castShadow = true;
      capMesh.receiveShadow = true;
      group.add(capMesh);

      // Secondary buttress ridge
      const ridgeGeo = new THREE.DodecahedronGeometry(radius * 0.52, 0);
      geometries.push(ridgeGeo);
      const ridgeMesh = new THREE.Mesh(ridgeGeo, mossCapMat);
      ridgeMesh.position.set(-radius * 0.42, radius * 0.32, radius * 0.32);
      ridgeMesh.scale.set(1.1, 1.35, 0.9);
      ridgeMesh.castShadow = true;
      ridgeMesh.receiveShadow = true;
      group.add(ridgeMesh);

      scene.add(group);
    }

    const karstLayout: [number, number, number, number, number][] = [
      [-11.5, -6.5, 4.2, 11.5, 1.1],
      [-5.5, -12.0, 4.8, 13.0, 2.3],
      [4.5, -11.5, 4.4, 10.8, 3.7],
      [12.5, -4.5, 4.6, 11.8, 4.2],
      [-14.5, 4.8, 3.9, 9.6, 5.4],
      [13.8, 8.2, 4.1, 10.2, 6.8],
      [-2.5, -5.2, 2.6, 6.4, 7.5],
      [-18.0, -16.0, 5.8, 15.2, 8.1],
      [17.5, -15.5, 5.4, 14.5, 9.4],
      [0.5, -20.5, 6.2, 16.0, 10.2],
      [-18.5, 14.0, 4.5, 10.4, 11.3],
      [18.0, 16.0, 4.8, 11.2, 12.6]
    ];
    karstLayout.forEach(([x, z, r, h, s]) => createKarstPeak(x, z, r, h, s));

    // Instanced riverside trees (35+ trees with color tint variation)
    const treeGeo = new THREE.ConeGeometry(0.48, 1.4, 6);
    treeGeo.translate(0, 0.7, 0);
    geometries.push(treeGeo);
    const treeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.85
    });
    materials.push(treeMat);

    const treeSpots: [number, number, number][] = [];
    for (let i = 0; i < 42; i++) {
      const angle = (i / 42) * Math.PI * 2;
      const dist = 7.5 + (i % 5) * 2.4;
      const tx = Math.cos(angle) * dist + (i % 3) * 0.9;
      const tz = Math.sin(angle) * dist - 1.5;
      if (Math.abs(tx) > 2.2) {
        treeSpots.push([tx, tz, 0.75 + (i % 4) * 0.18]);
      }
    }
    const instancedTrees = new THREE.InstancedMesh(treeGeo, treeMat, treeSpots.length);
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    treeSpots.forEach(([tx, tz, sc], idx) => {
      dummy.position.set(tx, 0.08, tz);
      dummy.scale.set(sc, sc * 1.15, sc);
      dummy.rotation.y = idx * 0.7;
      dummy.updateMatrix();
      instancedTrees.setMatrixAt(idx, dummy.matrix);
      tint.setHSL(0.38 + (idx % 5) * 0.015, 0.45, 0.24 + (idx % 3) * 0.05);
      instancedTrees.setColorAt(idx, tint);
    });
    instancedTrees.instanceMatrix.needsUpdate = true;
    if (instancedTrees.instanceColor) instancedTrees.instanceColor.needsUpdate = true;
    instancedTrees.computeBoundingSphere();
    instancedTrees.castShadow = true;
    scene.add(instancedTrees);

    // Composite Ancient Pagoda / Temple Pavilion (5+ parts, grounded on stone plinth)
    const pagodaGroup = new THREE.Group();
    pagodaGroup.position.set(4.5, 0.12, -4.5);

    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xc9c2b2, roughness: 0.88 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c3721, roughness: 0.72 });
    const roofTileMat = new THREE.MeshStandardMaterial({ color: 0x9b3a24, roughness: 0.65 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd9a83e,
      metalness: 0.82,
      roughness: 0.25
    });
    materials.push(stoneMat, woodMat, roofTileMat, goldMat);

    const plinthGeo = new THREE.BoxGeometry(3.2, 0.5, 3.2);
    const bodyGeo = new THREE.BoxGeometry(2.1, 1.25, 2.1);
    const roof1Geo = new THREE.ConeGeometry(2.05, 0.9, 4);
    const roof2Geo = new THREE.ConeGeometry(1.4, 0.75, 4);
    const finialGeo = new THREE.CylinderGeometry(0.05, 0.11, 0.55, 8);
    geometries.push(plinthGeo, bodyGeo, roof1Geo, roof2Geo, finialGeo);

    const plinth = new THREE.Mesh(plinthGeo, stoneMat);
    plinth.position.y = 0.25;
    plinth.receiveShadow = true;
    plinth.castShadow = true;
    pagodaGroup.add(plinth);

    const body = new THREE.Mesh(bodyGeo, woodMat);
    body.position.y = 1.12;
    body.castShadow = true;
    pagodaGroup.add(body);

    const roof1 = new THREE.Mesh(roof1Geo, roofTileMat);
    roof1.position.y = 2.05;
    roof1.rotation.y = Math.PI / 4;
    roof1.castShadow = true;
    pagodaGroup.add(roof1);

    const roof2 = new THREE.Mesh(roof2Geo, roofTileMat);
    roof2.position.y = 2.65;
    roof2.rotation.y = Math.PI / 4;
    roof2.castShadow = true;
    pagodaGroup.add(roof2);

    const finial = new THREE.Mesh(finialGeo, goldMat);
    finial.position.y = 3.22;
    pagodaGroup.add(finial);

    scene.add(pagodaGroup);

    // Composite Traditional Sampan Rowing Boats
    const boatHullGeo = new THREE.CylinderGeometry(0.28, 0.16, 1.9, 8);
    boatHullGeo.rotateX(Math.PI / 2);
    boatHullGeo.scale(1, 0.45, 1);
    const hatGeo = new THREE.ConeGeometry(0.22, 0.16, 12);
    const personGeo = new THREE.CylinderGeometry(0.09, 0.13, 0.36, 8);
    geometries.push(boatHullGeo, hatGeo, personGeo);

    const boatWoodMat = new THREE.MeshStandardMaterial({ color: 0x4f321e, roughness: 0.78 });
    const hatMat = new THREE.MeshStandardMaterial({ color: 0xe6d29c, roughness: 0.85 });
    const tunicMat = new THREE.MeshStandardMaterial({ color: 0x265947, roughness: 0.82 });
    materials.push(boatWoodMat, hatMat, tunicMat);

    function createSampanBoat(): THREE.Group {
      const boat = new THREE.Group();
      const hull = new THREE.Mesh(boatHullGeo, boatWoodMat);
      hull.position.y = 0.06;
      hull.castShadow = true;
      boat.add(hull);

      const rower = new THREE.Mesh(personGeo, tunicMat);
      rower.position.set(0, 0.27, -0.45);
      boat.add(rower);

      const hat = new THREE.Mesh(hatGeo, hatMat);
      hat.position.set(0, 0.48, -0.45);
      boat.add(hat);

      const guest = new THREE.Mesh(personGeo, hatMat);
      guest.position.set(0, 0.25, 0.25);
      boat.add(guest);

      return boat;
    }

    const boats: { group: THREE.Group; phase: number; speed: number; xOffset: number }[] = [
      { group: createSampanBoat(), phase: 0, speed: 0.22, xOffset: -0.6 },
      { group: createSampanBoat(), phase: 2.4, speed: 0.18, xOffset: 0.9 },
      { group: createSampanBoat(), phase: 4.5, speed: 0.2, xOffset: 0.1 }
    ];
    boats.forEach((b) => scene.add(b.group));

    // Flying Egrets
    const egretGeo = new THREE.ConeGeometry(0.14, 0.48, 4);
    egretGeo.rotateX(Math.PI / 2);
    geometries.push(egretGeo);
    const egretMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
    materials.push(egretMat);
    const egrets: { mesh: THREE.Mesh; radius: number; height: number; speed: number; offset: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(egretGeo, egretMat);
      scene.add(m);
      egrets.push({
        mesh: m,
        radius: 5 + i * 1.4,
        height: 6.5 + (i % 3) * 1.2,
        speed: 0.35 + i * 0.04,
        offset: i * 1.1
      });
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function animate() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // Animate river boats smoothly along S-curve channel
      boats.forEach((b) => {
        const t = (elapsed * b.speed + b.phase) % (Math.PI * 2);
        const z = -9 + (t / (Math.PI * 2)) * 20;
        const x = Math.sin(z * 0.25) * 1.8 + b.xOffset;
        const nextZ = z + 0.2;
        const nextX = Math.sin(nextZ * 0.25) * 1.8 + b.xOffset;
        b.group.position.set(x, 0.02 + Math.sin(elapsed * 2 + b.phase) * 0.015, z);
        b.group.lookAt(nextX, 0.02, nextZ);
      });

      // Animate circling egrets
      egrets.forEach((e) => {
        const a = elapsed * e.speed + e.offset;
        const ex = Math.cos(a) * e.radius;
        const ez = Math.sin(a) * e.radius - 3;
        e.mesh.position.set(ex, e.height + Math.sin(elapsed * 2.5 + e.offset) * 0.25, ez);
        e.mesh.rotation.y = -a;
      });

      // Smooth damped camera preset transition
      if (transitionActiveRef.current) {
        const alpha = 1 - Math.exp(-4.5 * delta);
        _targetPos.copy(desiredCamPosRef.current);
        _targetLook.copy(desiredTargetRef.current);
        camera.position.lerp(_targetPos, alpha);
        controls.target.lerp(_targetLook, alpha);
        if (
          camera.position.distanceTo(_targetPos) < 0.08 &&
          controls.target.distanceTo(_targetLook) < 0.08
        ) {
          transitionActiveRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(animate);
      } else {
        frameId = requestAnimationFrame(animate);
      }
    }

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 900;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const selectPreset = (preset: ViewPreset) => {
    setActivePreset(preset.id);
    desiredCamPosRef.current.set(...preset.position);
    desiredTargetRef.current.set(...preset.target);
    transitionActiveRef.current = true;
  };

  const adjustZoom = (factor: number) => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    transitionActiveRef.current = false;
    const offset = cam.position.clone().sub(ctrl.target);
    const nextLength = THREE.MathUtils.clamp(offset.length() * factor, 8, 40);
    offset.setLength(nextLength);
    cam.position.copy(ctrl.target).add(offset);
    ctrl.update();
  };

  const resetCamera = () => {
    selectPreset(VIEW_PRESETS[0]);
  };

  const currentPresetObj = VIEW_PRESETS.find((p) => p.id === activePreset) || VIEW_PRESETS[0];

  return (
    <div className="mt-14 rounded-xl border border-[#DFDCD0] bg-[#E6EFE8] overflow-hidden">
      {/* Header strip above 3D viewport */}
      <div className="bg-[#FAF8F2] px-5 sm:px-7 py-4 border-b border-[#E3DFD3] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0D7359]">
            Trải nghiệm WebGL 3D tương tác
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1A261E]">
            Mô hình 3D Thung lũng Karst Tràng An – Tam Cốc
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#4A5E52]">
          Kéo chuột để xoay 360° · Cuộn hoặc dùng nút +/- để phóng to, thu nhỏ
        </p>
      </div>

      {/* Interactive 3D Viewport with Isolated Mount Container + Unified Collapsible Bottom Dock */}
      <div className="relative h-[430px] sm:h-[500px] w-full select-none">
        <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        {/* Minimal Top-Left Caption Strip */}
        <div className="pointer-events-none absolute top-4 left-4 max-w-sm bg-white/92 border border-[#D8E0D8] rounded-lg px-3.5 py-2.5 shadow-xs">
          <p className="text-xs font-semibold text-[#0D7359]">{currentPresetObj.label}</p>
          <p className="text-xs text-[#374B3F] mt-0.5 leading-snug">{currentPresetObj.caption}</p>
        </div>

        {/* Unified Collapsible Bottom Dock */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[94%] max-w-4xl flex flex-col items-center">
          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-white/95 text-[#1A261E] border border-[#D8E0D8] rounded-md shadow-xs hover:bg-[#F2EFE6] transition-colors cursor-pointer"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                Mở bảng điều khiển 3D
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                Thu gọn
              </>
            )}
          </button>

          {!dockCollapsed && (
            <div className="w-full bg-white/95 border border-[#D8E0D8] rounded-xl px-3 py-2.5 shadow-md flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {VIEW_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => selectPreset(preset)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activePreset === preset.id
                        ? 'bg-[#0D7359] text-white'
                        : 'bg-[#F2EFE6] text-[#2A3B31] hover:bg-[#E4DFD1]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => adjustZoom(0.8)}
                  aria-label="Phóng to mô hình 3D"
                  title="Phóng to"
                  className="p-2 text-[#1A261E] bg-[#F2EFE6] hover:bg-[#E4DFD1] rounded-md transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => adjustZoom(1.25)}
                  aria-label="Thu nhỏ mô hình 3D"
                  title="Thu nhỏ"
                  className="p-2 text-[#1A261E] bg-[#F2EFE6] hover:bg-[#E4DFD1] rounded-md transition-colors cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setAutoRotate((v) => !v)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    autoRotate
                      ? 'bg-[#0D7359]/12 text-[#0D7359] border border-[#0D7359]/30'
                      : 'bg-[#F2EFE6] text-[#2A3B31]'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" />
                  {autoRotate ? 'Đang tự xoay' : 'Tự xoay'}
                </button>
                <button
                  type="button"
                  onClick={resetCamera}
                  aria-label="Đặt lại góc nhìn mặc định"
                  title="Đặt lại góc nhìn"
                  className="p-2 text-[#1A261E] bg-[#F2EFE6] hover:bg-[#E4DFD1] rounded-md transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
