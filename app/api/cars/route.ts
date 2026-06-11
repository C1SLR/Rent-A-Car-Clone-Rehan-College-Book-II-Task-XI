import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/db";
import { CarModel } from "@/app/models/Car";
import { MOCK_CARS } from "@/app/types";

export async function GET() {
  try {
    try {
      await dbConnect();
    } catch (dbErr: any) {
      console.warn("Database connection unavailable, falling back to local MOCK_CARS data", dbErr.message);
      return NextResponse.json({ success: true, data: MOCK_CARS, isFallback: true });
    }

    let cars = await CarModel.find({});

    // Seed data if empty
    if (cars.length === 0) {
      await CarModel.insertMany(MOCK_CARS);
      cars = await CarModel.find({});
    }

    return NextResponse.json({ success: true, data: cars });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}