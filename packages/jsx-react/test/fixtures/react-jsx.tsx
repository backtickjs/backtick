// JSX typed as React types it, through this package's `jsx-runtime`.
export const drawn = <div className="card">{1}</div>;

// @ts-expect-error: `className` is a string, not a number
export const wrong = <div className={1} />;

// Tags a package adds to React's, as `@react-three/fiber` adds `<mesh>`.
declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      mesh: { position: number };
    }
  }
}

export const added = <mesh position={1} />;
// @ts-expect-error: `position` is a number
export const addedWrong = <mesh position="1" />;
