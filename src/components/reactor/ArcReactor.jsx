import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

/* ---------------------------------------------------------------
 * Arc-reactor energy core — fully procedural, no external assets.
 * Hold the mouse / finger on it to "overcharge" the core.
 * ------------------------------------------------------------- */

const CYAN = new THREE.Color("#4fe9ff");
const HOT = new THREE.Color(2.2, 5.5, 6.5); // > 1 => picked up by bloom
const METAL = "#1a2633";
const easeOutCubic = (t) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);

// Shared, mutable animation state (avoids re-rendering React every frame)
const useReactorState = () =>
  useRef({ charge: 0, chargeTarget: 0, pointer: new THREE.Vector2(), boot: 0 });

/* Soft radial glow texture for sprites */
function useGlowTexture() {
  return useMemo(() => {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.18, "rgba(170,250,255,0.85)");
    g.addColorStop(0.42, "rgba(40,200,255,0.28)");
    g.addColorStop(1, "rgba(0,120,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
}

/* ---------- Core: white-hot sphere + halo + light ---------- */
function Core({ state }) {
  const core = useRef();
  const halo = useRef();
  const halo2 = useRef();
  const light = useRef();
  const glow = useGlowTexture();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const s = state.current;
    const boot = Math.max(easeOutCubic(s.boot), 0.01); // never 0: avoids singular matrices
    const pulse = 1 + Math.sin(t * 3.2) * 0.05 + Math.sin(t * 13) * 0.012;
    core.current.scale.setScalar(pulse * boot * (1 + s.charge * 0.18));
    halo.current.scale.setScalar(2.6 * pulse * boot * (1 + s.charge * 0.6));
    halo.current.material.opacity = 0.75 + s.charge * 0.25;
    halo2.current.scale.setScalar(6.5 * boot * (1 + s.charge * 0.5) * (1 + Math.sin(t * 1.3) * 0.04));
    halo2.current.material.opacity = 0.22 + s.charge * 0.2;
    light.current.intensity = (25 + Math.sin(t * 3.2) * 5 + s.charge * 60) * boot;
  });

  return (
    <group>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.36, 6]} />
        <meshBasicMaterial color={HOT} toneMapped={false} />
      </mesh>
      <sprite ref={halo}>
        <spriteMaterial map={glow} color="#bff8ff" transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </sprite>
      <sprite ref={halo2}>
        <spriteMaterial map={glow} color="#1aa8ff" transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <pointLight ref={light} color={CYAN} distance={9} decay={1.6} />
    </group>
  );
}

/* ---------- Inner lens: glowing glass disc with concentric lines ---------- */
function Lens({ state }) {
  const ring = useRef();
  useFrame((_, dt) => {
    ring.current.rotation.z -= dt * (0.6 + state.current.charge * 4);
  });
  return (
    <group>
      <mesh position-z={-0.05}>
        <circleGeometry args={[0.72, 64]} />
        <meshBasicMaterial color="#0a6c8f" transparent opacity={0.35} toneMapped={false} />
      </mesh>
      <group ref={ring}>
        {[0.52, 0.62, 0.7].map((r, i) => (
          <mesh key={r}>
            <torusGeometry args={[r, 0.008 + i * 0.002, 8, 96, Math.PI * (1.2 + i * 0.3)]} />
            <meshBasicMaterial color={HOT} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ---------- Coil ring: segmented energy coils around the core ---------- */
function Coils({ state, count = 10 }) {
  const group = useRef();
  const coilMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#9fe9ff",
        emissive: "#16c8ff",
        emissiveIntensity: 1.4,
        metalness: 0.4,
        roughness: 0.25,
        toneMapped: false,
      }),
    []
  );
  const windingMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#0c1620", metalness: 1, roughness: 0.3 }),
    []
  );
  const coils = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2;
        return { a, x: Math.cos(a) * 1.02, y: Math.sin(a) * 1.02 };
      }),
    [count]
  );

  useFrame(({ clock }, dt) => {
    const s = state.current;
    const spinUp = 1 + (1 - easeOutCubic(s.boot)) * 18;
    group.current.rotation.z += dt * (0.25 * spinUp + s.charge * 2.5);
    coilMat.emissiveIntensity = 1.4 + Math.sin(clock.elapsedTime * 3.2) * 0.35 + s.charge * 3;
  });

  return (
    <group ref={group}>
      {/* metal base plate */}
      <mesh position-z={-0.14}>
        <ringGeometry args={[0.74, 1.36, 96]} />
        <meshStandardMaterial color={METAL} metalness={0.9} roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      {coils.map(({ a, x, y }, i) => (
        <group key={i} position={[x, y, 0]} rotation-z={a}>
          <mesh material={coilMat}>
            <boxGeometry args={[0.46, 0.26, 0.2]} />
          </mesh>
          {[-0.15, -0.05, 0.05, 0.15].map((o) => (
            <mesh key={o} position-x={o} material={windingMat}>
              <boxGeometry args={[0.025, 0.29, 0.23]} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

/* ---------- Outer metal casing with bolts ---------- */
function Casing({ state }) {
  const bolts = useRef();
  useFrame((_, dt) => {
    bolts.current.rotation.z -= dt * (0.05 + state.current.charge * 0.6);
  });
  return (
    <group>
      <mesh>
        <torusGeometry args={[1.45, 0.11, 24, 128]} />
        <meshStandardMaterial color="#2a3a4a" metalness={1} roughness={0.22} />
      </mesh>
      <mesh rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[1.6, 1.6, 0.26, 128, 1, true]} />
        <meshStandardMaterial color="#111b25" metalness={0.95} roughness={0.3} side={THREE.DoubleSide} />
      </mesh>
      <mesh position-z={0.13}>
        <torusGeometry args={[1.6, 0.012, 8, 160]} />
        <meshBasicMaterial color={HOT} toneMapped={false} />
      </mesh>
      <group ref={bolts}>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.6, Math.sin(a) * 1.6, 0.16]} rotation-x={Math.PI / 2}>
              <cylinderGeometry args={[0.045, 0.045, 0.06, 12]} />
              <meshStandardMaterial color="#6f8596" metalness={1} roughness={0.2} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/* ---------- Tick marks ring (instanced) ---------- */
function Ticks({ state, count = 120, radius = 1.86 }) {
  const ref = useRef();
  useEffect(() => {
    const m = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const long = i % 5 === 0;
      m.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
      m.rotation.set(0, 0, a);
      m.scale.set(long ? 0.14 : 0.06, long ? 0.012 : 0.008, 0.01);
      m.updateMatrix();
      ref.current.setMatrixAt(i, m.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, [count, radius]);
  useFrame((_, dt) => {
    ref.current.rotation.z += dt * (0.08 + state.current.charge * 1.2);
  });
  return (
    <instancedMesh ref={ref} args={[null, null, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color={[1.2, 3.2, 4]} toneMapped={false} />
    </instancedMesh>
  );
}

/* ---------- Gyroscope rings orbiting in 3D ---------- */
function Gyro({ state }) {
  const rings = useRef([]);
  const conf = useMemo(
    () => [
      { r: 2.15, tube: 0.012, arc: Math.PI * 2, axis: [1, 0.3, 0], speed: 0.35, tilt: [1.2, 0.2, 0] },
      { r: 2.4, tube: 0.02, arc: Math.PI * 1.35, axis: [0, 1, 0.4], speed: -0.5, tilt: [0.3, 1.1, 0] },
      { r: 2.65, tube: 0.008, arc: Math.PI * 2, axis: [0.6, 0.6, 0], speed: 0.22, tilt: [0.9, -0.7, 0.4] },
      { r: 2.95, tube: 0.03, arc: Math.PI * 0.45, axis: [0, 0, 1], speed: 0.9, tilt: [0, 0, 0] },
      { r: 2.95, tube: 0.03, arc: Math.PI * 0.25, axis: [0, 0, 1], speed: 0.9, tilt: [0, 0, Math.PI] },
    ],
    []
  );
  const axes = useMemo(() => conf.map((c) => new THREE.Vector3(...c.axis).normalize()), [conf]);

  useFrame((_, dt) => {
    const s = state.current;
    const spinUp = 1 + (1 - easeOutCubic(s.boot)) * 10;
    rings.current.forEach((m, i) => {
      if (!m) return;
      m.rotateOnAxis(axes[i], dt * conf[i].speed * spinUp * (1 + s.charge * 4));
    });
  });

  return conf.map((c, i) => (
    <group key={i} rotation={c.tilt}>
      <mesh ref={(el) => (rings.current[i] = el)}>
        <torusGeometry args={[c.r, c.tube, 8, 200, c.arc]} />
        <meshBasicMaterial color={i % 2 ? [0.35, 1.5, 2.2] : [0.7, 2.1, 2.6]} toneMapped={false} transparent opacity={0.9} />
      </mesh>
    </group>
  ));
}

/* ---------- Electric arcs between core and coils ---------- */
function Lightning({ state, bolts = 6, segments = 14 }) {
  const lines = useMemo(
    () =>
      Array.from({ length: bolts }, () => {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(segments * 3), 3));
        const mat = new THREE.LineBasicMaterial({
          color: new THREE.Color(3, 7, 8),
          transparent: true,
          toneMapped: false,
          blending: THREE.AdditiveBlending,
        });
        return new THREE.Line(geo, mat);
      }),
    [bolts, segments]
  );
  const acc = useRef(0);

  useFrame((_, dt) => {
    const s = state.current;
    acc.current += dt;
    const interval = 0.07 - s.charge * 0.04;
    if (acc.current < interval) return;
    acc.current = 0;
    lines.forEach((line) => {
      const pos = line.geometry.attributes.position.array;
      const a0 = Math.random() * Math.PI * 2;
      const r0 = 0.32;
      const r1 = 0.72 + Math.random() * 0.25 + s.charge * 0.5;
      const sweep = (Math.random() - 0.5) * 0.9;
      for (let i = 0; i < segments; i++) {
        const t = i / (segments - 1);
        const r = r0 + (r1 - r0) * t;
        const a = a0 + sweep * t;
        const j = i === 0 || i === segments - 1 ? 0 : (Math.random() - 0.5) * 0.12;
        pos[i * 3] = Math.cos(a) * r + j;
        pos[i * 3 + 1] = Math.sin(a) * r + j;
        pos[i * 3 + 2] = 0.05 + (Math.random() - 0.5) * 0.06;
      }
      line.geometry.attributes.position.needsUpdate = true;
      line.material.opacity = (Math.random() < 0.55 + s.charge * 0.4 ? 0.9 : 0) * easeOutCubic(s.boot);
    });
  });

  return lines.map((l, i) => <primitive key={i} object={l} />);
}

/* ---------- Orbiting energy particles ---------- */
function Particles({ state, count = 900 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.8 + Math.pow(Math.random(), 2) * 2.6;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = Math.sin(a) * r;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 0.9;
    }
    return arr;
  }, [count]);
  useFrame((_, dt) => {
    ref.current.rotation.z += dt * (0.12 + state.current.charge * 1.5);
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color={[0.8, 2.6, 3.2]} transparent opacity={0.85} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
    </points>
  );
}

/* ---------- Floating energy dust (soft sprites, bloom-safe) ---------- */
function Dust({ count = 120 }) {
  const ref = useRef();
  const glow = useGlowTexture();
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      speeds[i] = 0.1 + Math.random() * 0.35;
    }
    return { positions, speeds };
  }, [count]);
  useFrame((_, dt) => {
    const arr = ref.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * dt;
      if (arr[i * 3 + 1] > 3) arr[i * 3 + 1] = -3;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial map={glow} size={0.12} color="#7ff3ff" transparent opacity={0.8} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

/* ---------- Whole reactor: intro, pointer parallax, scroll tilt ---------- */
function Reactor({ state, compact }) {
  const root = useRef();
  const start = useRef(null);

  useFrame(({ clock }, dt) => {
    const s = state.current;
    if (start.current === null) start.current = clock.elapsedTime;
    s.boot = Math.min((clock.elapsedTime - start.current) / 2.2, 1);
    s.charge = THREE.MathUtils.damp(s.charge, s.chargeTarget, 3, dt);

    const scroll = typeof window !== "undefined" ? Math.min(window.scrollY / window.innerHeight, 1.5) : 0;
    const boot = easeOutCubic(s.boot);
    const targetX = 0.18 + s.pointer.y * -0.35 + scroll * 0.9;
    const targetY = -0.38 + s.pointer.x * 0.5 + (1 - boot) * -2.4;
    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, targetX, 4, dt);
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, targetY, 4, dt);
    root.current.scale.setScalar((compact ? 0.82 : 1) * (0.4 + 0.6 * boot) * (1 + s.charge * 0.04));
    // tiny shake while overcharged
    root.current.position.x = (Math.random() - 0.5) * 0.02 * s.charge;
    root.current.position.y = (Math.random() - 0.5) * 0.02 * s.charge;
  });

  return (
    <group ref={root}>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.4}>
        <Core state={state} />
        <Lens state={state} />
        <Lightning state={state} />
        <Coils state={state} />
        <Casing state={state} />
        <Ticks state={state} />
        <Gyro state={state} />
        <Particles state={state} count={compact ? 450 : 900} />
      </Float>
    </group>
  );
}

function Effects({ state }) {
  const bloom = useRef();
  useFrame(() => {
    if (bloom.current) bloom.current.intensity = 1.1 + state.current.charge * 1.4;
  });
  return (
    <EffectComposer multisampling={0} disableNormalPass>
      <Bloom ref={bloom} mipmapBlur luminanceThreshold={0.9} luminanceSmoothing={0.25} intensity={1.1} radius={0.72} />
    </EffectComposer>
  );
}

export default function ArcReactor({ onCharge }) {
  const state = useReactorState();
  const wrap = useRef();
  const [visible, setVisible] = useState(true);
  const [compact] = useState(() => typeof window !== "undefined" && window.innerWidth < 768);

  // Track pointer over the whole window for parallax
  useEffect(() => {
    const move = (e) => {
      const p = e.touches ? e.touches[0] : e;
      state.current.pointer.set((p.clientX / window.innerWidth) * 2 - 1, -(p.clientY / window.innerHeight) * 2 + 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [state]);

  // Pause rendering when the hero is off-screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  const charge = (on) => {
    state.current.chargeTarget = on ? 1 : 0;
    onCharge?.(on);
  };

  return (
    <div
      ref={wrap}
      className="absolute inset-0 cursor-crosshair touch-none select-none [mask-image:radial-gradient(circle_at_center,black_55%,transparent_71%)] [-webkit-mask-image:radial-gradient(circle_at_center,black_55%,transparent_71%)]"
      onPointerDown={() => charge(true)}
      onPointerUp={() => charge(false)}
      onPointerLeave={() => charge(false)}
      onPointerCancel={() => charge(false)}
    >
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, compact ? 1.5 : 2]}
        camera={{ position: [0, 0, 7.2], fov: 45 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.25} />
        <directionalLight position={[4, 5, 6]} intensity={1.4} color="#cfefff" />
        <directionalLight position={[-5, -3, 2]} intensity={0.6} color="#2aa8ff" />
        <Reactor state={state} compact={compact} />
        <Dust count={compact ? 60 : 120} />
        <Effects state={state} />
      </Canvas>
    </div>
  );
}
