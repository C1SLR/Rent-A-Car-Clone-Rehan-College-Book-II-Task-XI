"use client";

import React, { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { X, Calendar, MapPin, DollarSign, Check, Phone, User, Mail, ChevronDown, AlertCircle } from "lucide-react";
import { Car } from "../types";

interface BookingModalProps {
  car: Car;
  pickupLocation: string;
  startDate: string;
  endDate: string;
  onClose: () => void;
  onBookingSuccess: (bookingDetails: {
    car: Car;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    pickupLocation: string;
    dropoffLocation: string;
    startDate: string;
    endDate: string;
    totalPrice: number;
    days: number;
    bookingId: string;
  }) => void;
}

export function BookingModal({
  car,
  pickupLocation: initialPickupLocation,
  startDate: initialStartDate,
  endDate: initialEndDate,
  onClose,
  onBookingSuccess,
}: BookingModalProps) {
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
      pickupLocation: "",
      dropoffLocation: "",
      startDate: initialStartDate || new Date().toISOString().split("T")[0],
      endDate: initialEndDate || new Date(Date.now() + 86400000).toISOString().split("T")[0],
    });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");
  
  const { data: session, status } = useSession();
  const router = useRouter();

  // Calculate rental days
  const date1 = new Date(formData.startDate);
  const date2 = new Date(formData.endDate);
  const diffTime = Math.abs(date2.getTime() - date1.getTime());
  const diffDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
  const totalPrice = diffDays * car.pricePerDay;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if user is authenticated
    if (status === "unauthenticated") {
      setError("Please log in to make a booking");
      // Redirect to login after 2 seconds
      setTimeout(() => {
        router.push("/login");
      }, 2000);
      return;
    }

    if (!formData.customerName || !formData.customerEmail || !formData.customerPhone) {
      setError("Please fill in all contact details!");
      return;
    }

    setError("");
    setIsSubmitting(true);
    
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          carId: car._id || car.id,
          name: formData.customerName,
          email: formData.customerEmail,
          phone: formData.customerPhone,
          pickupLocation: formData.pickupLocation,
          dropoffLocation: formData.dropoffLocation,
          startDate: formData.startDate,
          endDate: formData.endDate,
          totalPrice,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsSubmitting(false);
        setIsSuccess(true);
        onBookingSuccess({
          car,
          ...formData,
          totalPrice,
          days: diffDays,
          bookingId: data.data?._id || "BK" + Math.floor(100000 + Math.random() * 900000),
        });
      } else {
        setError(data.error || "Failed to create booking. Please try again.");
        setIsSubmitting(false);
      }
    } catch {
      setError("An error occurred while creating your booking. Please try again.");
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
        <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-3xl p-8 text-center shadow-2xl relative overflow-hidden">
          <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Booking Confirmed!
          </h2>
          <p className="text-gray-600 dark:text-zinc-400 text-sm mb-6 leading-relaxed">
            Thank you for renting with Rently.pk! Your booking for <span className="font-semibold text-emerald-600">{car.name}</span> has been processed successfully. We have sent a confirmation message.
          </p>
          <div className="bg-gray-50 dark:bg-zinc-800/50 rounded-2xl p-4 text-left space-y-2 mb-6 border border-gray-100 dark:border-zinc-800 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Customer:</span>
              <span className="font-medium text-gray-900 dark:text-white">{formData.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Duration:</span>
              <span className="font-medium text-gray-900 dark:text-white">{diffDays} {diffDays === 1 ? "day" : "days"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Pickup:</span>
              <span className="font-medium text-gray-900 dark:text-white">{formData.pickupLocation}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-zinc-700">
              <span className="font-semibold text-gray-700 dark:text-zinc-300">Total Price:</span>
              <span className="font-bold text-emerald-600">Rs. {totalPrice.toLocaleString()}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-2xl transition duration-200"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl overflow-hidden my-8 relative flex flex-col md:flex-row">
        
        {/* Right Close Button for Mobile */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-black/5 hover:bg-black/10 text-gray-500 dark:bg-white/5 dark:text-zinc-400 dark:hover:bg-white/10 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Car Details Side Panel */}
        <div className="w-full md:w-5/12 bg-gray-50 dark:bg-zinc-950 p-6 flex flex-col justify-between border-r border-gray-100 dark:border-zinc-800">
          <div>
            <span className="px-2.5 py-1 text-xs font-semibold tracking-wider text-emerald-700 bg-emerald-50 rounded-full dark:bg-emerald-950/50 dark:text-emerald-400">
              {car.type}
          {error && (
            <div className="mb-4 p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
              <p className="text-red-800 dark:text-red-300 text-sm font-medium">{error}</p>
            </div>
          )}

          {status === "unauthenticated" && (
            <div className="mb-4 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
              <p className="text-blue-800 dark:text-blue-300 text-sm font-medium">
                📝 Please log in to complete your booking. Redirecting to login page...
              </p>
            </div>
          )}

            </span>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-3 mb-1">
              {car.name}
            </h3>
            <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold mb-4">
              {car.brand}
            </p>
            <div className="rounded-2xl overflow-hidden h-36 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 mb-6">
              <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
            </div>

            <div className="space-y-2 text-sm text-gray-600 dark:text-zinc-400">
              <div className="flex justify-between">
                <span>Daily Rate:</span>
                <span className="font-semibold text-gray-900 dark:text-white">Rs. {car.pricePerDay.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Duration:</span>
                <span className="font-semibold text-gray-900 dark:text-white">{diffDays} {diffDays === 1 ? "day" : "days"}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200 dark:border-zinc-800 mt-6">
            <span className="text-xs text-gray-400 block mb-1">Total Estimated Price</span>
            <div className="text-2xl font-extrabold text-emerald-600">
              Rs. {totalPrice.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <div className="w-full md:w-7/12 p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-6">
            Reservation Form
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Contact Details */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                  <input
                    type="text"
                    name="customerName"
                    required
                    placeholder="e.g. Umar Farooq"
                    value={formData.customerName}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm dark:bg-zinc-850 dark:border-zinc-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                    <input
                      type="tel"
                      name="customerPhone"
                      required
                      placeholder="e.g. 03001234567"
                      value={formData.customerPhone}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm dark:bg-zinc-850 dark:border-zinc-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                    <input
                      type="email"
                      name="customerEmail"
                      required
                      placeholder="e.g. user@example.com"
                      value={formData.customerEmail}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm dark:bg-zinc-850 dark:border-zinc-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Rental Details */}
            <div className="pt-4 border-t border-gray-100 dark:border-zinc-800 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Pickup Location
                  </label>
                  <div className="relative">
                    <select
                      name="pickupLocation"
                      value={formData.pickupLocation}
                      onChange={handleChange}
                      className="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm text-gray-900 dark:text-white dark:bg-zinc-850 dark:border-zinc-800 dark:scheme-dark appearance-none cursor-pointer"
                    >
                      <option value="" disabled selected className="bg-white text-gray-400 dark:bg-zinc-900 dark:text-zinc-500">Select Pickup Location</option>
                      <option value="Lahore" className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">Lahore</option>
                      <option value="Karachi" className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">Karachi</option>
                      <option value="Islamabad" className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">Islamabad</option>
                      <option value="Rawalpindi" className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">Rawalpindi</option>
                      <option value="Faisalabad" className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">Faisalabad</option>
                      <option value="Multan" className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">Multan</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Dropoff Location
                  </label>
                  <div className="relative">
                    <select
                      name="dropoffLocation"
                      value={formData.dropoffLocation}
                      onChange={handleChange}
                      className="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm text-gray-900 dark:text-white dark:bg-zinc-850 dark:border-zinc-800 dark:scheme-dark appearance-none cursor-pointer"
                    >
                      <option value="" disabled selected className="bg-white text-gray-400 dark:bg-zinc-900 dark:text-zinc-500">Select Dropoff Location</option>
                      <option value="Lahore" className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">Lahore</option>
                      <option value="Karachi" className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">Karachi</option>
                      <option value="Islamabad" className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">Islamabad</option>
                      <option value="Rawalpindi" className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">Rawalpindi</option>
                      <option value="Faisalabad" className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">Faisalabad</option>
                      <option value="Multan" className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">Multan</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Start Date
                  </label>
                  <input
                    type="date"
                    name="startDate"
                    required
                    value={formData.startDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm dark:bg-zinc-850 dark:border-zinc-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    End Date
                  </label>
                  <input
                    type="date"
                    name="endDate"
                    required
                    value={formData.endDate}
                    onChange={handleChange}
                    min={formData.startDate}
                    className="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm dark:bg-zinc-850 dark:border-zinc-800 dark:text-white"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-4 py-4 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold rounded-2xl shadow-lg shadow-emerald-600/10 transition duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <span>Confirm Booking (Rs. {totalPrice.toLocaleString()})</span>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
