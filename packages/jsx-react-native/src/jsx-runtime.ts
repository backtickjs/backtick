import {
  Fragment,
  type JSX as ReactJSX,
  jsx as reactJsx,
} from "@backtickjs/jsx-react/jsx-runtime";

// JSX as React Native has it, for a host's JSX and a script's alike: React's,
// but with no intrinsic elements. `View` and `Text` are components, so a
// `<div>`, which would fail on the device, fails to typecheck instead.
export declare namespace JSX {
  export type Element = ReactJSX.Element;
  export type ElementType = Exclude<ReactJSX.ElementType, string>;
  export type ElementClass = ReactJSX.ElementClass;
  export type ElementAttributesProperty = ReactJSX.ElementAttributesProperty;
  export type ElementChildrenAttribute = ReactJSX.ElementChildrenAttribute;
  export type LibraryManagedAttributes<C, P> =
    ReactJSX.LibraryManagedAttributes<C, P>;
  export type IntrinsicAttributes = ReactJSX.IntrinsicAttributes;
  export type IntrinsicClassAttributes<T> =
    ReactJSX.IntrinsicClassAttributes<T>;
  export interface IntrinsicElements {}
}

export { Fragment };

export const jsx: (
  type: JSX.ElementType,
  props: unknown,
  key?: string | number,
) => JSX.Element = reactJsx;
export const jsxs = jsx;
// What a development build of the JSX transform calls, as Bun does.
export const jsxDEV = jsx;
