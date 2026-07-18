export interface Plant {
  _id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  category: "Succulent" | "Tropical" | "Herb" | "Foliage" | "Cactus";
  care: {
    light: "Low" | "Medium" | "Bright Indirect" | "Full Sun";
    water: "Minimal" | "Weekly" | "Twice Weekly" | "Daily";
    difficulty: "Easy" | "Medium" | "Hard";
    petSafe: boolean;
  };
  images: string[];
  location: string;
  sellerId: string;
  ratingAvg: number;
  reviewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Review {
  _id: string;
  plantId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface Interaction {
  _id: string;
  userId: string;
  plantId: string;
  action: "view" | "favorite" | "inquire";
  createdAt: Date;
}

export interface AIRecommendation {
  plantId: string;
  rank: number;
  reason: string;
}

export interface DoctorReport {
  speciesGuess: string;
  confidence: "High" | "Medium" | "Low";
  issues: Array<{
    name: string;
    severity: "mild" | "moderate" | "severe";
    description: string;
  }>;
  careRecommendations: string[];
  overallHealth: "Healthy" | "Needs Attention" | "Critical";
}

export interface UserProfile {
  _id: string;
  userId: string;
  checkups: DoctorReport[];
}
