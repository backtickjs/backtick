const Point = cs`class Point {
  constructor(readonly x: number) {}
}`;
const value = cs`(() => {
  const n = 1;
  return n + 1;
})()`;
