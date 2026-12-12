"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export interface UniverseState {
  scrollProgress: number;
  scrollVelocity: number;
  activeProjectIndex: number; // 0 = KrishiMitra, 1 = PINN, 2 = GenZ
  fieldMode: "streamlines" | "vectors" | "contours";
}

interface FieldUniverseCanvasProps {
  stateRef: React.RefObject<UniverseState>;
  onModeChange?: (mode: UniverseState["fieldMode"]) => void;
  activeMode: UniverseState["fieldMode"];
}

// 1. Custom GLSL Parametric Venturi Channel Shell (Fresnel rim + analytical grid + traveling pulse)
const SHELL_VERT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uProbe;
  uniform float uProbeStrength;

  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec2 vChannelUv;
  varying float vLocalSpeed;

  float channelRadius(float x, float t) {
    float throat = 0.68 + 0.14 * sin(t * 0.7);
    return 1.78 - throat * exp(-(x * x) / 2.65);
  }

  void main() {
    // CylinderGeometry is oriented along Y by default; we rotated mesh Z by PI/2 so original Y -> local X
    float x = position.y;
    float angle = atan(position.z, position.x);
    float r = channelRadius(x, uTime);

    // Subtle probe breathing on shell wall
    vec2 diff = vec2(x, sin(angle) * r) - uProbe.xy;
    float probeBump = uProbeStrength * 0.24 * exp(-dot(diff, diff) * 0.75);
    float finalR = r + probeBump;

    vec3 displaced = vec3(cos(angle) * finalR, x, sin(angle) * finalR);

    // Approximate analytical normal for deformed parametric tube
    float drdx = (channelRadius(x + 0.05, uTime) - channelRadius(x - 0.05, uTime)) / 0.1;
    vec3 localNormal = normalize(vec3(cos(angle), -drdx, sin(angle)));

    vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * localNormal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    vChannelUv = vec2(x, angle);
    vLocalSpeed = clamp((1.78 / max(0.7, finalR) - 1.0) * 1.45, 0.0, 1.0);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const SHELL_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uDarkMix;

  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec2 vChannelUv;
  varying float vLocalSpeed;

  void main() {
    float fresnel = pow(1.0 - abs(dot(normalize(vNormalWorld), normalize(vViewDir))), 2.1);

    // Analytical parametric mesh rulings (rings along X + axial lines along theta)
    float xGridCoord = vChannelUv.x * 1.8;
    float tGridCoord = (vChannelUv.y / 3.14159265) * 8.0;

    float gx = abs(fract(xGridCoord - 0.5) - 0.5) / max(0.0001, fwidth(xGridCoord));
    float gt = abs(fract(tGridCoord - 0.5) - 0.5) / max(0.0001, fwidth(tGridCoord));
    float ringLine = 1.0 - min(gx, 1.0);
    float axialLine = 1.0 - min(gt, 1.0);
    float gridMask = max(ringLine * 0.85, axialLine * 0.55);

    // Traveling flow-pressure pulse through the constriction
    float pulse = exp(-pow(fract(vChannelUv.x * 0.14 - uTime * 0.28) - 0.5, 2.0) * 42.0);

    vec3 ink = vec3(0.09, 0.102, 0.094);
    vec3 paper = vec3(0.949, 0.945, 0.922);
    vec3 cobalt = vec3(0.192, 0.333, 0.851);
    vec3 cobaltBright = vec3(0.38, 0.54, 1.0);
    vec3 terracotta = vec3(0.851, 0.424, 0.298);

    vec3 baseGridCol = mix(ink, paper, uDarkMix);
    vec3 blueCol = mix(cobalt, cobaltBright, uDarkMix);

    vec3 col = mix(baseGridCol, blueCol, 0.45 + 0.55 * fresnel);
    col = mix(col, terracotta, clamp(vLocalSpeed * 0.65 + pulse * 0.65, 0.0, 1.0));

    float edgeFade = smoothstep(6.2, 4.6, abs(vChannelUv.x));
    float alpha = (fresnel * 0.34 + gridMask * 0.32 + pulse * 0.14) * edgeFade;

    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

// 2. Custom GLSL 3D Volumetric Ribbon Trails (real thick mesh strips!)
const RIBBON_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uVelocity;
  uniform vec3 uProbe;
  uniform float uProbeStrength;

  attribute float aEtaY;
  attribute float aEtaZ;
  attribute float aSeed;

  varying float vAlong;
  varying float vSpeed;
  varying float vSeed;

  float channelWidth(float x, float t) {
    float throat = 0.68 + 0.14 * sin(t * 0.7);
    return 1.78 - throat * exp(-(x * x) / 2.65);
  }

  void main() {
    float x = position.x;
    float hw = channelWidth(x, uTime);
    float baseY = aEtaY * hw;
    float baseZ = aEtaZ * hw * 0.82;

    // Gentle standing wave + scroll velocity ripple
    float wave = sin(x * 1.1 - uTime * 1.6 + aSeed * 6.28) * (0.045 + clamp(abs(uVelocity) * 0.012, 0.0, 0.18));
    baseY += wave;

    // Probe deflection
    vec2 diff = vec2(x, baseY) - uProbe.xy;
    float distSq = dot(diff, diff) + 0.18;
    float deflect = uProbeStrength * 0.44 * exp(-distSq * 0.75) / distSq;
    baseY += diff.y * deflect;

    // position.y holds the ribbon half-width (-1 or +1 scaled)
    vec3 finalPos = vec3(x, baseY + position.y, baseZ);

    vAlong = uv.x;
    vSpeed = clamp((1.78 / max(0.7, hw) - 1.0) * 1.5, 0.0, 1.0);
    vSeed = aSeed;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(finalPos, 1.0);
  }
`;

const RIBBON_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uDarkMix;
  uniform float uRibbonOpacity;

  varying float vAlong;
  varying float vSpeed;
  varying float vSeed;

  void main() {
    // Traveling signal packet along each ribbon
    float packet = smoothstep(0.18, 0.0, abs(fract(vAlong * 2.0 - uTime * (0.35 + vSeed * 0.2) + vSeed) - 0.5));
    float endFade = smoothstep(0.0, 0.12, vAlong) * smoothstep(1.0, 0.88, vAlong);

    vec3 ink = vec3(0.09, 0.102, 0.094);
    vec3 paper = vec3(0.949, 0.945, 0.922);
    vec3 cobalt = vec3(0.192, 0.333, 0.851);
    vec3 cobaltBright = vec3(0.38, 0.56, 1.0);
    vec3 terracotta = vec3(0.851, 0.424, 0.298);

    vec3 neutral = mix(ink, paper, uDarkMix);
    vec3 blue = mix(cobalt, cobaltBright, uDarkMix);

    vec3 col = mix(neutral, blue, 0.65);
    col = mix(col, terracotta, clamp(vSpeed * 0.7 + packet * 0.85, 0.0, 1.0));

    float alpha = endFade * uRibbonOpacity * (0.32 + 0.68 * packet);
    gl_FragColor = vec4(col, alpha);
  }
`;

// 3. Custom GLSL Curl-Inspired Tracer Particle Shader (crisp core + halo)
const PARTICLE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uVelocity;
  uniform float uDarkMix;
  uniform vec3 uProbe;
  uniform float uProbeStrength;
  uniform float uPixelRatio;

  attribute float aSeed;
  attribute float aBand;
  attribute float aSpeed;

  varying float vBand;
  varying float vAlpha;
  varying float vDarkMix;

  float channelWidth(float x, float t) {
    float throat = 0.68 + 0.14 * sin(t * 0.7);
    return 1.78 - throat * exp(-(x * x) / 2.65);
  }

  void main() {
    vBand = aBand;
    vDarkMix = uDarkMix;

    float span = 12.6;
    float baseX = mod(position.x + uTime * aSpeed * 1.25 + 6.3, span) - 6.3;
    float hw = channelWidth(baseX, uTime);

    float phase = aSeed * 6.28318 + baseX * 0.78 - uTime * 0.95;
    float curlY = sin(phase) * 0.12 + cos(baseX * 1.35 + uTime * 0.65) * 0.06;
    float curlZ = cos(phase * 1.3) * 0.16;

    float y = position.y * hw + curlY;
    float z = position.z * (0.65 + 0.35 * hw) + curlZ;

    y += sin(baseX * 0.9 + uTime * 2.0) * clamp(abs(uVelocity) * 0.015, 0.0, 0.28);

    vec2 diff = vec2(baseX, y) - uProbe.xy;
    float distSq = dot(diff, diff) + 0.18;
    float deflect = uProbeStrength * 0.45 * exp(-distSq * 0.75) / distSq;
    y += diff.y * deflect;
    z += 0.38 * uProbeStrength * exp(-distSq * 0.9);

    vec4 mvPosition = modelViewMatrix * vec4(baseX, y, z, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float edgeFade = smoothstep(6.3, 4.6, abs(baseX));
    vAlpha = edgeFade * (0.55 + 0.45 * (1.0 - abs(position.y) * 0.45));

    float baseSize = aBand > 1.5 ? 46.0 : (aBand > 0.5 ? 34.0 : 22.0);
    gl_PointSize = baseSize * uPixelRatio * (1.0 / max(1.0, -mvPosition.z));
  }
`;

const PARTICLE_FRAG = /* glsl */ `
  varying float vBand;
  varying float vAlpha;
  varying float vDarkMix;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float core = smoothstep(0.28, 0.06, d);
    float halo = smoothstep(0.5, 0.15, d) * 0.45;
    float intensity = clamp(core + halo, 0.0, 1.0);

    vec3 inkLight = vec3(0.09, 0.102, 0.094);
    vec3 paperDark = vec3(0.949, 0.945, 0.922);
    vec3 cobalt = vec3(0.192, 0.333, 0.851);
    vec3 cobaltBright = vec3(0.38, 0.56, 1.0);
    vec3 terracotta = vec3(0.851, 0.424, 0.298);

    vec3 neutral = mix(inkLight, paperDark, vDarkMix);
    vec3 blueTone = mix(cobalt, cobaltBright, vDarkMix);

    vec3 col = neutral;
    if (vBand > 1.5) {
      col = terracotta;
    } else if (vBand > 0.5) {
      col = blueTone;
    }

    gl_FragColor = vec4(col, intensity * vAlpha * mix(0.88, 0.96, vDarkMix));
  }
`;

// 4. Custom GLSL Isoline Contour Manifold Shader
const MANIFOLD_VERT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uProbe;
  uniform float uProbeStrength;

  varying float vElevation;
  varying float vEdge;

  void main() {
    vec3 pos = position;
    float x = pos.x;
    float y = pos.y;

    float throat = exp(-(x * x) / 3.2);
    float streamRipple = sin(x * 1.15 - uTime * 1.35) * cos(y * 1.1 + uTime * 0.5) * 0.24;
    float wallProfile = (1.0 - smoothstep(0.0, 3.6, abs(y))) * (0.48 + 0.92 * throat);

    vec2 diff = vec2(x, y) - uProbe.xy;
    float probeBump = uProbeStrength * 0.48 * exp(-dot(diff, diff) * 0.85);

    float elev = wallProfile + streamRipple + probeBump;
    pos.z += elev * 0.78;

    vElevation = elev;
    vEdge = smoothstep(1.0, 0.76, abs(uv.x * 2.0 - 1.0)) * smoothstep(1.0, 0.76, abs(uv.y * 2.0 - 1.0));

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const MANIFOLD_FRAG = /* glsl */ `
  uniform float uDarkMix;
  uniform float uContourOpacity;

  varying float vElevation;
  varying float vEdge;

  void main() {
    float scaled = vElevation * 11.0;
    float grid = abs(fract(scaled - 0.5) - 0.5) / max(0.0001, fwidth(scaled));
    float line = 1.0 - min(grid, 1.0);

    vec3 inkLight = vec3(0.09, 0.102, 0.094);
    vec3 paperDark = vec3(0.949, 0.945, 0.922);
    vec3 cobalt = vec3(0.24, 0.40, 0.92);
    vec3 terracotta = vec3(0.851, 0.424, 0.298);

    vec3 baseCol = mix(inkLight, paperDark, uDarkMix);
    vec3 accentCol = mix(cobalt, terracotta, smoothstep(0.55, 1.25, vElevation));
    vec3 finalCol = mix(baseCol, accentCol, 0.65);

    float alpha = line * vEdge * uContourOpacity;
    if (alpha < 0.01) discard;

    gl_FragColor = vec4(finalCol, alpha);
  }
`;

function StaticUniverseBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F2F1EB]"
    >
      <div className="bg-instrument-grid h-full w-full opacity-55" />
    </div>
  );
}

export function FieldUniverseCanvas({
  stateRef,
  onModeChange,
  activeMode,
}: FieldUniverseCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const hudPillRef = useRef<HTMLDivElement>(null);
  const hudChapterRef = useRef<HTMLSpanElement>(null);
  const hudTelemetryRef = useRef<HTMLSpanElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      queueMicrotask(() => setFallback(true));
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setFallback(true));
      return;
    }

    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      100
    );
    camera.position.set(0.85, 0.95, 7.25);

    // 1. Camera Spline Choreography across the 4 Chapters (closer, bolder, cinematic!)
    const cameraPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.85, 0.95, 7.25),  // Ch 1: Hero — monumental 3D channel framing right side
      new THREE.Vector3(0.0, 0.2, 4.6),     // Ch 2: Equation — fly right into the Venturi throat
      new THREE.Vector3(-0.7, 3.8, 6.8),    // Ch 3: Systems — elevated axonometric signature view
      new THREE.Vector3(0.0, 1.0, 8.2),     // Ch 4: Horizon — calm laminar perspective
    ]);

    const cameraTargetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.35, -0.05, 0.0), // Ch 1 offset left so 3D channel fills right 60% of hero
      new THREE.Vector3(0.0, 0.0, -0.8),    // Ch 2 focus down throat
      new THREE.Vector3(0.4, -0.2, 0.0),    // Ch 3 frame topological sculptures on right
      new THREE.Vector3(0.0, 0.05, 0.0),    // Ch 4 balanced horizon
    ]);

    const channelHalfWidth = (x: number, t: number) => {
      const throat = 0.68 + 0.14 * Math.sin(t * 0.7);
      return 1.78 - throat * Math.exp(-(x * x) / 2.65);
    };

    // 2. Sculptural 3D Parametric Channel Shell (Cylinder rotated along X + GLSL Fresnel & Grid)
    const shellGeom = new THREE.CylinderGeometry(
      1,
      1,
      12.4,
      isMobile ? 28 : 44,
      isMobile ? 48 : 84,
      true
    );
    const shellUniforms = {
      uTime: { value: 0 },
      uDarkMix: { value: 0 },
      uProbe: { value: new THREE.Vector3() },
      uProbeStrength: { value: 0 },
    };
    const shellMat = new THREE.ShaderMaterial({
      vertexShader: SHELL_VERT,
      fragmentShader: SHELL_FRAG,
      uniforms: shellUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const shellMesh = new THREE.Mesh(shellGeom, shellMat);
    shellMesh.rotation.z = -Math.PI / 2;
    shellMesh.frustumCulled = false;
    scene.add(shellMesh);

    // 3. 3D Volumetric Ribbon Trails (merged single draw call!)
    const ribbonCount = isMobile ? 10 : 18;
    const ribbonSegs = isMobile ? 56 : 84;
    const ribbonHalfThick = 0.022;

    const totalVerts = ribbonCount * (ribbonSegs + 1) * 2;
    const rPos = new Float32Array(totalVerts * 3);
    const rUv = new Float32Array(totalVerts * 2);
    const rEtaY = new Float32Array(totalVerts);
    const rEtaZ = new Float32Array(totalVerts);
    const rSeed = new Float32Array(totalVerts);
    const rIndices: number[] = [];

    let vOffset = 0;
    for (let r = 0; r < ribbonCount; r++) {
      const angle = (r / ribbonCount) * Math.PI * 2;
      const radialFrac = 0.25 + ((r % 3) / 3) * 0.58;
      const etaY = Math.sin(angle) * radialFrac;
      const etaZ = Math.cos(angle) * radialFrac;
      const seed = (r * 0.6180339) % 1;

      for (let s = 0; s <= ribbonSegs; s++) {
        const u = s / ribbonSegs;
        const x = -6.0 + u * 12.0;

        for (let side = 0; side < 2; side++) {
          const i = vOffset++;
          rPos[i * 3] = x;
          rPos[i * 3 + 1] = side === 0 ? -ribbonHalfThick : ribbonHalfThick;
          rPos[i * 3 + 2] = 0;

          rUv[i * 2] = u;
          rUv[i * 2 + 1] = side;

          rEtaY[i] = etaY;
          rEtaZ[i] = etaZ;
          rSeed[i] = seed;
        }

        if (s < ribbonSegs) {
          const base = vOffset - 2;
          rIndices.push(base, base + 1, base + 2);
          rIndices.push(base + 1, base + 3, base + 2);
        }
      }
    }

    const ribbonGeom = new THREE.BufferGeometry();
    ribbonGeom.setAttribute("position", new THREE.BufferAttribute(rPos, 3));
    ribbonGeom.setAttribute("uv", new THREE.BufferAttribute(rUv, 2));
    ribbonGeom.setAttribute("aEtaY", new THREE.BufferAttribute(rEtaY, 1));
    ribbonGeom.setAttribute("aEtaZ", new THREE.BufferAttribute(rEtaZ, 1));
    ribbonGeom.setAttribute("aSeed", new THREE.BufferAttribute(rSeed, 1));
    ribbonGeom.setIndex(rIndices);
    ribbonGeom.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 100);

    const ribbonUniforms = {
      uTime: { value: 0 },
      uVelocity: { value: 0 },
      uDarkMix: { value: 0 },
      uProbe: { value: new THREE.Vector3() },
      uProbeStrength: { value: 0 },
      uRibbonOpacity: { value: 0.92 },
    };
    const ribbonMat = new THREE.ShaderMaterial({
      vertexShader: RIBBON_VERT,
      fragmentShader: RIBBON_FRAG,
      uniforms: ribbonUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeom, ribbonMat);
    ribbonMesh.frustumCulled = false;
    scene.add(ribbonMesh);

    // 4. GLSL Curl-Noise Tracer Particle System (1 draw call)
    const particleCount = isMobile ? 750 : 2100;
    const pPos = new Float32Array(particleCount * 3);
    const pSeed = new Float32Array(particleCount);
    const pBand = new Float32Array(particleCount);
    const pSpeed = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 12.6;
      pPos[i * 3 + 1] = (Math.random() * 2 - 1) * 0.9;
      pPos[i * 3 + 2] = (Math.random() * 2 - 1) * 0.9;
      pSeed[i] = Math.random();
      pBand[i] = i % 13 === 0 ? 2.0 : i % 5 === 0 ? 1.0 : 0.0;
      pSpeed[i] = 0.72 + Math.random() * 0.72;
    }

    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    particleGeom.setAttribute("aSeed", new THREE.BufferAttribute(pSeed, 1));
    particleGeom.setAttribute("aBand", new THREE.BufferAttribute(pBand, 1));
    particleGeom.setAttribute("aSpeed", new THREE.BufferAttribute(pSpeed, 1));
    particleGeom.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 100);

    const particleUniforms = {
      uTime: { value: 0 },
      uVelocity: { value: 0 },
      uDarkMix: { value: 0 },
      uProbe: { value: new THREE.Vector3() },
      uProbeStrength: { value: 0 },
      uPixelRatio: { value: dpr },
    };

    const particleMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      uniforms: particleUniforms,
      transparent: true,
      depthWrite: false,
    });

    const particlePoints = new THREE.Points(particleGeom, particleMat);
    particlePoints.frustumCulled = false;
    scene.add(particlePoints);

    // 5. Custom GLSL Isoline Contour Manifold
    const manifoldGeom = new THREE.PlaneGeometry(
      14.5,
      6.8,
      isMobile ? 48 : 88,
      isMobile ? 22 : 40
    );
    const manifoldUniforms = {
      uTime: { value: 0 },
      uProbe: { value: new THREE.Vector3() },
      uProbeStrength: { value: 0 },
      uDarkMix: { value: 0 },
      uContourOpacity: { value: 0.34 },
    };
    const manifoldMat = new THREE.ShaderMaterial({
      vertexShader: MANIFOLD_VERT,
      fragmentShader: MANIFOLD_FRAG,
      uniforms: manifoldUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const manifoldMesh = new THREE.Mesh(manifoldGeom, manifoldMat);
    manifoldMesh.rotation.x = -Math.PI * 0.36;
    manifoldMesh.position.set(0, -1.78, -0.35);
    scene.add(manifoldMesh);

    // 6. Instanced 3D Vector Field Needles
    const vecCols = isMobile ? 9 : 14;
    const vecRows = isMobile ? 4 : 6;
    const vecCount = vecCols * vecRows;
    const vecGeom = new THREE.ConeGeometry(0.036, 0.38, 6);
    vecGeom.rotateZ(-Math.PI / 2);
    const vecMat = new THREE.MeshBasicMaterial({
      color: 0x3155d9,
      transparent: true,
      opacity: 0.2,
    });
    const vectorMesh = new THREE.InstancedMesh(vecGeom, vecMat, vecCount);
    scene.add(vectorMesh);

    // 7. Chapter 3 Topological Project Signature Sculptures (bolder, larger, unmistakable)
    const sigGroup = new THREE.Group();
    sigGroup.position.set(1.5, 0.1, 0.4);
    scene.add(sigGroup);

    const sigMat = new THREE.MeshBasicMaterial({
      color: 0x3155d9,
      wireframe: true,
      transparent: true,
      opacity: 0,
    });

    const sigGeo0 = new THREE.CylinderGeometry(1.15, 1.65, 0.65, 22, 3, true); // KrishiMitra terrain contour
    const sigGeo1 = new THREE.TorusKnotGeometry(1.05, 0.28, 84, 14, 2, 3);     // PINN fluid manifold knot
    const sigGeo2 = new THREE.IcosahedronGeometry(1.28, 1);                    // GenZ attention lattice

    const sigMeshes = [
      new THREE.Mesh(sigGeo0, sigMat.clone()),
      new THREE.Mesh(sigGeo1, sigMat.clone()),
      new THREE.Mesh(sigGeo2, sigMat.clone()),
    ];
    sigMeshes.forEach((m, idx) => {
      m.scale.setScalar(idx === 0 ? 1 : 0.001);
      sigGroup.add(m);
    });

    // Cartesian Reference Grid
    const grid = new THREE.GridHelper(18, 28, 0x777a73, 0x777a73);
    grid.position.y = -2.25;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.2;
    scene.add(grid);

    // Pointer Raycaster onto z = 0
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const pointerOffset = { x: 0, y: 0 };
    const probe = { x: 0, y: 0, active: false, strength: 0 };
    const hitPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hitPoint = new THREE.Vector3();

    // Cached viewport: reading innerWidth/innerHeight every pointer move
    // and every animation frame forces layout work on the hot path.
    let vw = window.innerWidth;
    let vh = Math.max(1, window.innerHeight);

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, vw)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, vh)) * 2 - 1;
      pointerOffset.x = nx * 0.42;
      pointerOffset.y = -ny * 0.26;

      pointerNdc.set(nx, -ny);
      raycaster.setFromCamera(pointerNdc, camera);
      if (raycaster.ray.intersectPlane(hitPlane, hitPoint)) {
        probe.x = THREE.MathUtils.clamp(hitPoint.x, -6.0, 6.0);
        probe.y = THREE.MathUtils.clamp(hitPoint.y, -2.5, 2.5);
        probe.active = true;
      }
    };

    const onPointerLeave = () => {
      pointerOffset.x = 0;
      pointerOffset.y = 0;
      probe.active = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    let dampedProgress = 0;
    let dampedDarkMix = 0;
    let hudChapters: Array<{ label: string; el: Element }> | null = null;
    let hudFrame = 0;
    const camPos = new THREE.Vector3(0.85, 0.95, 7.25);
    const camTarget = new THREE.Vector3(-1.35, -0.05, 0.0);
    const samplePos = new THREE.Vector3();
    const sampleTarget = new THREE.Vector3();
    const dummy = new THREE.Object3D();

    const colorCobalt = new THREE.Color(0x3155d9);
    const colorTerracotta = new THREE.Color(0xd96c4c);

    let isTabVisible = document.visibilityState === "visible";
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      if (!isTabVisible) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      const { scrollProgress, scrollVelocity, activeProjectIndex, fieldMode } =
        stateRef.current;

      dampedProgress = THREE.MathUtils.damp(dampedProgress, scrollProgress, 5.5, dt);
      const targetDark =
        THREE.MathUtils.smoothstep(dampedProgress, 0.2, 0.34) *
        (1.0 - THREE.MathUtils.smoothstep(dampedProgress, 0.48, 0.62));
      dampedDarkMix = THREE.MathUtils.damp(dampedDarkMix, targetDark, 5.0, dt);

      const aspect = vw / vh;
      const portraitZoomOut =
        aspect < 1 ? THREE.MathUtils.clamp(1.05 / aspect, 1.12, 1.95) : 1.0;

      cameraPosCurve.getPointAt(THREE.MathUtils.clamp(dampedProgress, 0, 1), samplePos);
      cameraTargetCurve.getPointAt(THREE.MathUtils.clamp(dampedProgress, 0, 1), sampleTarget);

      const targetCenterX = aspect < 0.85 ? 0.0 : sampleTarget.x;
      const posCenterX = aspect < 0.85 ? 0.0 : samplePos.x;

      camPos.x = THREE.MathUtils.damp(camPos.x, posCenterX + pointerOffset.x, 4.5, dt);
      camPos.y = THREE.MathUtils.damp(camPos.y, samplePos.y + pointerOffset.y, 4.5, dt);
      camPos.z = THREE.MathUtils.damp(camPos.z, samplePos.z * portraitZoomOut, 4.5, dt);

      camTarget.x = THREE.MathUtils.damp(camTarget.x, targetCenterX, 5.0, dt);
      camTarget.y = THREE.MathUtils.damp(camTarget.y, sampleTarget.y, 5.0, dt);
      camTarget.z = THREE.MathUtils.damp(camTarget.z, sampleTarget.z, 5.0, dt);

      camera.position.copy(camPos);
      camera.lookAt(camTarget);

      probe.strength = THREE.MathUtils.damp(probe.strength, probe.active ? 1 : 0, 7.0, dt);

      // Update Shell, Ribbon, Particle, and Manifold uniforms
      shellUniforms.uTime.value = elapsed;
      shellUniforms.uDarkMix.value = dampedDarkMix;
      shellUniforms.uProbe.value.set(probe.x, probe.y, 0);
      shellUniforms.uProbeStrength.value = probe.strength;

      ribbonUniforms.uTime.value = elapsed;
      ribbonUniforms.uVelocity.value = scrollVelocity;
      ribbonUniforms.uDarkMix.value = dampedDarkMix;
      ribbonUniforms.uProbe.value.set(probe.x, probe.y, 0);
      ribbonUniforms.uProbeStrength.value = probe.strength;
      ribbonUniforms.uRibbonOpacity.value = THREE.MathUtils.damp(
        ribbonUniforms.uRibbonOpacity.value,
        fieldMode === "streamlines" ? 0.96 : 0.42,
        5.0,
        dt
      );

      particleUniforms.uTime.value = elapsed;
      particleUniforms.uVelocity.value = scrollVelocity;
      particleUniforms.uDarkMix.value = dampedDarkMix;
      particleUniforms.uProbe.value.set(probe.x, probe.y, 0);
      particleUniforms.uProbeStrength.value = probe.strength;

      manifoldUniforms.uTime.value = elapsed;
      manifoldUniforms.uProbe.value.set(probe.x, probe.y, 0);
      manifoldUniforms.uProbeStrength.value = probe.strength;
      manifoldUniforms.uDarkMix.value = dampedDarkMix;
      const targetContourOp =
        fieldMode === "contours" ? 0.72 : 0.24 + dampedDarkMix * 0.28;
      manifoldUniforms.uContourOpacity.value = THREE.MathUtils.damp(
        manifoldUniforms.uContourOpacity.value,
        targetContourOp,
        5.0,
        dt
      );

      // Vector Field InstancedMesh
      const vecTargetOp =
        fieldMode === "vectors" ? 0.85 : 0.05 + dampedDarkMix * 0.1;
      vecMat.opacity = THREE.MathUtils.damp(vecMat.opacity, vecTargetOp, 5.0, dt);
      vectorMesh.visible = vecMat.opacity > 0.02;
      if (vectorMesh.visible) {
        let idx = 0;
        const throatSlope = 0.68 + 0.14 * Math.sin(elapsed * 0.7);
        for (let r = 0; r < vecRows; r++) {
          const eta = ((r + 0.5) / vecRows) * 2 - 1;
          for (let c = 0; c < vecCols; c++) {
            const x = -4.8 + (c / (vecCols - 1)) * 9.6;
            const hw = channelHalfWidth(x, elapsed);
            const slope = throatSlope * ((2 * x) / 2.65) * Math.exp(-(x * x) / 2.65);
            const y = eta * hw * 0.88;
            const angle = Math.atan(eta * slope);

            dummy.position.set(x, y, 0.12);
            dummy.rotation.set(0, 0, angle);
            const speedScale = 0.85 + (1.78 / Math.max(0.8, hw) - 1.0) * 0.75;
            dummy.scale.set(speedScale, 1, 1);
            dummy.updateMatrix();
            vectorMesh.setMatrixAt(idx, dummy.matrix);
            idx++;
          }
        }
        vectorMesh.instanceMatrix.needsUpdate = true;
      }

      // Chapter 3 Project Topological Signatures
      const sigVis =
        THREE.MathUtils.smoothstep(dampedProgress, 0.44, 0.6) *
        (1.0 - THREE.MathUtils.smoothstep(dampedProgress, 0.84, 0.96));
      sigGroup.rotation.y = elapsed * 0.32;
      sigGroup.rotation.x = Math.sin(elapsed * 0.38) * 0.18;
      sigMeshes.forEach((mesh, idx) => {
        const targetScale = idx === activeProjectIndex ? 1.0 : 0.001;
        const s = THREE.MathUtils.damp(mesh.scale.x, targetScale, 7.0, dt);
        mesh.scale.setScalar(s);
        const mMat = mesh.material as THREE.MeshBasicMaterial;
        mMat.opacity = sigVis * (idx === activeProjectIndex ? 0.45 : 0.0);
        mMat.color.copy(idx === 2 ? colorTerracotta : colorCobalt);
      });

      // Live HUD telemetry update — chapter from the section actually in view.
      // Throttled: getBoundingClientRect() every frame is forced layout on
      // the render hot path. ~10Hz is indistinguishable for a text readout,
      // and unchanged strings never touch the DOM.
      if (hudChapterRef.current && hudTelemetryRef.current) {
        hudFrame += 1;
        if (hudFrame % 6 === 0) {
        if (!hudChapters || hudFrame % 90 === 0) {
          const lookup: Array<[string, string]> = [
            ["01 · FIELD", '[aria-labelledby="hero-heading"]'],
            ["02 · EQUATION", '[aria-labelledby="chapter-equation-heading"]'],
            ["03 · SYSTEMS", '[aria-labelledby="home-index-heading"]'],
            ["04 · PORTAL", "#home-portals"],
          ];
          hudChapters = lookup
            .map(([label, selector]) => {
              const el = document.querySelector(selector);
              return el ? { label, el } : null;
            })
            .filter((c): c is { label: string; el: Element } => c !== null);
        }
        let ch = "01 · FIELD";
        const midY = vh * 0.45;
        for (const chapter of hudChapters) {
          if (chapter.el.getBoundingClientRect().top <= midY) ch = chapter.label;
        }
        if (hudChapterRef.current.textContent !== ch) {
          hudChapterRef.current.textContent = ch;
        }

        const hwHere = channelHalfWidth(probe.active ? probe.x : 0, elapsed);
        const relVel = 1.78 / Math.max(0.7, hwHere);
        const telemetry = probe.active
          ? `PROBE (${probe.x.toFixed(1)}, ${probe.y.toFixed(1)}) · |u|/u₀=${relVel.toFixed(2)}`
          : `δ=${hwHere.toFixed(2)} · |u|/u₀=${relVel.toFixed(2)}`;
        if (hudTelemetryRef.current.textContent !== telemetry) {
          hudTelemetryRef.current.textContent = telemetry;
        }
        }
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    const onVisibilityChange = () => {
      isTabVisible = document.visibilityState === "visible";
      if (isTabVisible && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(animate);
      } else if (!isTabVisible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    let resizeRaf = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        hudChapters = null;
        vw = window.innerWidth;
        vh = Math.max(1, window.innerHeight);
        camera.aspect = vw / vh;
        camera.updateProjectionMatrix();
        const nextDpr = Math.min(window.devicePixelRatio || 1, vw < 768 ? 1.5 : 2);
        renderer.setPixelRatio(nextDpr);
        particleUniforms.uPixelRatio.value = nextDpr;
        renderer.setSize(vw, vh);
      });
    };
    window.addEventListener("resize", onResize);

    const hideTargets = [
      document.querySelector("footer"),
      document.querySelector("#home-portals"),
    ].filter((el): el is Element => el !== null);
    let footerObserver: IntersectionObserver | null = null;
    if (hideTargets.length > 0 && hudPillRef.current) {
      const intersecting = new Set<Element>();
      footerObserver = new IntersectionObserver(
        (entries) => {
          if (!hudPillRef.current) return;
          for (const entry of entries) {
            if (entry.isIntersecting) intersecting.add(entry.target);
            else intersecting.delete(entry.target);
          }
          const pill = hudPillRef.current as HTMLElement & { inert?: boolean };
          if (intersecting.size > 0) {
            pill.style.opacity = "0";
            pill.style.pointerEvents = "none";
            pill.inert = true;
          } else {
            pill.style.opacity = "1";
            pill.style.pointerEvents = "auto";
            pill.inert = false;
          }
        },
        { threshold: 0.05 }
      );
      hideTargets.forEach((el) => footerObserver?.observe(el));
    }

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      if (footerObserver) footerObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);

      shellGeom.dispose();
      shellMat.dispose();
      ribbonGeom.dispose();
      ribbonMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      manifoldGeom.dispose();
      manifoldMat.dispose();
      vecGeom.dispose();
      vecMat.dispose();
      sigGeo0.dispose();
      sigGeo1.dispose();
      sigGeo2.dispose();
      sigMeshes.forEach((m) => (m.material as THREE.Material).dispose());
      sigMat.dispose();
      (grid.material as THREE.Material).dispose();
      grid.geometry.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [stateRef]);

  if (fallback) {
    return <StaticUniverseBackdrop />;
  }

  return (
    <>
      <div
        ref={mountRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      />

      {/* Responsive Instrument Control Pill */}
      <div
        ref={hudPillRef}
        className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5 border border-[#171A18]/20 bg-[#F2F1EB]/92 px-3 py-1.5 backdrop-blur-md transition-opacity duration-200 lg:bottom-5 lg:left-auto lg:right-5 lg:translate-x-0 lg:gap-3 lg:px-3.5 lg:py-2"
      >
        <span
          ref={hudChapterRef}
          className="whitespace-nowrap font-mono text-[10px] font-medium tracking-[0.1em] text-[#171A18]"
        >
          01 · FIELD
        </span>
        <span className="h-3 w-px bg-[#171A18]/20" aria-hidden="true" />
        <div className="flex items-center gap-1" role="group" aria-label="3D field mode">
          {(
            [
              { id: "streamlines", label: "FLOW" },
              { id: "vectors", label: "VEC" },
              { id: "contours", label: "ISO" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={activeMode === opt.id}
              onClick={() => onModeChange?.(opt.id)}
              className={`px-1.5 py-0.5 font-mono text-[9px] tracking-[0.08em] transition-colors ${
                activeMode === opt.id
                  ? "bg-[#171A18] text-[#F2F1EB]"
                  : "text-[#777A73] hover:text-[#171A18]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <span className="hidden h-3 w-px bg-[#171A18]/20 sm:inline-block" aria-hidden="true" />
        <span
          ref={hudTelemetryRef}
          className="hidden w-[195px] whitespace-nowrap text-right font-mono text-[10px] tabular-nums text-[#3155D9] sm:inline-block"
        >
          δ=1.10 · |u|/u₀=1.62
        </span>
      </div>
    </>
  );
}
