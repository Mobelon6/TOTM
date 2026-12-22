/** Small UI pictograms, independent of installed icon-font versions/themes. */
const PATHS = Object.freeze({
  popout: ["M3 4h18v16H3z", "M3 9h18", "M7 12h10v5H7z"],
  portrait: ["M12 12a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7z", "M4.5 20c.25-4.5 2.75-6.5 7.5-6.5s7.25 2 7.5 6.5"],
  minimize: ["M5 16h14"],
  close: ["M6 6l12 12", "M18 6L6 18"]
});

export function createControlIcon(name) {
  const paths = PATHS[name];
  if (!paths) throw new Error(`Unknown TOTM control icon: ${name}`);
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.9");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  for (const d of paths) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    svg.append(path);
  }
  return svg;
}
