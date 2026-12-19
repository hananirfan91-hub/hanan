import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createPalaceTextures } from './palaceTextures';
import {
  buildLuxuryPalace,
  SKILL_BOOKS,
  SkillBookData,
  ABOUT_BOOKS,
  AboutBookData,
} from './palaceGeometry';
import { PalaceZone } from './palaceTypes';

interface PalaceSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  moveInputRef?: React.MutableRefObject<{ forward: number; right: number }>;
  doorsOpened: boolean;
  activeZone: PalaceZone;
  orbitEnabled: boolean;
  reducedMotion: boolean;
  onReady: () => void;
  onWebGLUnavailable: () => void;
  onDoorClick: () => void;
  onHoverInteractive: (label: string | null) => void;
  onSelectRoom: (zone: PalaceZone) => void;
  onSelectProjectById: (projectId: string) => void;
  onSelectSkillBook?: (skill: SkillBookData) => void;
  onSelectAboutBook?: (book: AboutBookData) => void;
  onLedClick?: () => void;
}

// Pre-allocated vectors for zero-GC render loop
const _desiredPos = new THREE.Vector3();
const _desiredLook = new THREE.Vector3();
const _currentLook = new THREE.Vector3(0, 7.6, -4);
const _lookDir = new THREE.Vector3();
const _moveForward = new THREE.Vector3();
const _moveRight = new THREE.Vector3();
const _upVec = new THREE.Vector3(0, 1, 0);
const _pointer = new THREE.Vector2();
const _raycaster = new THREE.Raycaster();
_raycaster.layers.set(1);

const EXTERIOR_KEYFRAMES = [
  { t: 0.0, pos: [0, 11.4, 59], look: [0, 7.8, -4], fov: 46 },
  { t: 0.35, pos: [0, 8.2, 39], look: [0, 6.8, -3], fov: 45 },
  { t: 0.72, pos: [0, 5.8, 21.5], look: [0, 5.8, -1], fov: 44 },
  { t: 1.0, pos: [0, 4.65, 11.4], look: [0, 5.0, -2], fov: 42 },
];

const ROOM_PRESETS: Record<
  Exclude<PalaceZone, 'exterior' | 'entrance'>,
  { pos: [number, number, number]; look: [number, number, number]; fov: number }
> = {
  'grand-hall': { pos: [0, 4.9, -0.8], look: [0, 5.8, -17.5], fov: 58 },
  about: { pos: [-7.2, 4.2, -10.2], look: [-19.2, 4.0, -10.2], fov: 54 },
  skills: { pos: [7.6, 4.4, -10.2], look: [20.5, 4.2, -10.2], fov: 54 },
  projects: { pos: [0, 4.8, -17.2], look: [0, 4.0, -34.0], fov: 56 },
  experience: { pos: [-7.4, 4.5, -24.2], look: [-18.2, 3.8, -29.0], fov: 54 },
  contact: { pos: [7.6, 4.4, -24.2], look: [19.2, 3.8, -28.6], fov: 54 },
};

function sampleExteriorCamera(progress: number, outPos: THREE.Vector3, outLook: THREE.Vector3): number {
  const p = THREE.MathUtils.clamp(progress, 0, 1);
  for (let i = 0; i < EXTERIOR_KEYFRAMES.length - 1; i++) {
    const a = EXTERIOR_KEYFRAMES[i];
    const b = EXTERIOR_KEYFRAMES[i + 1];
    if (p >= a.t && p <= b.t) {
      const local = (p - a.t) / (b.t - a.t);
      const s = local * local * (3 - 2 * local);
      outPos.set(
        THREE.MathUtils.lerp(a.pos[0], b.pos[0], s),
        THREE.MathUtils.lerp(a.pos[1], b.pos[1], s),
        THREE.MathUtils.lerp(a.pos[2], b.pos[2], s)
      );
      outLook.set(
        THREE.MathUtils.lerp(a.look[0], b.look[0], s),
        THREE.MathUtils.lerp(a.look[1], b.look[1], s),
        THREE.MathUtils.lerp(a.look[2], b.look[2], s)
      );
      return THREE.MathUtils.lerp(a.fov, b.fov, s);
    }
  }
  const last = EXTERIOR_KEYFRAMES[EXTERIOR_KEYFRAMES.length - 1];
  outPos.set(last.pos[0], last.pos[1], last.pos[2]);
  outLook.set(last.look[0], last.look[1], last.look[2]);
  return last.fov;
}

function detectSoftwareGl(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftware = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl: isSoftware };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

export const PalaceScene: React.FC<PalaceSceneProps> = ({
  scrollProgressRef,
  moveInputRef,
  doorsOpened,
  activeZone,
  orbitEnabled,
  reducedMotion,
  onReady,
  onWebGLUnavailable,
  onDoorClick,
  onHoverInteractive,
  onSelectRoom,
  onSelectProjectById,
  onSelectSkillBook,
  onSelectAboutBook,
  onLedClick,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    doorsOpened,
    activeZone,
    orbitEnabled,
    reducedMotion,
    moveInputRef,
    onDoorClick,
    onHoverInteractive,
    onSelectRoom,
    onSelectProjectById,
    onSelectSkillBook,
    onSelectAboutBook,
    onLedClick,
    onReady,
    onWebGLUnavailable,
  });

  useEffect(() => {
    stateRef.current = {
      doorsOpened,
      activeZone,
      orbitEnabled,
      reducedMotion,
      moveInputRef,
      onDoorClick,
      onHoverInteractive,
      onSelectRoom,
      onSelectProjectById,
      onSelectSkillBook,
      onSelectAboutBook,
      onLedClick,
      onReady,
      onWebGLUnavailable,
    };
  }, [
    doorsOpened,
    activeZone,
    orbitEnabled,
    reducedMotion,
    moveInputRef,
    onDoorClick,
    onHoverInteractive,
    onSelectRoom,
    onSelectProjectById,
    onSelectSkillBook,
    onSelectAboutBook,
    onLedClick,
    onReady,
    onWebGLUnavailable,
  ]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { supported, isSoftwareGl } = detectSoftwareGl();
    if (!supported) {
      stateRef.current.onWebGLUnavailable();
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      stateRef.current.onWebGLUnavailable();
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070612);
    scene.fog = new THREE.FogExp2(0x0c0918, 0.0038);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.6, 320);
    // Enable layer 1 so interactive screens, Grand Hall main frame, project gallery exhibits, certificates & signs render!
    camera.layers.enable(1);
    camera.position.set(0, 11.4, 59);
    _currentLook.set(0, 7.8, -4);
    camera.lookAt(_currentLook);

    // Exterior 360° OrbitControls (active when outside palace in 360° mode)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enabled = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.065;
    controls.enablePan = false;
    controls.minDistance = 20;
    controls.maxDistance = 122;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.target.set(0, 6.8, -18);

    // Studio environment reflections for gold, silver, glass & marble
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    // Lower PMREM intensity so gold/silver keep soft luster while dark marble/wood/floors stay rich with zero glare
    if ('environmentIntensity' in scene) {
      (scene as THREE.Scene & { environmentIntensity: number }).environmentIntensity = 0.18;
    }
    pmremGenerator.dispose();

    // Steady, consistent cool moonlight outside + unified warm champagne illumination inside (zero color shifting)
    const hemiLight = new THREE.HemisphereLight(0xb2bee8, 0x161124, 0.78);
    scene.add(hemiLight);

    const moonKey = new THREE.DirectionalLight(0xd8e4ff, 1.35);
    moonKey.position.set(36, 54, 30);
    moonKey.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      moonKey.shadow.mapSize.set(1024, 1024);
      moonKey.shadow.camera.near = 10;
      moonKey.shadow.camera.far = 145;
      const d = 52;
      moonKey.shadow.camera.left = -d;
      moonKey.shadow.camera.right = d;
      moonKey.shadow.camera.top = d;
      moonKey.shadow.camera.bottom = -d;
      moonKey.shadow.bias = -0.0005;
      moonKey.shadow.normalBias = 0.03;
    }
    scene.add(moonKey);

    const rimLight = new THREE.DirectionalLight(0x8c9cd4, 0.8);
    rimLight.position.set(-28, 30, -56);
    scene.add(rimLight);

    // 4 balanced steady warm-champagne interior PointLights (stays well within WebGL uniform limits across all GPUs)
    const hallLight = new THREE.PointLight(0xffe4bc, 38, 44, 1.15);
    hallLight.position.set(0, 9.8, -9.8);
    scene.add(hallLight);

    const galleryLight = new THREE.PointLight(0xffe4bc, 42, 44, 1.15);
    galleryLight.position.set(0, 9.2, -28.0);
    scene.add(galleryLight);

    const westWingLight = new THREE.PointLight(0xffe4bc, 34, 42, 1.15);
    westWingLight.position.set(-14.8, 7.2, -18.5);
    scene.add(westWingLight);

    const eastWingLight = new THREE.PointLight(0xffe4bc, 34, 42, 1.15);
    eastWingLight.position.set(14.8, 7.2, -18.5);
    scene.add(eastWingLight);

    // Build Procedural Textures & Complete 360° Luxury Palace Geometry
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const textures = createPalaceTextures(maxAniso);
    const palace = buildLuxuryPalace(textures, maxAniso, isSoftwareGl);
    scene.add(palace.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Build quick lookup maps for skill and about books
    const skillBookMap = new Map<string, SkillBookData>();
    SKILL_BOOKS.forEach((b) => skillBookMap.set(b.id, b));
    const aboutBookMap = new Map<string, AboutBookData>();
    ABOUT_BOOKS.forEach((b) => aboutBookMap.set(b.id, b));

    // Inside First-Person 360° Look + Walk State
    let fpActive = false;
    let fpYaw = 0;
    let fpPitch = 0;
    let fpTargetYaw = 0;
    let fpTargetPitch = 0;
    const fpPos = new THREE.Vector3(0, 4.7, -1.6);

    const keys = { w: false, s: false, a: false, d: false };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const k = e.key.toLowerCase();
      if (k === 'w' || k === 'arrowup') keys.w = true;
      if (k === 's' || k === 'arrowdown') keys.s = true;
      if (k === 'a' || k === 'arrowleft') keys.a = true;
      if (k === 'd' || k === 'arrowright') keys.d = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'w' || k === 'arrowup') keys.w = false;
      if (k === 's' || k === 'arrowdown') keys.s = false;
      if (k === 'a' || k === 'arrowleft') keys.a = false;
      if (k === 'd' || k === 'arrowright') keys.d = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // Pointer tracking (supports smooth 360° drag-look AND crisp click detection!)
    const mouseNorm = { x: 0, y: 0 };
    let isDragging = false;
    let downX = 0;
    let downY = 0;
    let lastX = 0;
    let lastY = 0;
    let lastRaycastTime = 0;
    let currentHoveredLabel: string | null = null;
    let hoveredBookId: string | null = null;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      downX = e.clientX;
      downY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      if (fpActive) {
        renderer.domElement.style.cursor = 'grabbing';
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouseNorm.x = _pointer.x;
      mouseNorm.y = _pointer.y;

      // Full 360° smooth first-person look while dragging inside palace
      if (isDragging && fpActive) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        fpTargetYaw -= dx * 0.0046;
        fpTargetPitch = THREE.MathUtils.clamp(fpTargetPitch - dy * 0.0038, -0.78, 0.78);
        return;
      }

      const now = performance.now();
      if (now - lastRaycastTime < 65) return;
      lastRaycastTime = now;

      if (stateRef.current.orbitEnabled && !fpActive) {
        hoveredBookId = null;
        if (currentHoveredLabel) {
          currentHoveredLabel = null;
          stateRef.current.onHoverInteractive(null);
        }
        renderer.domElement.style.cursor = 'grab';
        return;
      }

      _raycaster.setFromCamera(_pointer, camera);
      const hits = _raycaster.intersectObjects(palace.interactiveMeshes, false);
      let label: string | null = null;
      let nextHoveredBook: string | null = null;

      if (hits.length > 0) {
        const data = hits[0].object.userData;
        if (data.interactiveType === 'doors' && !stateRef.current.doorsOpened) {
          label = 'Click to open the palace doors';
        } else if (
          data.interactiveType === 'book-project' ||
          data.interactiveType === 'book-skill' ||
          data.interactiveType === 'book-about'
        ) {
          label = String(data.label || 'Open Book');
          nextHoveredBook = String(data.bookId || '');
        } else if (data.interactiveType === 'led-about') {
          label = 'Grand Hall Frame — Click to Read About Me';
        } else if (data.interactiveType === 'project') {
          label = String(data.label || 'Click to open project');
        } else if (data.interactiveType === 'room') {
          label = `Enter ${String(data.zone).replace('-', ' ')}`;
        }
      }

      hoveredBookId = nextHoveredBook;
      if (label !== currentHoveredLabel) {
        currentHoveredLabel = label;
        renderer.domElement.style.cursor = label ? 'pointer' : fpActive ? 'grab' : 'default';
        stateRef.current.onHoverInteractive(label);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
      isDragging = false;
      if (fpActive) {
        renderer.domElement.style.cursor = currentHoveredLabel ? 'pointer' : 'grab';
      }
      // Treat as a crisp click if user barely moved pointer (< 7px)
      if (moved > 7) return;

      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      _raycaster.setFromCamera(_pointer, camera);
      const hits = _raycaster.intersectObjects(palace.interactiveMeshes, false);
      if (hits.length === 0) return;

      const data = hits[0].object.userData;
      if (data.interactiveType === 'doors' && !stateRef.current.doorsOpened) {
        stateRef.current.onDoorClick();
      } else if (data.interactiveType === 'book-project' && data.bookId) {
        stateRef.current.onSelectProjectById(String(data.bookId));
      } else if (data.interactiveType === 'book-skill' && data.bookId) {
        const found = skillBookMap.get(String(data.bookId));
        if (found && stateRef.current.onSelectSkillBook) {
          stateRef.current.onSelectSkillBook(found);
        }
      } else if (data.interactiveType === 'book-about' && data.bookId) {
        const found = aboutBookMap.get(String(data.bookId));
        if (found && stateRef.current.onSelectAboutBook) {
          stateRef.current.onSelectAboutBook(found);
        }
      } else if (data.interactiveType === 'led-about') {
        if (stateRef.current.onLedClick) stateRef.current.onLedClick();
        else if (stateRef.current.onSelectAboutBook) stateRef.current.onSelectAboutBook(ABOUT_BOOKS[0]);
      } else if (data.interactiveType === 'project' && data.projectId) {
        stateRef.current.onSelectProjectById(String(data.projectId));
      } else if (data.interactiveType === 'room' && data.zone) {
        stateRef.current.onSelectRoom(data.zone as PalaceZone);
      }
    };

    const handlePointerCancel = () => {
      isDragging = false;
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointermove', handlePointerMove, { passive: true });
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointercancel', handlePointerCancel);
    renderer.domElement.addEventListener('pointerleave', handlePointerCancel);

    let contextLost = false;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const handleContextRestored = () => {
      contextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    stateRef.current.onReady();

    let frameId = 0;
    let disposed = false;
    let lastTimeMs = performance.now();
    let elapsed = 0;
    let doorAngle = 0;
    let wasOrbiting = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    };

    const tick = () => {
      if (disposed) return;
      const nowMs = performance.now();
      const dt = Math.min(Math.max((nowMs - lastTimeMs) / 1000, 0), 0.08);
      lastTimeMs = nowMs;
      const {
        reducedMotion: reduce,
        doorsOpened: opened,
        activeZone: zone,
        orbitEnabled: orbit,
        moveInputRef: extMove,
      } = stateRef.current;
      elapsed += reduce ? dt * 0.15 : dt;

      // 1. Animate Double Palace Doors around outer hinges
      const targetDoor = opened ? 1.82 : 0;
      doorAngle = THREE.MathUtils.damp(doorAngle, targetDoor, 3.2, dt);
      palace.leftDoorPivot.rotation.y = doorAngle;
      palace.rightDoorPivot.rotation.y = -doorAngle;

      const spillTarget = opened ? 22 : 8.5 + scrollProgressRef.current * 5.0;
      palace.doorSpillLight.intensity = THREE.MathUtils.damp(
        palace.doorSpillLight.intensity,
        spillTarget,
        3.2,
        dt
      );

      // 2. Smooth hand-off between Exterior OrbitControls, Inside 360° Free-Look/Walk, and Guided Room Camera
      const inside =
        opened &&
        zone !== 'exterior' &&
        zone !== 'entrance' &&
        Object.prototype.hasOwnProperty.call(ROOM_PRESETS, zone);

      if (orbit && inside) {
        // TRUE 360° First-Person Look + Walk inside the Hall & ALL 5 Rooms (ZERO wall clipping!)
        if (wasOrbiting) {
          controls.enabled = false;
          wasOrbiting = false;
        }
        if (!fpActive) {
          fpActive = true;
          fpPos.copy(camera.position);
          // Clamp start safely inside interior floor bounds
          fpPos.x = THREE.MathUtils.clamp(fpPos.x, -19.8, 19.8);
          fpPos.z = THREE.MathUtils.clamp(fpPos.z, -36.5, -3.4);
          fpPos.y = THREE.MathUtils.clamp(fpPos.y, 4.0, 5.2);
          _lookDir.copy(_currentLook).sub(fpPos).normalize();
          fpTargetYaw = Math.atan2(-_lookDir.x, -_lookDir.z);
          fpTargetPitch = Math.asin(THREE.MathUtils.clamp(_lookDir.y, -0.75, 0.75));
          fpYaw = fpTargetYaw;
          fpPitch = fpTargetPitch;
          renderer.domElement.style.cursor = 'grab';
        }

        const lookLambda = reduce ? 24 : 11;
        fpYaw = THREE.MathUtils.damp(fpYaw, fpTargetYaw, lookLambda, dt);
        fpPitch = THREE.MathUtils.damp(fpPitch, fpTargetPitch, lookLambda, dt);

        // Compute horizontal forward & right directions for smooth WASD + on-screen movement
        _moveForward.set(-Math.sin(fpYaw), 0, -Math.cos(fpYaw)).normalize();
        _moveRight.crossVectors(_moveForward, _upVec).normalize();

        const fwdInput = (keys.w ? 1 : 0) - (keys.s ? 1 : 0) + (extMove?.current.forward || 0);
        const rightInput = (keys.d ? 1 : 0) - (keys.a ? 1 : 0) + (extMove?.current.right || 0);
        const walkSpeed = 7.4;

        if (fwdInput !== 0 || rightInput !== 0) {
          fpPos.addScaledVector(_moveForward, fwdInput * walkSpeed * dt);
          fpPos.addScaledVector(_moveRight, rightInput * walkSpeed * dt);
          // Smooth interior palace wall boundary clamps (zero wall or open-door clipping!)
          fpPos.x = THREE.MathUtils.clamp(fpPos.x, -19.8, 19.8);
          fpPos.z = THREE.MathUtils.clamp(fpPos.z, -36.2, -3.4);
        }

        camera.position.copy(fpPos);
        _lookDir.set(
          -Math.sin(fpYaw) * Math.cos(fpPitch),
          Math.sin(fpPitch),
          -Math.cos(fpYaw) * Math.cos(fpPitch)
        );
        _currentLook.copy(fpPos).add(_lookDir);
        camera.lookAt(_currentLook);
      } else if (orbit && !inside) {
        // TRUE 360° Exterior OrbitControls around the entire palace estate!
        if (fpActive) fpActive = false;
        if (!wasOrbiting) {
          controls.enabled = true;
          controls.target.set(0, 6.8, -18);
          controls.minDistance = 20;
          controls.maxDistance = 122;
          wasOrbiting = true;
        }
        controls.update();
        _currentLook.copy(controls.target);
      } else {
        // Guided Cinematic Camera (Approach Scroll or Room Preset)
        if (wasOrbiting) {
          controls.enabled = false;
          wasOrbiting = false;
        }
        if (fpActive) {
          fpActive = false;
        }
        let targetFov = 46;
        if (inside) {
          const preset = ROOM_PRESETS[zone as Exclude<PalaceZone, 'exterior' | 'entrance'>];
          _desiredPos.set(preset.pos[0], preset.pos[1], preset.pos[2]);
          _desiredLook.set(preset.look[0], preset.look[1], preset.look[2]);
          targetFov = preset.fov;
        } else {
          targetFov = sampleExteriorCamera(scrollProgressRef.current, _desiredPos, _desiredLook);
        }

        if (!reduce) {
          const parAmt = inside ? 0.55 : 0.95;
          _desiredPos.x += mouseNorm.x * parAmt;
          _desiredPos.y += mouseNorm.y * parAmt * 0.42;
        }

        const lambda = reduce ? 16 : inside ? 3.5 : 4.2;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _desiredPos.x, lambda, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _desiredPos.y, lambda, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _desiredPos.z, lambda, dt);

        _currentLook.x = THREE.MathUtils.damp(_currentLook.x, _desiredLook.x, lambda, dt);
        _currentLook.y = THREE.MathUtils.damp(_currentLook.y, _desiredLook.y, lambda, dt);
        _currentLook.z = THREE.MathUtils.damp(_currentLook.z, _desiredLook.z, lambda, dt);
        camera.lookAt(_currentLook);

        const nextFov = THREE.MathUtils.damp(camera.fov, targetFov, 3.0, dt);
        if (Math.abs(nextFov - camera.fov) > 0.02) {
          camera.fov = nextFov;
          camera.updateProjectionMatrix();
        }
      }

      // 3. Smooth Book Hover Slide-Out Animation on Projects, Skills & About Me Bookshelves
      for (let i = 0; i < palace.interactiveBooks.length; i++) {
        const bk = palace.interactiveBooks[i];
        const targetZ = bk.id === hoveredBookId ? bk.restLocalZ + 0.28 : bk.restLocalZ;
        bk.mesh.position.z = THREE.MathUtils.damp(bk.mesh.position.z, targetZ, 10, dt);
      }

      // 4. Steady Consistent Lighting (no flashing or color shifts)
      moonKey.intensity = THREE.MathUtils.damp(moonKey.intensity, inside ? 0.85 : 1.35, 2.5, dt);
      rimLight.intensity = THREE.MathUtils.damp(rimLight.intensity, inside ? 0.58 : 0.8, 2.5, dt);

      // 6. Living Atmosphere, Sparkling Cloud Lightning, Realistic Trees, Fountain & Holographic Brand Emblem
      if (!reduce) {
        for (let i = 0; i < palace.birds.length; i++) {
          const b = palace.birds[i];
          const t = elapsed * b.speed + b.phase;
          const bx = Math.cos(t) * b.radiusX;
          const bz = Math.sin(t) * b.radiusZ + b.centerZ;
          const by = b.altitude + Math.sin(t * 2.0) * 1.4;
          const nextT = t + 0.05;
          b.group.position.set(bx, by, bz);
          b.group.lookAt(Math.cos(nextT) * b.radiusX, by, Math.sin(nextT) * b.radiusZ + b.centerZ);
          const flap = Math.sin(elapsed * b.flapSpeed + b.phase) * 0.58;
          b.leftWing.rotation.z = flap;
          b.rightWing.rotation.z = -flap;
        }

        for (let i = 0; i < palace.clouds.length; i++) {
          const c = palace.clouds[i];
          c.mesh.position.x = c.baseX + Math.sin(elapsed * 0.038 * c.speed + i) * 26;
        }

        // Keep sky flashes & lightning off for consistent, glitch-free palace colors
        for (let i = 0; i < palace.cloudFlashes.length; i++) {
          palace.cloudFlashes[i].mat.opacity = 0;
        }
        for (let i = 0; i < palace.lightningBolts.length; i++) {
          palace.lightningBolts[i].mat.opacity = 0;
        }
        palace.lightningLight.intensity = 0;

        palace.cloudSparkles.rotation.y = elapsed * 0.01;

        for (let i = 0; i < palace.swayingTrees.length; i++) {
          const st = palace.swayingTrees[i];
          st.group.rotation.z = Math.sin(elapsed * 0.8 + st.phase) * st.amp;
        }

        for (let i = 0; i < palace.waterJets.length; i++) {
          const wj = palace.waterJets[i];
          wj.scale.y = 0.9 + Math.sin(elapsed * 5.2 + i * 0.9) * 0.12;
        }

        // Gentle candle flame motion only; keep lantern light intensity rock-steady (no color flicker)
        for (let i = 0; i < palace.flickers.length; i++) {
          const f = palace.flickers[i];
          const fl = 0.96 + Math.sin(elapsed * 5.2 + f.phase) * 0.04;
          f.flame.scale.y = f.baseScaleY * fl;
          if (f.light) f.light.intensity = f.baseIntensity;
        }

        for (let i = 0; i < palace.chandeliers.length; i++) {
          const ch = palace.chandeliers[i];
          ch.rotation.z = Math.sin(elapsed * 0.45 + i * 1.7) * 0.014;
          ch.rotation.y += dt * 0.03;
        }

        for (let i = 0; i < palace.floatingPanels.length; i++) {
          const fp = palace.floatingPanels[i];
          fp.mesh.position.y = fp.baseY + Math.sin(elapsed * 1.35 + fp.phase) * 0.14;
        }
        palace.floatingBrandEmblem.rotation.y += dt * 0.72;
        palace.floatingBrandEmblem.position.y = 3.2 + Math.sin(elapsed * 1.6) * 0.16;

        palace.particles.rotation.y = elapsed * 0.018;
        palace.particles.position.y = Math.sin(elapsed * 0.35) * 0.45;
      }

      if (!contextLost) {
        renderer.render(scene, camera);
      }

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointercancel', handlePointerCancel);
      renderer.domElement.removeEventListener('pointerleave', handlePointerCancel);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      controls.dispose();
      palace.markDisposed();
      palace.disposables.geometries.forEach((g) => g.dispose());
      palace.disposables.materials.forEach((m) => m.dispose());
      palace.disposables.textures.forEach((t) => t.dispose());
      textures.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D Luxury Palace"
      className="absolute inset-0 w-full h-full"
    />
  );
};
