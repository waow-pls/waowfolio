import scene from "../doodle/planet-scene.txt?raw";

const PAINT_SIZE = "@paint720x1440(";

type DoodleElement = HTMLElement & {
  shadowRoot: ShadowRoot | null;
};

const root = document.querySelector<HTMLElement>("[data-doodle-bg]");
const doodle = root?.querySelector<DoodleElement>("css-doodle");

function syncPaused() {
  root?.classList.toggle("is-paused", document.hidden);
}

function canvasOf(el: DoodleElement) {
  const canvas = el.shadowRoot?.querySelector("canvas");
  return canvas instanceof HTMLCanvasElement ? canvas : null;
}

function freezeFrame(el: DoodleElement) {
  const canvas = canvasOf(el);
  if (!canvas?.width || !canvas.height) return false;

  try {
    const image = document.createElement("img");
    image.className = "doodle-frame";
    image.alt = "";
    image.decoding = "async";
    image.src = canvas.toDataURL("image/webp", 0.9);
    el.replaceWith(image);
    root?.classList.add("is-ready");
    return true;
  } catch {
    root?.classList.add("is-ready");
    return false;
  }
}

function whenPainted(el: DoodleElement) {
  return new Promise<void>((resolve) => {
    const started = performance.now();

    const tick = () => {
      const canvas = canvasOf(el);
      if (canvas?.width && canvas.height) {
        resolve();
        return;
      }
      if (performance.now() - started > 8000) {
        resolve();
        return;
      }
      requestAnimationFrame(tick);
    };

    el.addEventListener("render", () => requestAnimationFrame(tick), { once: true });
    tick();
  });
}

if (root && doodle) {
  doodle.textContent = scene.replace("@paint(", PAINT_SIZE);
  syncPaused();
  document.addEventListener("visibilitychange", syncPaused);

  void import("css-doodle").then(async () => {
    await customElements.whenDefined("css-doodle");
    await whenPainted(doodle);
    freezeFrame(doodle);
  });
}
