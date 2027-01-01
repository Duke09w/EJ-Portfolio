"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Line } from "@react-three/drei";
import { useEffect, useRef, useState, Component, ReactNode } from "react";
import * as T from "three";
import data, { parts } from "./data";
type Vec = [number, number, number];
type Props = {
  mode: "shield" | "network" | "chip";
  selected?: number;
  choose?: (n: number) => void;
  exploded?: boolean;
};
const cyan = "#35eaff",
  base = "#142745";
const arr = (n: number) => Array.from({ length: n }, (_, i) => i);
function Box({
  at,
  size,
  color = base,
  glow = false,
}: {
  at: Vec;
  size: Vec;
  color?: string;
  glow?: boolean;
}) {
  return (
    <mesh position={at}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        metalness={0.48}
        roughness={0.34}
        emissive={glow ? color : "#000"}
        emissiveIntensity={1.7}
      />
    </mesh>
  );
}
function Label() {
  const [map] = useState(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const g = c.getContext("2d")!;
    g.fillStyle = "#132440";
    g.fillRect(0, 0, 512, 512);
    g.strokeStyle = "#429dbb";
    g.lineWidth = 4;
    g.strokeRect(14, 14, 484, 484);
    g.fillStyle = "#dfffff";
    g.textAlign = "center";
    g.font = "bold 214px sans-serif";
    g.fillText("EJ", 256, 307);
    g.font = "26px monospace";
    g.fillText("C O R E   /   0 1", 256, 382);
    g.fillStyle = "#5cecff";
    g.fillRect(40, 40, 22, 22);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    return t;
  });
  useEffect(() => () => map.dispose(), [map]);
  return (
    <mesh position={[0, 0.151, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[1.98, 1.98]} />
      <meshBasicMaterial map={map} />
    </mesh>
  );
}
function Chip({ exploded }: Props) {
  const group = useRef<T.Group>(null!),
    top = useRef<T.Group>(null!),
    mid = useRef<T.Group>(null!);
  const invalidate = useThree((s) => s.invalidate);
  useFrame(({ pointer, clock, camera }) => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = clock.elapsedTime;
    if (!still) {
      camera.position.z = 8.6 + 0.85 * Math.exp(-t * 2);
      camera.position.x = 0.12 * pointer.x;
      camera.lookAt(0, 0, 0);
    }
    group.current.rotation.y = still
      ? -0.55
      : -0.55 + pointer.x * 0.19 + Math.sin(t * 0.32) * 0.08;
    group.current.rotation.x = still ? 0.74 : 0.74 - pointer.y * 0.13;
    const y = exploded ? 1.56 : 0.69;
    top.current.position.y = still
      ? y
      : T.MathUtils.lerp(
          top.current.position.y,
          y + Math.sin(t * 1.4) * 0.05,
          0.12,
        );
    mid.current.position.y = still
      ? y * 0.46
      : T.MathUtils.lerp(mid.current.position.y, y * 0.46, 0.12);
    if (!still) invalidate();
  });
  return (
    <group ref={group} position={[0, exploded ? -0.65 : -0.35, 0]}>
      <Box at={[0, -0.15, 0]} size={[4, 0.22, 4]} />
      <Box at={[0, -0.1, 0]} size={[4.02, 0.03, 4.02]} glow color="#177dff" />
      <Box at={[0, 0, 0]} size={[3.98, 0.09, 3.98]} color="#11213c" />
      {arr(4).map((k) => (
        <group key={k} rotation={[0, (k * Math.PI) / 2, 0]}>
          {arr(13).map((j) => {
            const x = (j - 6) * 0.215;
            return (
              <group key={j}>
                <Line
                  points={[
                    [x, 0.05, 1],
                    [x, 0.05, 1.44],
                    [x * 1.23, 0.05, 1.72],
                    [x * 1.23, 0.05, 1.95],
                  ]}
                  color={j % 3 ? "#337ec1" : cyan}
                  lineWidth={1.3}
                />
                <Box
                  at={[x * 1.23, 0.06, 1.94]}
                  size={[0.055, 0.025, 0.06]}
                  color={j % 3 ? "#7ba6d7" : cyan}
                  glow={j % 3 === 0}
                />
                <Box
                  at={[x, 0.15, 1.31]}
                  size={[0.095, 0.2, 0.24]}
                  color="#9ab6d3"
                />
              </group>
            );
          })}
          <Box
            at={[1.68, 0.15, 1.68]}
            size={[0.35, 0.18, 0.34]}
            color="#354867"
          />
          <Box
            at={[1.68, 0.25, 1.68]}
            size={[0.2, 0.02, 0.2]}
            color={cyan}
            glow
          />
        </group>
      ))}
      <group ref={mid}>
        <Box at={[0, 0, 0]} size={[2.67, 0.2, 2.67]} color="#35507b" />
        <Box at={[0, 0.1, 0]} size={[2.68, 0.045, 2.68]} glow color={cyan} />
        <Box at={[0, 0.17, 0]} size={[2.45, 0.12, 2.45]} />
      </group>
      <group ref={top}>
        <Box at={[0, 0, 0]} size={[2.16, 0.29, 2.16]} color="#8298ba" />
        <Box
          at={[0, -0.13, 0]}
          size={[2.18, 0.04, 2.18]}
          color="#247aff"
          glow
        />
        <Label />
      </group>
    </group>
  );
}
function Sign({ text, active = false }: { text: string; active?: boolean }) {
  const [texture] = useState(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 100;
    const g = c.getContext("2d")!;
    g.fillStyle = "#101e33";
    g.fillRect(0, 0, 512, 100);
    g.strokeStyle = cyan;
    g.lineWidth = 5;
    g.strokeRect(0, 0, 512, 100);
    g.fillStyle = "white";
    g.font = "bold 49px sans-serif";
    g.textAlign = "center";
    g.fillText(text, 256, 67, 490);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    return t;
  });
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <sprite scale={active ? [1.86, 0.39, 1] : [1.55, 0.32, 1]} renderOrder={10}>
      <spriteMaterial
        depthTest={false}
        map={texture}
        color={active ? cyan : "white"}
      />
    </sprite>
  );
}
function Module({ n }: { n: number }) {
  if (n === 0 || n === 1)
    return (
      <>
        <Box
          at={[0, 0.17, 0]}
          size={[1, 0.08, 0.8]}
          color={n ? "#138061" : "#1f2c45"}
        />
        <Box
          at={[0, 0.26, 0]}
          size={[0.45, 0.12, 0.45]}
          color={n ? "#13181f" : "#bac2da"}
        />
        {[-1, 1].map((z) =>
          arr(7).map((x) => (
            <Box
              key={z * 10 + x}
              at={[x * 0.13 - 0.4, 0.23, 0.33 * z]}
              size={[0.06, 0.11, 0.06]}
              color="#ffc869"
            />
          )),
        )}
      </>
    );
  if (n === 2 || n === 7)
    return (
      <>
        <mesh position={[0, 0.28, 0]}>
          <cylinderGeometry args={[0.31, 0.38, 0.32, 32]} />
          <meshStandardMaterial color="#101726" />
        </mesh>
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.04, 24]} />
          <meshStandardMaterial color={n === 2 ? "#389ddf" : "#030609"} />
        </mesh>
      </>
    );
  if (n === 6)
    return (
      <>
        <Box at={[0, 0.3, 0]} size={[0.75, 0.4, 0.45]} color="#184dde" />
        <Box at={[0.13, 0.56, 0]} size={[0.75, 0.1, 0.14]} color="white" />
      </>
    );
  if (n === 8)
    return (
      <>
        {arr(3).map((j) => (
          <mesh key={j} position={[(j - 1) * 0.32, 0.25, 0]}>
            <sphereGeometry args={[0.13]} />
            <meshBasicMaterial color={["#ff6b68", "#ffca39", "#32ffab"][j]} />
          </mesh>
        ))}
      </>
    );
  if (n === 9)
    return (
      <>
        {arr(3).map((j) => (
          <mesh
            key={j}
            position={[0, 0.16, 0.25]}
            rotation={[-Math.PI / 2, 0, Math.PI / 4]}
          >
            <ringGeometry
              args={[0.1 + j * 0.2, 0.17 + j * 0.2, 25, 1, 0, Math.PI / 2]}
            />
            <meshBasicMaterial color={cyan} />
          </mesh>
        ))}
      </>
    );
  return (
    <>
      <Box at={[0, 0.2, 0]} size={[1, 0.1, 0.74]} color="#071324" />
      {arr(4).map((j) => (
        <Box
          key={j}
          at={[-0.15 + j * 0.03, 0.26, -0.21 + j * 0.13]}
          size={[0.49 + j * 0.06, 0.02, 0.04]}
          color={j ? cyan : "#2590ef"}
          glow
        />
      ))}
    </>
  );
}
function Equipment({ selected, choose, exploded }: Props) {
  return (
    <group rotation={[0.98, -0.11, 0]}>
      <Box at={[0, -0.3, 0]} size={[7.5, 0.18, 5.6]} />
      {parts.map(([name], i) => {
        const x = ((i % 4) - 1.5) * 1.85,
          z = (Math.floor(i / 4) - 1) * 1.85,
          y = exploded ? 0.6 + (2 - Math.floor(i / 4)) * 0.45 : 0;
        const on = i === selected;
        return (
          <group key={name}>
            <Line
              points={[
                [x, y - (exploded ? 0.85 : 0), z],
                [x, -0.2, z],
                [x, -0.2, 0],
                [0, -0.2, 0],
              ]}
              color={on ? cyan : "#4482ac"}
              lineWidth={2}
            />
            <group
              position={[x, y - (exploded ? 0.85 : 0), z]}
              onClick={(e) => {
                e.stopPropagation();
                choose?.(i);
              }}
            >
              <Box
                at={[0, 0, 0]}
                size={[1.21, 0.24, 1]}
                color={on ? "#1974e5" : "#284569"}
              />
              {i === 5 ? (
                arr(12).map((j) => (
                  <Box
                    key={j}
                    at={[
                      ((j % 3) - 1) * 0.27,
                      0.18,
                      (Math.floor(j / 3) - 1.5) * 0.21,
                    ]}
                    size={[0.18, 0.1, 0.14]}
                    color={cyan}
                  />
                ))
              ) : i === 3 ? (
                <mesh position={[0, 0.22, 0]}>
                  <sphereGeometry args={[0.33, 20, 12]} />
                  <meshStandardMaterial color={"#edfafa"} />
                </mesh>
              ) : (
                <Module n={i} />
              )}
              <group position={[0, 0.25, 0.76]}>
                <Sign text={name} active={on} />
              </group>
            </group>
          </group>
        );
      })}
    </group>
  );
}
function Network({ selected, choose }: Props) {
  return (
    <>
      {data.skills.map((g, i) => {
        const a = (i * 2 * Math.PI) / data.skills.length,
          pos: Vec = [
            (i === 4 || i === 5 ? 2.65 : 2.12) * Math.sin(a),
            2.12 * Math.cos(a),
            Math.cos(3 * a) * 1.1,
          ];
        return (
          <group key={i}>
            <Line
              points={[[0, 0, 0], pos]}
              color={selected === i ? cyan : "#5478ab"}
            />
            <mesh position={pos} onClick={() => choose?.(i)}>
              <icosahedronGeometry args={[0.23, 1]} />
              <meshStandardMaterial
                color={selected === i ? cyan : "#367aff"}
                wireframe={false}
              />
            </mesh>
            <group position={pos} onClick={() => choose?.(i)}>
              <Sign text={g.name} active={i === selected} />
            </group>
          </group>
        );
      })}
      <mesh>
        <icosahedronGeometry args={[0.68, 1]} />
        <meshBasicMaterial wireframe color={cyan} />
      </mesh>
    </>
  );
}
function Fit({ mode }: { mode: Props["mode"] }) {
  const { camera, size, invalidate } = useThree();
  useEffect(() => {
    const ratio = size.height / size.width;
    camera.position.setLength(
      (mode === "shield" ? 12 : 8.6) * Math.max(1, ratio),
    );
    camera.updateProjectionMatrix();
    invalidate();
  }, [size, camera, invalidate, mode]);
  return null;
}
function Fallback({ mode, choose, exploded }: Props) {
  return mode === "chip" ? (
    <div
      className={exploded ? "fallback raised" : "fallback"}
      aria-label="EJ processor illustration"
    >
      <b>EJ</b>
    </div>
  ) : (
    <div className="actions">
      {(mode === "shield"
        ? parts.map((p) => p[0])
        : data.skills.map((g) => g.name)
      ).map((n, i) => (
        <button key={n} onClick={() => choose?.(i)}>
          {n}
        </button>
      ))}
    </div>
  );
}
class Boundary extends Component<{ children: ReactNode; fallback: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
export default function Scene(props: Props) {
  const { mode } = props,
    chip = mode === "chip";
  const ref = useRef<HTMLDivElement>(null);
  const [visible, set] = useState(false);
  const [webgl] = useState(() => {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
      return !!gl;
    } catch {
      return false;
    }
  });
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => set(e.isIntersecting));
    obs.observe(ref.current!);
    return () => obs.disconnect();
  }, []);
  const fallback = <Fallback {...props} />;
  return (
    <div className="scene" ref={ref}>
      <Boundary fallback={fallback}>
        {webgl ? (
          <Canvas
            frameloop={visible ? "demand" : "never"}
            camera={{ position: [0, 0, mode === "shield" ? 12 : 8.6], fov: 40 }}
            dpr={[1, innerWidth < 760 ? 1 : 1.5]}
            gl={{ antialias: true, alpha: true }}
            fallback={fallback}
          >
            <Fit mode={mode} />
            <ambientLight intensity={1.6} />
            <directionalLight position={[-3, 6, 5]} intensity={3} />
            <pointLight position={[2, 3, 2]} intensity={24} color="#44abff" />
            {chip && (
              <directionalLight
                position={[4, 2, -3]}
                intensity={2}
                color="#9a88ff"
              />
            )}
            {chip ? (
              <Chip {...props} />
            ) : mode === "network" ? (
              <Network {...props} />
            ) : (
              <Equipment {...props} />
            )}
            {!chip && (
              <OrbitControls
                enablePan={false}
                enableZoom={mode === "shield"}
                minDistance={4}
                maxDistance={36}
              />
            )}
          </Canvas>
        ) : (
          fallback
        )}
      </Boundary>
    </div>
  );
}
