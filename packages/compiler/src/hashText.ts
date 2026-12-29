// 64-bit FNV-1a. The compiler runs one file at a time and cannot hand out
// coordinated identifiers, so what it names is told apart by a hash. At 64 bits
// an accidental collision is out of reach (the birthday bound sits around four
// billion texts).
export function hashText(input: string): string {
  let hash = 0xcbf29ce484222325n;
  for (let i = 0; i < input.length; i++) {
    hash ^= BigInt(input.charCodeAt(i));
    hash = (hash * 0x100000001b3n) & 0xffffffffffffffffn;
  }
  return hash.toString(36);
}
