// A default export compiled to CommonJS, as most React Native packages are.
declare class Slider<T extends number = number> {
  constructor(value: T);
  readonly value: T;
}
declare namespace Slider {
  const max: number;
}
export default Slider;
export interface SliderProps {
  value: number;
}
