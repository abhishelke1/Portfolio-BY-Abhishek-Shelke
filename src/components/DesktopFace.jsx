import { useEffect, useRef } from "react";
import { useMotionPreference } from "./MotionProvider";

export default function DesktopFace() {
  const face = useRef(null);
  const { paused } = useMotionPreference();
  useEffect(() => {
    if (paused) return;
    const el = face.current;
    let frame;
    function follow(event) {
      if (event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const { left, top, width, height, bottom } = el.getBoundingClientRect();
        if (bottom <= 0 || top >= innerHeight) return;
        const x = (event.clientX - left) / width - 0.46;
        const y = (event.clientY - top) / height - 0.27;
        el.style.setProperty("--look-x", 12 * Math.tanh(x * 2.8) + "px");
        el.style.setProperty("--look-y", 8 * Math.tanh(y * 2) + "px");
      });
    }
    function reset() {
      cancelAnimationFrame(frame);
      el.style.removeProperty("--look-x");
      el.style.removeProperty("--look-y");
    }
    window.addEventListener("pointermove", follow, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      reset();
      window.removeEventListener("pointermove", follow);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, [paused]);
  return (
    <svg
      className="screen-art"
      viewBox="0 0 768 512"
      ref={face}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="pixel">
          <stop offset=".64" stopColor="#2e241b" />
          <stop offset="1" stopColor="#2e241b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="scan" x2="0" y2="1">
          <stop stopColor="#ffbf7e" stopOpacity="0" />
          <stop offset="1" stopColor="#ffbf7e" stopOpacity=".1" />
        </linearGradient>
        <clipPath id="glass">
          <path d="M265 84Q274 69 420 82L462 111L455 222Q454 249 348 241L269 233Q248 232 248 209Z" />
        </clipPath>
      </defs>
      <g className="tracking">
        <ellipse cx="327" cy="135" rx="24" ry="34" fill="url(#pixel)" />
        <ellipse cx="380" cy="137" rx="24" ry="34" fill="url(#pixel)" />
        <g className="gaze">
          <g className="eyes" fill="#ff700f">
            <rect x="322" y="122" width="10" height="25" rx="1" />
            <rect x="375" y="124" width="10" height="25" rx="1" />
          </g>
        </g>
        <g clipPath="url(#glass)">
          <rect
            className="scan"
            x="245"
            y="40"
            width="220"
            height="29"
            fill="url(#scan)"
          />
        </g>
        <g
          className="steam"
          stroke="#a18b75"
          fill="none"
          strokeLinecap="round"
          strokeWidth="2.6"
        >
          <path d="M601 183q-11-12 0-24t0-24" />
          <path d="M616 181q-12-12 0-24t0-24" />
          <path d="M631 183q-11-12 0-24t0-24" />
        </g>
      </g>
    </svg>
  );
}
