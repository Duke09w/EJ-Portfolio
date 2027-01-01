"use client";
import {
  useEffect,
  useState,
  useRef,
  Component,
  ReactNode,
  lazy,
  Suspense,
} from "react";
import data, { parts } from "./data";
import type { Props } from "./renderer";
const Renderer = lazy(() => import("./renderer"));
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
          <Suspense fallback={fallback}>
            <Renderer props={props} visible={visible} fallback={fallback} />
          </Suspense>
        ) : (
          fallback
        )}
      </Boundary>
    </div>
  );
}
