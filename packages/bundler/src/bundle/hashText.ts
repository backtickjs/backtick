// 64-bit FNV-1a, as the compiler's: synchronous, and on every server, where
// Web Crypto is asynchronous and `node:crypto` isn't everywhere.
export function hashText(input: string): string {
  let hash = 0xcbf29ce484222325n;
  for (let i = 0; i < input.length; i++) {
    hash ^= BigInt(input.charCodeAt(i));
    hash = (hash * 0x100000001b3n) & 0xffffffffffffffffn;
  }
  return hash.toString(36);
}
