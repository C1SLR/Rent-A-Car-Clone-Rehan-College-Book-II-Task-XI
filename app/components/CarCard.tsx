"use client";

import React from "react";
import { Star, Fuel, UserCheck, ShieldCheck, Heart, Calendar } from "lucide-react";
import { Car } from "../types";

interface CarCardProps {
  car: Car;
  onBook: (car: Car) => void;
}

export function CarCard({ car, onBook }: CarCardProps) {
  return (
    <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 dark:bg-zinc-900 dark:border-zinc-800 flex flex-col h-full">
      {/* Image Area */}
      <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-zinc-800">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 text-xs font-semibold tracking-wider text-emerald-700 bg-emerald-50 rounded-full dark:bg-emerald-950/50 dark:text-emerald-400">
            {car.type}
          </span>
        </div>
        <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-xs p-1.5 rounded-full text-gray-600 hover:text-red-500 transition cursor-pointer dark:bg-zinc-900/80 dark:text-zinc-400">
          <Heart className="w-4 h-4" />
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-1">
            {car.name}
          </h3>
          <div className="flex items-center gap-1 shrink-0 bg-amber-50 dark:bg-amber-950/30 px-2 py-0.5 rounded text-amber-600 font-semibold text-xs">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>{car.rating}</span>
          </div>
        </div>
        <p className="text-xs text-gray-400 dark:text-zinc-500 uppercase tracking-widest font-semibold mb-4">
          {car.brand}
        </p>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6 text-sm text-gray-600 dark:text-zinc-400">
          <div className="flex items-center gap-2">
            <Fuel className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>{car.fuelType}</span>
          </div>
          <div className="flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>{car.seats} Seats</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>AC / Power</span>
          </div>
        </div>

        {/* Pricing and Action */}
        <div className="mt-auto pt-4 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <span className="text-sm text-gray-500 dark:text-zinc-400">Daily Rate</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-gray-900 dark:text-white">Rs. {car.pricePerDay.toLocaleString()}</span>
              <span className="text-xs text-gray-500 dark:text-zinc-400">/day</span>
            </div>
          </div>
          <button
            onClick={() => onBook(car)}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-xl transition duration-200 shadow-sm shadow-emerald-600/10"
          >
            Rent Now
          </button>
        </div>
      </div>
    </div>
  );
}

export function CarSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden dark:bg-zinc-900 dark:border-zinc-800 flex flex-col h-full animate-pulse">
      <div className="h-48 bg-gray-200 dark:bg-zinc-800" />
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <div className="h-6 w-32 bg-gray-200 dark:bg-zinc-800 rounded" />
          <div className="h-5 w-10 bg-gray-200 dark:bg-zinc-800 rounded" />
        </div>
        <div className="h-4 w-20 bg-gray-100 dark:bg-zinc-850 rounded mb-4" />
        <div className="grid grid-cols-2 gap-3 mb-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-4 bg-gray-100 dark:bg-zinc-850 rounded w-full" />
          ))}
        </div>
        <div className="mt-auto pt-4 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-3 w-16 bg-gray-100 dark:bg-zinc-850 rounded" />
            <div className="h-6 w-24 bg-gray-200 dark:bg-zinc-800 rounded" />
          </div>
          <div className="h-10 w-24 bg-gray-200 dark:bg-zinc-800 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
