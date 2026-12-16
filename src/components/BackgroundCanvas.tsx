'use client';

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type BackgroundCanvasProps = {
  isDark?: boolean;
};

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    syncPreference();
    mediaQuery.addEventListener("change", syncPreference);

    return () => {
      mediaQuery.removeEventListener("change", syncPreference);
    };
  }, []);

  return prefersReducedMotion;
}

function usePageVisibility() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const sync = () => setVisible(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  return visible;
}

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec2 uResolution;
  uniform float uDark;
  uniform float uPixelRatio;
  uniform float uReveal;
  varying vec2 vUv;

  mat2 rotate2d(float angle) {
    float s = sin(angle);
    float c = cos(angle);
    return mat2(c, -s, s, c);
  }

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  vec2 hash2(vec2 p) {
    return vec2(
      hash(p + vec2(17.0, 3.1)),
      hash(p + vec2(9.2, 27.4))
    );
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));

    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;

    for (int i = 0; i < 4; i++) {
      value += amplitude * noise(p);
      p = p * 2.08 + vec2(13.1, 7.7);
      amplitude *= 0.5;
    }

    return value;
  }

  float particleLayer(
    vec2 fragCoord,
    float density,
    float cellSize,
    float radius,
    float seed
  ) {
    vec2 grid = fragCoord / cellSize;
    vec2 cell = floor(grid);
    vec2 local = fract(grid);
    float layer = 0.0;

    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 offset = vec2(float(x), float(y));
        vec2 id = cell + offset + seed;
        vec2 jitter = hash2(id);
        float activation = hash(id + vec2(3.7, 5.1));
        float keep = step(1.0 - density * 0.95, activation);
        vec2 point = offset + jitter - local;
        float dist = length(point);
        float dot = (1.0 - smoothstep(radius * 0.18, radius, dist));
        layer = max(layer, dot * keep);
      }
    }

    return layer;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
    float t = uTime;

    vec2 orbitCenter = vec2(0.12, 0.04);
    vec2 centered = p - orbitCenter;
    float radius = length(centered);
    float vortexMask = (1.0 - smoothstep(0.1, 1.2, radius));
    float orbitAngle = t * 0.78;
    float swirlAngle = orbitAngle * (0.2 + vortexMask * 1.35);
    vec2 tangent = vec2(-centered.y, centered.x) / max(radius, 0.001);
    vec2 orbitOffset = vec2(cos(orbitAngle), sin(orbitAngle)) * vec2(0.03, 0.02);
    vec2 vortexOffset = tangent * vortexMask * (0.04 + 0.02 * sin(orbitAngle * 0.6));
    vec2 rotatedField = rotate2d(swirlAngle) * centered;

    vec2 warpA = vec2(
      fbm(rotatedField * 1.2 + vec2(1.7, 9.2)),
      fbm(rotatedField * 1.2 + vec2(8.3, 2.8))
    );

    vec2 warpB = vec2(
      fbm((rotatedField + (warpA - 0.5) * 0.6) * 1.6 + vec2(4.9, 1.2)),
      fbm((rotatedField - (warpA - 0.5) * 0.6) * 1.6 + vec2(7.1, 6.4))
    );

    vec2 fieldUv = rotatedField + orbitOffset + vortexOffset + (warpA - 0.5) * 0.28 + (warpB - 0.5) * 0.12;

    // Curved arms advance with distance from the core. Angular gaps and
    // unequal widths keep the dust from closing into concentric bands.
    vec2 armSpace = fieldUv * vec2(0.84, 1.14);
    float armRadius = length(armSpace);
    float angle = atan(armSpace.y, armSpace.x + 0.00001);
    float bend = 4.5 + 0.64 * sin(t * 0.94);
    float phase = angle - armRadius * bend + 0.38 * sin(angle * 3.0 - t * 0.8);
    float armA = smoothstep(0.12, 0.9, cos(phase));
    float armB = smoothstep(0.05, 0.88, cos(phase + 2.62)) * 0.69;
    float brokenA = mix(0.22, 1.0, smoothstep(-0.6, 0.65, cos(angle + 1.16)));
    float brokenB = mix(0.25, 1.0, smoothstep(-0.6, 0.65, cos(angle - 2.26)));
    float envelope = smoothstep(0.07, 0.24, armRadius) *
      (1.0 - smoothstep(0.54, 0.98, armRadius));
    float arms = max(armA * brokenA, armB * brokenB) * envelope;

    float field = fbm(fieldUv * 1.95 + vec2(2.7, 0.6));
    float detail = fbm(fieldUv * 3.1 + vec2(9.4, 3.1));
    float density = smoothstep(0.27, 0.86, field * 0.67 + detail * 0.18 + arms * 0.89);

    float calmCenter = 1.0 - smoothstep(0.0, 0.48, length((p - orbitCenter) * vec2(0.82, 1.0)));
    density *= 1.0 - calmCenter * 0.58;
    density = clamp(density, 0.0, 1.0);

    vec2 pixel = gl_FragCoord.xy / uPixelRatio;
    vec2 pixelCenter = uResolution * vec2(0.56, 0.54);
    vec2 relativePixel = pixel - pixelCenter;
    float angularDrift = t * 0.42 + sin(t * 1.8) * 0.035;
    vec2 nearOrbit = rotate2d(angularDrift) * relativePixel + pixelCenter;
    vec2 farOrbit = rotate2d(angularDrift * 0.49) * relativePixel + pixelCenter;
    float particlesNear = particleLayer(nearOrbit, density, 4.2, 0.26, 0.0);
    float particlesFar = particleLayer(farOrbit + vec2(37.0, 19.0), 0.14 + density * 0.55, 7.8, 0.18, 13.0) * 0.4;
    float particles = particlesNear + particlesFar;

    float haze = arms * smoothstep(0.28, 0.82, field) * 0.032;
    float depthFade = (1.0 - smoothstep(0.2, 1.2, length(p)));

    vec3 lightBase = vec3(0.94, 0.94, 0.93);
    vec3 darkBase = vec3(0.04, 0.04, 0.05);
    vec3 lightDots = vec3(0.08, 0.08, 0.09);
    vec3 darkDots = vec3(0.93, 0.92, 0.90);

    vec3 background = mix(lightBase, darkBase, uDark);
    vec3 dotColor = mix(lightDots, darkDots, uDark);

    float textSpace = 1.0 - smoothstep(0.45, 1.15, length(p / vec2(0.52, 0.28)));
    float particleAlpha = mix(0.11, 0.73, density) * particles * depthFade * uReveal * mix(1.0, 0.38, textSpace);
    vec3 color = mix(background, dotColor, particleAlpha + haze);

    gl_FragColor = vec4(color, 1.0);
  }
`;

function ShaderPlane({
  isDark = false,
  prefersReducedMotion = false,
}: BackgroundCanvasProps & { prefersReducedMotion?: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(0, 0) },
      uDark: { value: 0 },
      uPixelRatio: { value: 1 },
      uReveal: { value: 0.88 },
    }),
    []
  );

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const material = meshRef.current.material as THREE.ShaderMaterial;
    if (!prefersReducedMotion) {
      elapsedRef.current += Math.max(0, Math.min(delta, 0.12));
    }
    material.uniforms.uTime.value = prefersReducedMotion ? 0 : elapsedRef.current * 0.52;
    material.uniforms.uReveal.value = prefersReducedMotion
      ? 0.85
      : 0.88 + 0.12 * Math.min(elapsedRef.current / 0.5, 1);
    material.uniforms.uPixelRatio.value = state.gl.getPixelRatio();
    material.uniforms.uResolution.value.set(state.size.width, state.size.height);
    material.uniforms.uDark.value = isDark ? 1 : 0;
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        vertexShader={vertexShader}
      />
    </mesh>
  );
}

export default function BackgroundCanvas({ isDark = false }: BackgroundCanvasProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const visible = usePageVisibility();

  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 1] }}
        dpr={[1, 1.2]}
        frameloop={!visible || prefersReducedMotion ? "demand" : "always"}
        performance={{ min: 0.5 }}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        style={{ background: "transparent" }}
      >
        <ShaderPlane isDark={isDark} prefersReducedMotion={prefersReducedMotion} />
      </Canvas>
    </div>
  );
}
