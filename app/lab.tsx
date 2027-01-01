"use client";
import { useState } from "react";
import { logic } from "./data";
export default function Lab({ id }: { id: string }) {
  const [a, A] = useState(1),
    [b, B] = useState(2),
    [op, O] = useState("+"),
    [reg, R] = useState([0, 0, 0, 0]);
  const index = logic.indexOf(id),
    width = [2, 6, 8, 16, 6, 1][index],
    mask = 2 ** width - 1;
  const x = a & mask,
    y = b & (id === "registers" ? 3 : id === "rotator" ? 15 : mask);
  const result = [
    Math.sign(x - y),
    (
      { "+": x + y, "−": x - y, AND: x & y, OR: x | y, XOR: x ^ y } as Record<
        string,
        number
      >
    )[op] & mask,
    x * y,
    ((x << y) | (x >>> (16 - y))) & mask,
    reg[y],
    1 - (x | y),
  ][index];
  const value =
    index === 0
      ? result === 0
        ? "A = B"
        : result > 0
          ? "A > B"
          : "A < B"
      : String(result);
  return (
    <article>
      <small>Interactive lab · Simplified unsigned model</small>
      <h3>
        {
          [
            "Compare A and B",
            "Six-bit output · wraps at 64",
            "A × B · full product",
            "Rotate A left by B",
            "Write A to register B",
            "NOT (A OR B)",
          ][index]
        }
      </h3>
      <button
        onClick={() => {
          A(1);
          B(2);
          O("+");
          R([0, 0, 0, 0]);
        }}
      >
        Reset inputs
      </button>
      {[x, y].map((v, i) => (
        <label key={i}>
          {i ? "B" : "A"} = {v}{" "}
          <code>
            {v
              .toString(2)
              .padStart(
                i && index === 4 ? 2 : i && index === 3 ? 4 : width,
                "0",
              )}
          </code>
          <input
            type="range"
            min={0}
            max={i && index === 4 ? 3 : i && index === 3 ? 15 : mask}
            value={v}
            onChange={(e) => (i ? B : A)(+e.target.value)}
          />
        </label>
      ))}
      {index === 1 && (
        <select
          aria-label="Operation"
          value={op}
          onChange={(e) => O(e.target.value)}
        >
          {["+", "−", "AND", "OR", "XOR"].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      )}
      {index === 4 && (
        <button onClick={() => R(reg.map((v, i) => (i === y ? x : v)))}>
          Write · [{reg.join(", ")}]
        </button>
      )}
      <div className="bits" aria-hidden="true">
        {(index === 0
          ? [x < y, x === y, x > y].map(Number).join("")
          : result.toString(2).padStart(index === 2 ? 16 : width, "0")
        )
          .split("")
          .map((v, n) => (
            <span key={n} className={v === "1" ? "lit" : ""}>
              {index === 0 ? ["<", "=", ">"][n] : v}
            </span>
          ))}
      </div>
      <output className="output">
        {value}{" "}
        <code>
          {index === 0
            ? [x < y, x === y, x > y].map(Number).join(" ")
            : result.toString(2).padStart(index === 2 ? 16 : width, "0")}
        </code>
      </output>
      {index === 5 && (
        <pre>
          A B → NOR{"\n"}0 0 → 1{"\n"}0 1 → 0{"\n"}1 0 → 0{"\n"}1 1 → 0
        </pre>
      )}
    </article>
  );
}
export function Heat() {
  const [t, T] = useState(32),
    [m, M] = useState(4);
  return (
    <article>
      <small>Illustrative heat alert · Simulated inputs</small>
      <label>
        Temperature {t}°C
        <input
          type="range"
          min="15"
          max="45"
          value={t}
          onChange={(e) => T(+e.target.value)}
        />
      </label>
      <label>
        Duration {m} min
        <input
          type="range"
          min="0"
          max="15"
          value={m}
          onChange={(e) => M(+e.target.value)}
        />
      </label>
      <button
        onClick={() => {
          T(32);
          M(4);
        }}
      >
        Reset inputs
      </button>
      <output>
        {t <= 30 ? "Normal" : m < 5 ? "Monitoring" : "Heat warning"} · Above
        30°C for at least five minutes
      </output>
    </article>
  );
}
