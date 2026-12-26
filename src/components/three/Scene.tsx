"use client";
import { Environment, Lightformer, useGLTF, useTexture } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { projects } from "@/data/projects";
import { asset } from "@/lib/asset";

export type StageState = { progress: number; active: number };
type Props = { state: RefObject<StageState>; mobile: boolean; running: boolean; onReady: () => void; onActive: (i: number) => void; onOpen: (slug: string) => void; onHover: (on: boolean) => void };

/** Clicks on real buttons bubble through the stage, so ignore those. */
const onUi = (e: { nativeEvent: Event }) => !!(e.nativeEvent.target as Element | null)?.closest?.("a,button");

const GLB = asset("models/stage.glb");
const PAPER = "#f6f1f2";
const { clamp, smoothstep, lerp, damp } = THREE.MathUtils;
const inOut = (t: number) => t * t * (3 - 2 * t);

/** Scroll beats, as fractions of the stage. */
const BEAT = { centre: [0.02, 0.24], fly: 0.2, flyGap: 0.075, flyFor: 0.13, push: [0.7, 0.97], fade: [0.84, 0.97] };

/** Where each product floats around the laptop: position, size, resting rotation. */
type Slot = { p: [number, number, number]; s: number; r: [number, number, number] };
const DESK: Record<string, Slot> = {
  bag: { p: [-2.75, 0.95, 1.1], s: 1.45, r: [0.12, 0.5, 0.1] },
  phones: { p: [2.5, 1.8, -0.5], s: 1.4, r: [0.2, -0.6, -0.25] },
  chair: { p: [2.45, -1.2, 0.9], s: 1.35, r: [0.25, -0.5, 0.08] },
  perfume: { p: [-1.95, -1.4, 1.5], s: 1.05, r: [0.1, 0.35, -0.22] },
  can: { p: [-0.5, -1.95, 1.7], s: 1.0, r: [0.25, -0.2, 0.3] },
  watch: { p: [-1.75, 2.0, -0.6], s: 1.3, r: [0.05, 0.45, 0.12] },
};
const PHONE: Record<string, Slot> = {
  bag: { p: [-1.75, 1.2, 0.4], s: 1.15, r: [0.12, 0.5, 0.1] },
  phones: { p: [1.6, 1.9, -0.5], s: 1.1, r: [0.2, -0.6, -0.25] },
  chair: { p: [1.75, -1.2, 0.9], s: 1.05, r: [0.25, -0.5, 0.08] },
  perfume: { p: [-1.6, -1.3, 0.9], s: 0.95, r: [0.1, 0.35, -0.22] },
  can: { p: [0.05, -1.95, 1.0], s: 0.85, r: [0.25, -0.2, 0.3] },
  watch: { p: [-0.2, 2.2, -0.6], s: 1.0, r: [0.05, 0.45, 0.12] },
};
/** Set dressing that is not tied to a project. Desktop only. */
const EXTRAS: Record<string, Slot> = {
  shopbag: { p: [0.6, 2.35, -2.2], s: 1.5, r: [0.1, -0.35, -0.16] },
  box: { p: [3.45, 0.45, -1.7], s: 1.15, r: [0.4, 0.5, 0.2] },
};

function useModels() {
  const { nodes } = useGLTF(GLB, false, true);
  const label = useTexture(asset("models/can-label.webp"));
  return useMemo(() => {
    const out: Record<string, THREE.Group> = {};
    for (const name of [...Object.keys(DESK), ...Object.keys(EXTRAS), "laptop"]) {
      const obj = nodes[name].clone(true);
      obj.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.isMesh) return;
        const mat = m.material as THREE.MeshPhysicalMaterial;
        if (mat.name === "label") {
          label.flipY = false; label.colorSpace = THREE.SRGBColorSpace; label.anisotropy = 4; label.needsUpdate = true;
          mat.map = label; mat.needsUpdate = true;
        }
        // Real refraction needs an extra render pass. A tinted clear coat reads as glass at this size.
        if (mat.transmission > 0) {
          const c = mat.clone();
          const clear = c.color.r > 0.9 && c.color.g > 0.9;
          Object.assign(c, { transmission: 0, transparent: true, opacity: name === "watch" ? 0.06 : clear ? 0.2 : 0.9, roughness: 0.04, depthWrite: false });
          if (!clear) c.color.set("#ff5a4a");
          m.material = c;
          m.renderOrder = clear ? 2 : 1;
        }
      });
      const g = new THREE.Group();
      if (name === "laptop") { g.add(obj); out[name] = g; continue; }
      const box = new THREE.Box3().setFromObject(obj), size = box.getSize(new THREE.Vector3());
      const k = 1 / Math.max(size.x, size.y, size.z);
      obj.position.sub(box.getCenter(new THREE.Vector3())).multiplyScalar(k);
      obj.scale.multiplyScalar(k);
      g.add(obj);
      out[name] = g;
    }
    return out;
  }, [nodes, label]);
}

const screenShader = {
  vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D a, b; uniform float t, paper; uniform vec3 paperColor; varying vec2 vUv;
    void main(){
      // the brand's slanted edge wipes one storefront over the next
      float edge = t * 1.5 - 0.25;
      float d = vUv.x + (0.5 - vUv.y) * 0.32;
      float m = 1.0 - smoothstep(edge - 0.012, edge + 0.012, d);
      vec3 c = mix(texture2D(a, vUv).rgb, texture2D(b, vUv).rgb, m);
      gl_FragColor = vec4(mix(c, paperColor, paper), 1.0);
      #include <colorspace_fragment>
    }`,
};

function Product({ model, slot, index, state, target, onPick, mobile }: { model: THREE.Group; slot: Slot; index: number; state: Props["state"]; target: RefObject<THREE.Vector3>; onPick?: (kind: "hover" | "open" | "out") => void; mobile: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const hover = useRef(0), over = useRef(false), born = useRef(0), spin = useRef(0);
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock, pointer }, dt) => {
    const g = ref.current;
    if (!g) return;
    const d = Math.min(dt, 0.05), time = clock.elapsedTime, p = state.current.progress;
    born.current = Math.min(1, born.current + d / 1.3);
    const intro = 1 - Math.pow(1 - clamp(born.current * 1.8 - Math.abs(index) * 0.1, 0, 1), 4);
    hover.current = damp(hover.current, over.current ? 1 : 0, 7, d);
    spin.current += d * (over.current ? 1.6 : 0);
    if (!over.current) spin.current = damp(spin.current, Math.round(spin.current / (Math.PI * 2)) * Math.PI * 2, 3, d);

    // flight into the screen; props without a project (index < 0) leave first
    const start = index < 0 ? 0.06 : BEAT.fly + index * BEAT.flyGap;
    const f = inOut(clamp((p - start) / BEAT.flyFor, 0, 1));
    const bob = Math.sin(time * 0.8 + index * 1.7) * 0.07;
    const par = mobile ? 0 : 0.12 * (slot.p[2] + 1.2);
    v.set(slot.p[0] + pointer.x * par, slot.p[1] + bob + pointer.y * par, slot.p[2] + hover.current * 0.5);
    if (index < 0) { v.y += f * 5; v.z -= f * 3; }
    else {
      v.lerp(target.current, f);
      v.z += Math.sin(f * Math.PI) * 1.9; // arc toward the viewer before diving in
      v.y += Math.sin(f * Math.PI) * 0.5;
    }
    g.position.copy(v);
    g.rotation.set(slot.r[0] + Math.sin(time * 0.6 + index) * 0.06 - pointer.y * 0.15, slot.r[1] + spin.current + f * Math.PI * 2 + pointer.x * 0.3, slot.r[2] * (1 - f) + Math.cos(time * 0.5 + index) * 0.04);
    const s = slot.s * intro * (1 + hover.current * 0.12) * (index < 0 ? 1 - f : 1 - Math.pow(f, 3) * 0.99);
    g.scale.setScalar(Math.max(s, 0.0001));
    g.visible = f < 0.995;
  });
  return (
    <group ref={ref}
      onPointerOver={onPick && ((e) => { if (onUi(e)) return; e.stopPropagation(); over.current = true; onPick("hover"); })}
      onPointerOut={onPick && (() => { over.current = false; onPick("out"); })}
      onClick={onPick && ((e) => { if (onUi(e)) return; e.stopPropagation(); onPick("open"); })}>
      <primitive object={model} />
    </group>
  );
}

function World({ state, mobile, onReady, onActive, onOpen, onHover }: Props) {
  const models = useModels();
  const textures = useTexture(projects.map((p) => asset(`screens/${p.slug}-gl.webp`)));
  const { camera, size, gl } = useThree();
  const rig = useRef<THREE.Group>(null), laptop = useRef<THREE.Group>(null), slab = useRef<THREE.Mesh>(null);
  const target = useRef(new THREE.Vector3());
  const screen = useMemo(() => models.laptop.getObjectByName("laptop_screen") as THREE.Mesh, [models]);
  const lid = useMemo(() => models.laptop.getObjectByName("laptop_lid")!, [models]);
  const lidRest = useMemo(() => lid.quaternion.clone(), [lid]);
  const swap = useRef({ from: 0, to: 0, t: 1, next: 0 });
  const tmp = useMemo(() => ({ c: new THREE.Vector3(), n: new THREE.Vector3(), a: new THREE.Vector3(), look: new THREE.Vector3(), q: new THREE.Quaternion(), e: new THREE.Euler(), centre: new THREE.Vector3() }), []);

  const material = useMemo(() => new THREE.ShaderMaterial({ ...screenShader, toneMapped: false, uniforms: { a: { value: null }, b: { value: null }, t: { value: 1 }, paper: { value: 0 }, paperColor: { value: new THREE.Color(PAPER) } } }), []);

  useEffect(() => {
    for (const t of textures) { t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy()); t.needsUpdate = true; gl.initTexture(t); }
    screen.material = material;
    screen.geometry.computeBoundingBox();
    // Compression drops UVs from untextured meshes, so lay them out again from the corners.
    const { min, max } = screen.geometry.boundingBox!, pos = screen.geometry.attributes.position, uv = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) { uv[i * 2] = (pos.getX(i) - min.x) / (max.x - min.x); uv[i * 2 + 1] = 1 - (pos.getY(i) - min.y) / (max.y - min.y); }
    screen.geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    screen.geometry.boundingBox!.getCenter(tmp.centre);
    onReady();
    return () => material.dispose();
  }, [textures, screen, material, gl, onReady, tmp]);

  const show = (i: number) => {
    const s = swap.current;
    if (s.next !== i) { s.next = i; onActive(i); state.current.active = i; }
  };
  const idle = useRef(0);

  const wide = size.width / size.height;
  const fov = mobile ? 40 : 30;
  // Home pose of the whole arrangement: beside the headline on desktop, below it on phones.
  const home = mobile ? { x: 0.05, y: -0.1, z: 0, s: 0.46 } 
    : wide < 1.05 ? { x: 0.1, y: 0.62, z: 0, s: 0.52 }
    : { x: clamp(wide * 1.2, 1.1, 2.4), y: -0.05, z: 0, s: clamp(wide * 0.49, 0.56, 0.86) };

  useFrame(({ pointer }, dt) => {
    const d = Math.min(dt, 0.05), p = state.current.progress, s = swap.current, u = material.uniforms;
    const c = smoothstep(p, BEAT.centre[0], BEAT.centre[1]), push = inOut(clamp((p - BEAT.push[0]) / (BEAT.push[1] - BEAT.push[0]), 0, 1));

    // which storefront is on screen
    if (p > BEAT.fly) {
      const landed = Math.floor((p - BEAT.fly - BEAT.flyFor * 0.82) / BEAT.flyGap);
      if (landed >= 0) show(Math.min(projects.length - 1, landed));
      idle.current = 0;
    } else if ((idle.current += d) > 3.4) { idle.current = 0; show((s.next + 1) % projects.length); }
    if (s.t >= 1 && s.next !== s.to) { s.from = s.to; s.to = s.next; s.t = 0; }
    s.t = Math.min(1, s.t + d / 0.7);
    u.a.value = textures[s.from]; u.b.value = textures[s.to]; u.t.value = inOut(s.t);
    u.paper.value = smoothstep(p, BEAT.fade[0], BEAT.fade[1]);

    const g = rig.current!, l = laptop.current!;
    g.position.set(lerp(home.x, 0, c), lerp(home.y, mobile ? 0.35 : 0.5, c), 0);
    g.scale.setScalar(lerp(home.s, mobile ? 0.62 : 0.84, c));
    const calm = 1 - push;
    l.rotation.set(lerp(0.2, 0.06, c) - pointer.y * 0.07 * calm, lerp(mobile ? -0.32 : -0.5, 0, c) + pointer.x * 0.16 * calm, lerp(0.045, 0, c));
    l.position.y = -1.05;
    // lid straightens as the camera lines up with it
    tmp.e.set(lerp(0, 0.35, push), 0, 0); lid.quaternion.copy(lidRest).multiply(tmp.q.setFromEuler(tmp.e));
    g.updateWorldMatrix(true, true);

    tmp.c.copy(tmp.centre); screen.localToWorld(tmp.c);
    target.current.copy(tmp.c); g.worldToLocal(target.current);
    screen.getWorldQuaternion(tmp.q); tmp.n.set(0, 0, 1).applyQuaternion(tmp.q);

    // camera: hero framing, then straight through the screen
    const half = Math.tan((fov * Math.PI) / 360), sw = 3.0 * g.scale.x, sh = 1.8 * g.scale.x;
    const fill = Math.min(sh / 2 / half, sw / 2 / (half * wide)) * 0.9;
    tmp.a.copy(tmp.c).addScaledVector(tmp.n, fill);
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.set(pointer.x * 0.25 * calm, 0.55 + pointer.y * 0.15 * calm, lerp(mobile ? 9 : 10.5, mobile ? 8.4 : 9, c)).lerp(tmp.a, push);
    tmp.look.set(0, 0, 0).lerp(tmp.c, push);
    cam.lookAt(tmp.look);

    if (slab.current) {
      slab.current.position.x = pointer.x * -0.12; slab.current.rotation.z = lerp(0, -0.05, c);
      slab.current.scale.setScalar(lerp(1, 1.25, c));
    }
  });

  return (
    <>
      <group ref={rig}>
        {/* The brand slab: a pane of safelight behind everything */}
        <mesh ref={slab} position={[0, 0.15, -3.4]}>
          <shapeGeometry args={[useMemo(() => new THREE.Shape([[-3.1, -2.9], [1.3, -2.9], [3.1, 2.9], [-1.3, 2.9]].map(([x, y]) => new THREE.Vector2(x, y))), [])]} />
          <meshBasicMaterial color="#ff3b1f" toneMapped={false} />
        </mesh>
        <group ref={laptop} 
          onClick={(e) => { if (onUi(e)) return; e.stopPropagation(); if (state.current.progress < BEAT.push[0]) onOpen(projects[swap.current.next].slug); }}
          onPointerOver={(e) => { e.stopPropagation(); onHover(state.current.progress < BEAT.push[0]); }} onPointerOut={() => onHover(false)}>
          <primitive object={models.laptop} />
        </group>
        {projects.map((p, i) => (
          <Product key={p.slug} index={i} model={models[p.model]} slot={(mobile ? PHONE : DESK)[p.model]} state={state} target={target} mobile={mobile}
            onPick={(k) => { idle.current = -2; if (k === "out") return onHover(false); if (state.current.progress > BEAT.fly) return; onHover(true); if (k === "open") onOpen(p.slug); else show(i); }} />
        ))}
        {!mobile && Object.keys(EXTRAS).map((k, i) => <Product key={k} index={-1 - i} model={models[k]} slot={EXTRAS[k]} state={state} target={target} mobile={mobile} />)}
      </group>
      <ambientLight intensity={0.25} />
      <directionalLight position={[-4, 6, 6]} intensity={2.3} color="#fff4ee" />
      <directionalLight position={[5, 1, -3]} intensity={2.4} color="#ff5a3c" />
      {/* Studio softboxes, baked once into a small cube map. No HDR download. */}
      <Environment resolution={mobile ? 64 : 128} frames={1}>
        <color attach="background" args={["#2a1013"]} />
        <Lightformer form="rect" intensity={5} position={[-4, 4, 4]} scale={[4, 5, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2.2} position={[4, 1, 5]} scale={[1.2, 6, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={4} color="#ff3b1f" position={[5, 0, -4]} scale={[5, 6, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.4} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[7, 3, 1]} />
      </Environment>
    </>
  );
}

export default function Scene(props: Props) {
  return (
    <Canvas
      dpr={props.mobile ? [1, 1.5] : [1, 1.75]} camera={{ fov: props.mobile ? 40 : 30, near: 0.05, far: 40, position: [0, 0.55, 10.5] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }} frameloop={props.running ? "always" : "never"}
      eventSource={document.getElementById("stage-events") ?? undefined} eventPrefix="client" style={{ pointerEvents: "none" }}>
      <Suspense fallback={null}><World {...props} /></Suspense>
    </Canvas>
  );
}
