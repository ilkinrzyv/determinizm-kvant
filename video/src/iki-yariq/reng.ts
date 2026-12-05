// Light-theme tokens of design/tokens.css (the video is rendered on paper).
export const R = {
  paper: "#F3EEE4",
  paper2: "#E9E2D3",
  ink: "#1A1916",
  ink2: "#5A554C",
  ink3: "#8C8577",
  rule: "#D3CAB7",
  laplas: "#25368A",
  laplasSoft: "rgba(37,54,138,.16)",
  born: "#C4461C",
  bornSoft: "rgba(196,70,28,.14)",
};
export const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
export const clamp01 = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** "10 000": the book's thousands separator. */
export const fmtInt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
