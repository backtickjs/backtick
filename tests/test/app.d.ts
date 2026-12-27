// Modules a client provides, which no package here does: `app`, as the tests'
// clients do (`tsxHooks.ts`), and `analytics`, which none of them does.
declare module "app" {
  export const answer: number;
  export function greet(): string;
  export const storage: { get: (key: string) => string | null };
  export const geometry: {
    Circle: new (radius: number) => { radius: number; diameter: number };
  };
}
declare module "analytics" {
  export function track(): void;
}
