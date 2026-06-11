import { NextResponse, NextRequest } from "next/server";
import dbConnect from "@/app/lib/db";
import { BookingModel } from "@/app/models/Booking";
import { getAuthUser } from "@/app/lib/auth";

export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    const user = await getAuthUser();

    // Admins see all bookings, users see only their own
    let query = {};
    if (user && user.role !== "Admin") {
      query = { userId: user.id };
    }

    const bookings = await BookingModel.find(query).populate("carId");
    return NextResponse.json({ success: true, data: bookings });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    // Verify user is authenticated
    const user = await getAuthUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized: Please log in to make a booking" },
        { status: 401 }
      );
    }

    await dbConnect();
    const body = await request.json();

    // Validate required fields
    if (!body.carId || !body.startDate || !body.endDate) {
      return NextResponse.json(
        { success: false, error: "Missing required booking fields" },
        { status: 400 }
      );
    }

    // Create new booking document in MongoDB with user association
    const newBooking = await BookingModel.create({
      userId: user.id,
      carId: body.carId,
      name: body.name || user.name,
      email: body.email || user.email,
      phone: body.phone,
      pickupLocation: body.pickupLocation,
      dropoffLocation: body.dropoffLocation,
      startDate: new Date(body.startDate),
      endDate: new Date(body.endDate),
      totalPrice: Number(body.totalPrice),
      status: "Confirmed", // default direct confirm
    });

    return NextResponse.json({ success: true, data: newBooking }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
