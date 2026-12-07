// Light-theme tokens of design/tokens.css (the video is rendered on paper).
export const R = {
  paper: "#F8F8F5",
  paper2: "#EEEFEA",
  ink: "#191B20",
  ink2: "#474B54",
  ink3: "#6B6F78",
  rule: "#D5D7D1",
  laplas: "#1E4A86",
  laplasSoft: "rgba(30,74,134,.13)",
  born: "#B3173F",
  bornSoft: "rgba(179,23,63,.11)",
};
export const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
export const clamp01 = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** "10 000": the book's thousands separator. */
export const fmtInt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
