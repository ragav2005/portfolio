export const squares = (nums: string) => {
  const list = nums
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean)
    .slice(0, 8)
    .map(Number);
  const valid = list.length > 0 && list.every(Number.isFinite);
  const results = valid ? list.map((n) => n * n) : [];
  const sum = results.reduce((a, n) => a + n, 0) || 1;
  const height = (n: number) => ((n + sum * 0.03) / (sum + sum * 0.03 * results.length)) * 200;
  const stripes = results.map((n, i) => ({
    y: results.slice(0, i).reduce((a, m) => a + height(m), 0).toFixed(1),
    h: (height(n) + 0.4).toFixed(1),
    f: ["#FFB9D8", "#000000", "#FFFFFF", "#FF5533"][i % 4],
  }));
  const output = valid
    ? `[${results.map((n) => +n.toFixed(2)).join(", ")}]`
    : "Use numbers with commas between them";

  return { stripes, output };
};
