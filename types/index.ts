export type Category =
  | "whale"
  | "owl"
  | "street_dog"
  | "bird"
  | "aurora";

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
