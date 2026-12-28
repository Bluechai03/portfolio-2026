import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// next/font only works inside the Next build; in tests it returns a plain class name.
vi.mock("next/font/google", () => ({
  Archivo: () => ({ className: "font-archivo" }),
}));

// jsdom has no layout, so nothing is ever on the screen there. What moves is tested in the browser (e2e/).
class NoObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
vi.stubGlobal("IntersectionObserver", NoObserver);
vi.stubGlobal("ResizeObserver", NoObserver);
window.matchMedia ??= (query: string) =>
  ({ matches: false, media: query, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList;
