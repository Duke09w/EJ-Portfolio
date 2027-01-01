"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Line } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as T from "three";
import data, { parts } from "./data";
type Vec = [number, number, number];
export type Props = {
  mode: "shield" | "network" | "chip";
  selected?: number;
  choose?: (n: number) => void;
  exploded?: boolean;
  paused?: boolean;
};
const copper = "#f59e65",
  base = "#26262c";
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
function Board({ n, options }: { n: number; options: Props }) {
  const active = options.selected === n,
    group = useRef<T.Group>(null!);
  const y = (n - 2) * (options.exploded ? 0.91 : 0.34);
  useFrame(({ invalidate }, dt) => {
    const pos = group.current.position;
    if (
      options.paused ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      pos.y = y;
    else if (Math.abs(pos.y - y) > 0.001) {
      pos.y = T.MathUtils.damp(pos.y, y, 11, Math.min(dt, 0.05));
      invalidate();
    }
  });
  const metal = active ? "#F59E65" : "#777880";
  return (
    <group
      ref={group}
      onClick={(e) => {
        e.stopPropagation();
        options.choose?.(n);
      }}
    >
      <Box
        at={[0, 0, 0]}
        size={[3.76, 0.095, 2.5]}
        color={active ? "#7f472d" : "#24252b"}
      />
      <Box at={[0, -0.04, 0]} size={[3.78, 0.025, 2.52]} color={metal} />
      {arr(4).map((i) => (
        <group
          key={i}
          position={[(i % 2 ? 1 : -1) * 1.68, 0, (i < 2 ? 1 : -1) * 1.05]}
        >
          <mesh>
            <cylinderGeometry args={[0.095, 0.095, 0.22, 12]} />
            <meshStandardMaterial color={metal} metalness={0.65} />
          </mesh>
          <mesh position={[0, 0.112, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.01, 6]} />
            <meshStandardMaterial color="#141417" />
          </mesh>
        </group>
      ))}
      {arr(12).map((i) => (
        <group key={i}>
          <Box
            at={[-1.38 + i * 0.245, 0.06, 1.08]}
            size={[0.115, 0.028, 0.19]}
            color="#cf8554"
          />
          <Box
            at={[-1.38 + i * 0.245, 0.055, 0.71]}
            size={[0.019, 0.011, 0.67]}
            color={metal}
          />
          <Box
            at={[-1.27 + i * 0.23, 0.11, -0.84]}
            size={[0.14, 0.12, 0.24]}
            color={i === n ? "#a9a4e8" : "#63626a"}
          />
        </group>
      ))}
      {arr((n % 3) + 1).map((i) => (
        <Box
          key={i}
          at={[(i - (n % 3) / 2) * 0.82, 0.14, 0]}
          size={[0.73, 0.18, 0.94]}
          color="#101114"
        />
      ))}
      {arr(2).map((i) => (
        <Box
          key={i}
          at={[(i ? 1 : -1) * 1.65, 0.16, 0]}
          size={[0.53, 0.21, 0.75]}
          color="#a6a09b"
        />
      ))}
      {active && (
        <Line
          points={[
            [-1.91, 0.055, -1.28],
            [1.91, 0.055, -1.28],
            [1.91, 0.055, 1.28],
            [-1.91, 0.055, 1.28],
            [-1.91, 0.055, -1.28],
          ]}
          color={copper}
          lineWidth={2}
        />
      )}
    </group>
  );
}
function Chip(props: Props) {
  return (
    <group rotation={[0.38, -0.59, 0]}>
      {arr(5).map((i) => (
        <Board key={i} n={i} options={props} />
      ))}
      {[-1, 1].map((i) => (
        <Line
          key={i}
          points={[
            [i * 1.68, -(props.exploded ? 1.82 : 0.68), 1.05],
            [i * 1.68, 0, 1.05],
            [i * 1.68, props.exploded ? 1.82 : 0.68, 1.05],
          ]}
          color={i === 1 ? copper : "#a9a4e8"}
          dashed
          dashSize={0.09}
          gapSize={0.05}
          lineWidth={2}
        />
      ))}
    </group>
  );
}
function Sign({ text, active = false }: { text: string; active?: boolean }) {
  const [texture] = useState(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 100;
    const g = c.getContext("2d")!;
    g.fillStyle = "#1c1e23";
    g.fillRect(0, 0, 512, 100);
    g.strokeStyle = copper;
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
        color={active ? copper : "white"}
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
            <meshBasicMaterial color={copper} />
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
          color={j ? copper : "#2590ef"}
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
              color={on ? copper : "#4482ac"}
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
                    color={copper}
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
              color={selected === i ? copper : "#5478ab"}
            />
            <mesh position={pos} onClick={() => choose?.(i)}>
              <icosahedronGeometry args={[0.23, 1]} />
              <meshStandardMaterial
                color={selected === i ? copper : "#367aff"}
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
        <meshBasicMaterial wireframe color={copper} />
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
export default function Renderer({
  props,
  visible,
  fallback,
}: {
  props: Props;
  visible: boolean;
  fallback: React.ReactNode;
}) {
  const { mode } = props,
    chip = mode === "chip";
  return (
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
      <pointLight position={[2, 3, 2]} intensity={24} color="#ffae73" />
      {chip && (
        <directionalLight position={[4, 2, -3]} intensity={2} color="#a9a4e8" />
      )}
      {chip ? (
        <Chip {...props} />
      ) : mode === "network" ? (
        <Network {...props} />
      ) : (
        <Equipment {...props} />
      )}
      {
        <OrbitControls
          enablePan={false}
          enableZoom={mode !== "network"}
          minDistance={4}
          maxDistance={36}
        />
      }
    </Canvas>
  );
}
