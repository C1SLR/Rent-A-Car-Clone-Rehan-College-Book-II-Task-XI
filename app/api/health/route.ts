import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/db";
import { UserModel } from "@/app/models/User";
import { CarModel } from "@/app/models/Car";
import { BookingModel } from "@/app/models/Booking";

export async function GET() {
  try {
    // Try to connect to the database
    await dbConnect();

    // Get collection counts
    const userCount = await UserModel.countDocuments();
    const carCount = await CarModel.countDocuments();
    const bookingCount = await BookingModel.countDocuments();

    return NextResponse.json({
      success: true,
      message: "Database connection successful",
      data: {
        database: "MongoDB",
        users: userCount,
        cars: carCount,
        bookings: bookingCount,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: "Database connection failed",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
