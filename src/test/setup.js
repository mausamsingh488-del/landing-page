import "@testing-library/jest-dom/vitest";
import { beforeAll, afterAll, afterEach } from "vitest";
import { server } from "./mocks/server";

/* ───────────────────────────── */
/* 🌐 MSW LIFECYCLE */

beforeAll(() => server.listen());

afterEach(() => {
  server.resetHandlers();
});

afterAll(() => server.close());

/* ───────────────────────────── */
/* 👁️ INTERSECTION OBSERVER MOCK */

if (typeof window !== "undefined" && !window.IntersectionObserver) {
  window.IntersectionObserver = class IntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

/* ───────────────────────────── */
/* 🎨 CANVAS MOCK (IMPORTANT FIX) */

HTMLCanvasElement.prototype.getContext = function () {
  return {
    setTransform: () => {},
    scale: () => {},
    clearRect: () => {},
    beginPath: () => {},
    arc: () => {},
    fill: () => {},
    stroke: () => {},
    ellipse: () => {},
    createRadialGradient: () => ({
      addColorStop: () => {},
    }),
  };
};