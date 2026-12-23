import { useEffect, useRef, useState } from "react";

const frames = [
  "/BattleArenaComponent/googleflow_4k_frame_1.png",
  "/BattleArenaComponent/googleflow_4k_frame_2.png",
  "/BattleArenaComponent/googleflow_4k_frame_3.png",
  "/BattleArenaComponent/googleflow_4k_frame_4.png",
  "/BattleArenaComponent/googleflow_4k_frame_5.png",
];

const FRAME_DURATION = 400;

export default function DeveloperFrames() {
  const [activeFrames, setActiveFrames] = useState([]);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [failed, setFailed] = useState(false);
  const settledRef = useRef(0);

  useEffect(() => {
    let cancelled = false;
    const loaded = [];

    const settle = (img, src, ok) => {
      if (cancelled) return;

      if (ok) {
        loaded.push(img);
        setActiveFrames((prev) => (prev.includes(src) ? prev : [...prev, src]));
      }

      settledRef.current += 1;

      if (settledRef.current === frames.length && loaded.length === 0) {
        setFailed(true);
      }
    };

    frames.forEach((src) => {
      const img = new Image();
      img.onload = () => settle(img, src, true);
      img.onerror = () => settle(img, src, false);
      img.src = src;
    });

    return () => {
      cancelled = true;
      loaded.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
      settledRef.current = 0;
    };
  }, []);

  useEffect(() => {
    if (activeFrames.length === 0) return undefined;

    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq?.matches) return undefined;

    const id = setInterval(() => {
      setCurrentFrame((prev) => (prev + 1) % activeFrames.length);
    }, FRAME_DURATION);

    return () => clearInterval(id);
  }, [activeFrames]);

  const currentSrc = activeFrames[currentFrame] ?? activeFrames[0];

  return (
    <div
      data-testid="developer-frames"
      className="frames-shell relative flex h-[240px] sm:h-[260px] w-full items-center justify-center overflow-hidden rounded-2xl border"
      style={{
        borderColor: "var(--ca-border)",
        backgroundColor: "var(--ca-bg-alt)",
      }}
    >
      {currentSrc && !failed ? (
        <img
          key={currentSrc}
          src={currentSrc}
          alt="Developer"
          className="h-full w-full object-cover"
          draggable={false}
          onError={() => setFailed(true)}
        />
      ) : (
        <span
          className="frames-fallback select-none text-sm"
          style={{ color: "var(--ca-text-muted)" }}
        >
          {failed ? "Developer content unavailable" : "Loading developer content…"}
        </span>
      )}
    </div>
  );
}
