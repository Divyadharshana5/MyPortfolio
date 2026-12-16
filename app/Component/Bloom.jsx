"use client";
import { useEffect, useRef, useState } from "react";
import Photo from "./Photo";
import { MoveHorizontal, Pause, Play } from "lucide-react";

export default function Bloom() {
  const canvas = useRef(null),
    spin = useRef({ x: 0, y: 0, paused: false });
  const [paused, setPaused] = useState(false),
    [failed, fail] = useState(false);
  useEffect(() => {
    let dispose,
      cancelled = false;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function motion() {
      setPaused((spin.current.paused = media.matches));
    }
    motion();
    media.addEventListener("change", motion);
    import("./sculpture")
      .then(({ mount }) => {
        if (!cancelled) dispose = mount(canvas.current, spin.current);
      })
      .catch(() => fail(true));
    return () => {
      cancelled = true;
      dispose?.();
      media.removeEventListener("change", motion);
    };
  }, []);
  return (
    <div
      className={paused ? "art still" : "art"}
      onPointerMove={(e) => {
        if (paused || e.pointerType === "touch") return;
        const box = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width - 0.5,
          y = (e.clientY - box.top) / box.height - 0.5;
        e.currentTarget.style.setProperty(
          "--tilt",
          "rotateX(" +
            -y * 22 +
            "deg) rotateY(" +
            x * 26 +
            "deg) translate3d(" +
            x * 24 +
            "px," +
            y * 20 +
            "px,0)",
        );
      }}
      onPointerLeave={(e) => e.currentTarget.style.removeProperty("--tilt")}
    >
      <div className="orbit" />
      <span className="glint" />
      <span className="glint second" />
      <span className="glint third" />
      <canvas
        ref={canvas}
        aria-label="Rose chrome sculpture. Drag or use arrow keys to rotate."
        aria-hidden={failed}
        tabIndex={failed ? -1 : 0}
        onKeyDown={(e) => {
          if (e.key.startsWith("Arrow")) {
            e.preventDefault();
            spin.current.y += { ArrowLeft: -0.3, ArrowRight: 0.3 }[e.key] || 0;
            spin.current.x += { ArrowUp: -0.3, ArrowDown: 0.3 }[e.key] || 0;
          }
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          spin.current.drag = [e.clientX, e.clientY];
        }}
        onLostPointerCapture={() => (spin.current.drag = null)}
        onPointerMove={(e) => {
          const s = spin.current;
          if (s.drag) {
            s.y += (e.clientX - s.drag[0]) * 0.012;
            s.x += (e.clientY - s.drag[1]) * 0.012;
            s.drag = [e.clientX, e.clientY];
          }
        }}
      />
      <Photo />

      <div className="controls">
        {!failed && (
          <>
            <MoveHorizontal size={17} />
            Drag to rotate
          </>
        )}
        <button
          aria-label={paused ? "Play rotation" : "Pause rotation"}
          onClick={() => setPaused((spin.current.paused = !paused))}
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
        </button>
      </div>
    </div>
  );
}
