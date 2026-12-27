// Modules a client provides, which no package here does.
declare module "app" {
  export function greet(name: string): string;
}
declare module "solid-js" {
  export function For(props: { each: unknown[] }): unknown;
}
declare module "solid-js/web" {
  export function Portal(): unknown;
}
declare module "@scope/ui/button" {
  export function button(): void;
}
