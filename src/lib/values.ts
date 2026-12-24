export const rnd = (i: number, k: number) => {
  const n = Math.sin((i + 1) * k) * 43758.5453;
  return n - Math.floor(n);
};

export const weight = (i: number) => rnd(i, 12.9898) + rnd(i, 78.233) - 1;

const mix = (a: number[], b: number[], t: number) =>
  `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * t)).join(",")})`;

export const shade = (v: number) =>
  v > 0
    ? mix([40, 40, 40], [255, 255, 255], Math.min(1, v * 1.2))
    : mix([40, 40, 40], [255, 85, 51], Math.min(1, -v * 1.2));

export const three = (v: number, empty = "#3A3A3A") =>
  v > 0.24 ? "#FFFFFF" : v < -0.24 ? "#FF5533" : empty;
