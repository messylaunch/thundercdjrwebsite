export type BodyStyle =
  | "Sedan"
  | "SUV"
  | "Truck"
  | "Minivan"
  | "Coupe"
  | "Convertible"
  | "Hatchback";

export type Condition = "New" | "Used" | "Certified Pre-Owned";

export type Drivetrain = "FWD" | "RWD" | "AWD" | "4WD";

export type FuelType = "Gasoline" | "Diesel" | "Hybrid" | "Electric" | "Flex Fuel";

export type Make = "Chrysler" | "Dodge" | "Jeep" | "Ram";

export type VehicleBadge =
  | "New Arrival"
  | "Price Drop"
  | "Certified"
  | "Low Mileage"
  | "One Owner"
  | "Limited Stock"
  | "Employee Pick";

export interface Vehicle {
  id: string;
  slug: string;
  year: number;
  make: Make;
  model: string;
  trim: string;
  bodyStyle: BodyStyle;
  condition: Condition;
  price: number;
  msrp?: number;
  mileage: number;
  exteriorColor: string;
  exteriorColorHex: string;
  interiorColor: string;
  drivetrain: Drivetrain;
  engine: string;
  transmission: string;
  fuelType: FuelType;
  mpgCity: number;
  mpgHighway: number;
  seating: number;
  stockNumber: string;
  vin: string;
  daysOnLot: number;
  badges: VehicleBadge[];
  features: string[];
  highlights: string[];
  description: string;
}

export type BlogCategory =
  | "Buying Guides"
  | "Model Spotlights"
  | "Dealership News"
  | "Community"
  | "Service Tips";

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  content: string[];
  author: string;
  authorRole: string;
  date: string;
  readTimeMinutes: number;
  featured?: boolean;
  graphicSeed: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  vehicle: string;
  quote: string;
  rating: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: "Sales" | "Service" | "Finance" | "Leadership";
  bio: string;
  yearsAtThunder: number;
}

export interface FAQ {
  question: string;
  answer: string;
  category: "Buying" | "Financing" | "Service" | "Trade-In";
}
