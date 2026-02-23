export type Category =
  // Existing
  | "whale"
  | "owl"
  | "street_dog"
  | "bird"
  | "aurora"
  // US common
  | "deer"
  | "bear"
  | "eagle"
  | "fox"
  | "alligator"
  | "bison"
  | "coyote"
  // India common
  | "elephant"
  | "tiger"
  | "monkey"
  | "peacock"
  | "leopard"
  | "rhino"
  | "cobra";

export type ViewMode = "wildlife" | "community";

export interface Sighting {
  id: string;
  category: Category;
  lat: number;
  lng: number;
  timestamp: Date;
  description?: string;
  location?: string;
  reporter?: string;
}

export interface GeofenceZone {
  id: string;
  name: string;
  coordinates: number[][][];
}
