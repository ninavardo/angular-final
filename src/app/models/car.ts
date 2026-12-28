export interface CarSpecs {
  range: string;
  power: string;
  towing: string;
  drag: string;
  acceleration: string;
  wheels: string;
  seating: string;
  top_speed: string;
}

export interface Car {
  id: number;
  name: string;
  slug: string;
  category: string;
  price: number;
  range_miles: number;
  acceleration: string;
  top_speed: number;
  power: number;
  image: string;
  description: string;
  specs: CarSpecs;
  bestseller: boolean;
}
