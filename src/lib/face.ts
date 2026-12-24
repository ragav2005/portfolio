export type Stroke = { c: string; d: string };

type Point = [number, number];

const curve = (c: string, a: Point, b: Point, d: Point) => ({
  c,
  pts: Array.from({ length: 15 }, (_, i) => {
    const t = i / 14;
    const u = 1 - t;
    return [
      u * u * a[0] + 2 * u * t * b[0] + t * t * d[0],
      u * u * a[1] + 2 * u * t * b[1] + t * t * d[1],
    ];
  }),
});

const curves = [
  curve("#2A3CFF", [33, 62], [40, 40], [46, 62]),
  curve("#2A3CFF", [56, 62], [62, 40], [68, 62]),
  curve("#000000", [33, 78], [51, 112], [69, 77]),
];

export const FACE_POINTS = 45;

export const face = (n: number): Stroke[] =>
  curves.flatMap(({ c, pts }, i) => {
    const k = Math.min(15, n - i * 15);
    if (k <= 1) return [];
    const d = pts
      .slice(0, k)
      .map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
      .join("L");
    return [{ c, d: `M${d}` }];
  });
