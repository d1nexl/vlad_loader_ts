export type Point = {
  x: number;
  y: number;
  z: number;
  heading: number;
};

type Config = {
  garage: Point;
  truck: Point;
  payPerBox: number;
};

export const config: Config = {
  garage: {
    x: 1960.8,
    y: 3754.03,
    z: 32.25,
    heading: 131.99,
  },

  truck: {
    x: 1976.25,
    y: 3751.6,
    z: 32.18,
    heading: 25.9,
  },

  payPerBox: 25,
};
