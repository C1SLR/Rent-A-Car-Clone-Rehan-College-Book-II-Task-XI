"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { User, Mail, Calendar, MapPin, DollarSign, Loader2, LogOut } from "lucide-react";

interface Booking {
  _id: string;
  carId: {
    brand: string;
    model: string;
    pricePerDay: number;
  };
  startDate: string;
  endDate: string;
  pickupLocation: string;
  dropoffLocation: string;
  totalPrice: number;
  status: "Pending" | "Confirmed" | "Cancelled";
  createdAt: string;
}

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/bookings");
      if (!res.ok) {
        setError("Failed to load bookings");
        return;
      }
      const data = await res.json();
      setBookings(data.data || []);
    } catch (err) {
      setError("An error occurred while loading bookings");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }

    if (status === "authenticated") {
      fetchBookings();
    }
  }, [status, router]);

  if (status === "loading" || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-zinc-950">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-zinc-800 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30">
                <User className="w-8 h-8 text-emerald-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{session?.user?.name || "User"}</h1>
                <p className="text-gray-600 dark:text-zinc-400 flex items-center gap-1 mt-1">
                  <Mail className="w-4 h-4" />
                  {session?.user?.email}
                </p>
              </div>
            </div>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold transition flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>

          {/* User Role Badge */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300">
              {session?.user && 'role' in session.user && session.user.role === "Admin" ? "Admin User" : "Regular User"}
            </span>
          </div>
        </div>

        {/* Bookings Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">My Bookings</h2>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <p className="text-red-800 dark:text-red-300 text-sm font-medium">{error}</p>
            </div>
          )}

          {bookings.length === 0 ? (
            <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg p-12 border border-gray-200 dark:border-zinc-800 text-center">
              <Calendar className="w-16 h-16 text-gray-300 dark:text-zinc-700 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Bookings Yet</h3>
              <p className="text-gray-600 dark:text-zinc-400 mb-6">You haven't made any car bookings yet.</p>
              <Link
                href="/"
                className="inline-block px-6 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition"
              >
                Browse Cars
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking._id}
                  className="bg-white dark:bg-zinc-900 rounded-xl shadow-md border border-gray-200 dark:border-zinc-800 overflow-hidden hover:shadow-lg transition"
                >
                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Booking Info */}
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                          {booking.carId?.brand} {booking.carId?.model}
                        </h3>

                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <Calendar className="w-5 h-5 text-emerald-600 shrink-0" />
                            <div>
                              <p className="text-sm text-gray-600 dark:text-zinc-400">Dates</p>
                              <p className="font-semibold text-gray-900 dark:text-white">
                                {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <MapPin className="w-5 h-5 text-emerald-600 shrink-0" />
                            <div>
                              <p className="text-sm text-gray-600 dark:text-zinc-400">Pickup</p>
                              <p className="font-semibold text-gray-900 dark:text-white">{booking.pickupLocation}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <MapPin className="w-5 h-5 text-emerald-600 shrink-0" />
                            <div>
                              <p className="text-sm text-gray-600 dark:text-zinc-400">Dropoff</p>
                              <p className="font-semibold text-gray-900 dark:text-white">{booking.dropoffLocation}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Pricing & Status */}
                      <div>
                        <div className="flex items-center gap-3 mb-6">
                          <DollarSign className="w-5 h-5 text-emerald-600 shrink-0" />
                          <div>
                            <p className="text-sm text-gray-600 dark:text-zinc-400">Total Price</p>
                            <p className="text-2xl font-bold text-emerald-600">
                              Rs. {booking.totalPrice?.toLocaleString()}
                            </p>
                          </div>
                        </div>

                        <div>
                          <p className="text-sm text-gray-600 dark:text-zinc-400 mb-2">Status</p>
                          <span
                            className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${
                              booking.status === "Confirmed"
                                ? "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300"
                                : booking.status === "Pending"
                                  ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300"
                                  : "bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-300"
                            }`}
                          >
                            {booking.status}
                          </span>
                        </div>

                        <div className="mt-4">
                          <p className="text-xs text-gray-500 dark:text-zinc-500">
                            Booked on {new Date(booking.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
