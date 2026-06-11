import mongoose, { Schema, Document, Model } from "mongoose";

export interface IBooking extends Document {
  userId?: mongoose.Types.ObjectId | string;
  carId: mongoose.Types.ObjectId | string;
  name?: string;
  email?: string;
  phone?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  pickupLocation: string;
  dropoffLocation: string;
  startDate: Date;
  endDate: Date;
  totalPrice: number;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
}

const BookingSchema = new Schema<IBooking>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    carId: { type: Schema.Types.ObjectId, ref: "Car", required: true },
    name: { type: String },
    email: { type: String },
    phone: { type: String },
    customerName: { type: String },
    customerEmail: { type: String },
    customerPhone: { type: String },
    pickupLocation: { type: String, required: true },
    dropoffLocation: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    totalPrice: { type: Number, required: true },
    status: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled'], default: 'Pending' },
  },
  { timestamps: true }
);

// Index for faster queries by userId
BookingSchema.index({ userId: 1 });

export const BookingModel: Model<IBooking> = mongoose.models.Booking || mongoose.model<IBooking>("Booking", BookingSchema);
