import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICar extends Document {
  name: string;
  brand: string;
  type: 'SUV' | 'Sedan' | 'Hatchback' | 'Crossover' | 'Luxury' | 'Van';
  fuelType: 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric';
  transmission: 'Automatic' | 'Manual';
  seats: number;
  luggage: number;
  pricePerDay: number;
  image: string;
  rating: number;
  reviewsCount: number;
  features: string[];
  isFeatured: boolean;
  isAvailable: boolean;
}

const CarSchema = new Schema<ICar>(
  {
    name: { type: String, required: true },
    brand: { type: String, required: true },
    type: { type: String, enum: ['SUV', 'Sedan', 'Hatchback', 'Crossover', 'Luxury', 'Van'], required: true },
    fuelType: { type: String, enum: ['Petrol', 'Diesel', 'Hybrid', 'Electric'], required: true },
    transmission: { type: String, enum: ['Automatic', 'Manual'], required: true },
    seats: { type: Number, required: true },
    luggage: { type: Number, required: true },
    pricePerDay: { type: Number, required: true },
    image: { type: String, required: true },
    rating: { type: Number, default: 4.5 },
    reviewsCount: { type: Number, default: 0 },
    features: { type: [String], default: [] },
    isFeatured: { type: Boolean, default: false },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const CarModel: Model<ICar> = mongoose.models.Car || mongoose.model<ICar>("Car", CarSchema);
