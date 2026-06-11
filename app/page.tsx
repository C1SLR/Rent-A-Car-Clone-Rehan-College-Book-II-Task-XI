"use client";

import React, { useState, useEffect } from "react";
import { Navbar, Footer } from "./components/Layout";
import { CarCard, CarSkeleton } from "./components/CarCard";
import { BookingModal } from "./components/BookingModal";
import { MOCK_CARS, PAKISTANI_LOCATIONS, Car } from "./types";
import { Search, SlidersHorizontal, MapPin, Calendar, CheckCircle2, Star, ShieldCheck, HelpCircle, ChevronDown } from "lucide-react";

export default function Home() {
  // Search state
  const [pickupLocation, setPickupLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Filters state
  const [selectedType, setSelectedType] = useState<string>("All");
  const [selectedBrand, setSelectedBrand] = useState<string>("All");
  const [selectedFuel, setSelectedFuel] = useState<string>("All");
  const [maxPrice, setMaxPrice] = useState<number>(50000);
  const [sortBy, setSortBy] = useState<string>("recommended");
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [cars, setCars] = useState<Car[]>([]);
  const [error, setError] = useState("");

  // Fetch cars from API on mount
  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await fetch("/api/cars");
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          setCars(data.data);
          setError("");
        } else {
          setError("Failed to load cars");
          // Fallback to MOCK_CARS if API fails
          setCars(MOCK_CARS);
        }
      } catch (err) {
        console.error("Error fetching cars:", err);
        // Fallback to MOCK_CARS if fetch fails
        setCars(MOCK_CARS);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCars();
  }, []);

  // Booking Modal State
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  // Filter lists
  const carTypes = ["All", "SUV", "Sedan", "Hatchback", "Luxury"];
  const carBrands = ["All", "Honda", "Toyota", "Suzuki", "KIA", "Hyundai", "Changan", "Audi"];
  const fuelTypes = ["All", "Petrol", "Diesel", "Hybrid", "Electric"];

  // Filter & Sort Logic
  const filteredCars = cars.filter((car: Car) => {
    const matchesType = selectedType === "All" || car.type === selectedType;
    const matchesBrand = selectedBrand === "All" || car.brand === selectedBrand;
    const matchesFuel = selectedFuel === "All" || car.fuelType === selectedFuel;
    const matchesPrice = car.pricePerDay <= maxPrice;
    return matchesType && matchesBrand && matchesFuel && matchesPrice;
  }).sort((a: Car, b: Car) => {
    if (sortBy === "price-low") return a.pricePerDay - b.pricePerDay;
    if (sortBy === "price-high") return b.pricePerDay - a.pricePerDay;
    if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
    return 0; // Default/recommended
  });

  const featuredCars = cars.filter((car: Car) => car.isFeatured);

  const handleBookingSuccess = async (bookingDetails: {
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
  }) => {
    console.log("Booking Successful!", bookingDetails);
    // Booking modal handles the API call now
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-zinc-950 font-sans text-gray-900 dark:text-zinc-100 transition-colors duration-200">
      <Navbar />

      {/* Hero Section */}
      <header className="relative bg-linear-to-br from-emerald-950 via-emerald-900 to-slate-900 text-white overflow-hidden py-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#312e81_1px,transparent_1px)] bg-size-[16px_16px]" />
        
        <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Hero text */}
          <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
            <span className="px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              🚗 Premium Self-Drive Car Rental
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Rent the Perfect Car For Your Next <span className="text-emerald-400">Journey</span>
            </h1>
            <p className="text-lg text-emerald-100/80 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Explore Pakistan with unmatched comfort. Rent luxury sedans, sturdy SUVs, or affordable hatchbacks directly from verified owners. No hidden charges.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-semibold text-emerald-100">Clean Vehicles</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-semibold text-emerald-100">24/7 Assistance</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-semibold text-emerald-100">Flexible Bookings</span>
              </div>
            </div>
          </div>

          {/* Hero Image / Badge Area */}
          <div className="hidden lg:block w-full lg:w-1/2 relative">
            <div className="absolute -inset-4 bg-emerald-500/10 rounded-full blur-3xl" />
            <img
              src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800"
              alt="Premium Car"
              className="w-full h-auto object-cover rounded-3xl shadow-2xl relative border border-emerald-500/20"
            />
          </div>
        </div>
      </header>

      {/* Floating Search Bar */}
      <section className="relative -mt-12 px-4 sm:px-6 lg:px-8 z-20 max-w-5xl mx-auto w-full">
        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 dark:border-zinc-800">
          <form className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-500" /> Pickup Location
              </label>
              <div className="relative">
                <select
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm font-medium dark:bg-zinc-850 dark:border-zinc-800 dark:scheme-dark appearance-none cursor-pointer ${
                    pickupLocation ? "text-gray-900 dark:text-white" : "text-gray-400 dark:text-zinc-500"
                  }`}
                >
                  <option value="" disabled hidden>Select Location</option>
                  {PAKISTANI_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc} className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">
                      {loc}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                <Calendar className="w-3.5 h-3.5 text-emerald-500" /> Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm font-medium dark:bg-zinc-850 dark:border-zinc-800 dark:scheme-dark ${
                  startDate ? "text-gray-900 dark:text-white" : "text-gray-400 dark:text-zinc-500"
                }`}
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                <Calendar className="w-3.5 h-3.5 text-emerald-500" /> Return Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                min={startDate || new Date().toISOString().split("T")[0]}
                className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm font-medium dark:bg-zinc-850 dark:border-zinc-800 dark:scheme-dark ${
                  endDate ? "text-gray-900 dark:text-white" : "text-gray-400 dark:text-zinc-500"
                }`}
              />
            </div>

            <button
              type="button"
              onClick={() => {
                const element = document.getElementById("cars");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold rounded-2xl transition duration-200 shadow-lg shadow-emerald-600/10 flex items-center justify-center gap-2 cursor-pointer h-11.5"
            >
              <Search className="w-4.5 h-4.5" />
              <span>Search Cars</span>
            </button>
          </form>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12">
          <div>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold tracking-widest text-xs uppercase block mb-1">
              Popular Rides
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              Featured Rental Cars
            </h2>
          </div>
          <p className="text-gray-500 dark:text-zinc-400 max-w-md text-sm">
            Handpicked popular selections in Pakistan's premium ride market, perfectly designed for luxury and durability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading ? (
            [...Array(4)].map((_, i) => <CarSkeleton key={i} />)
          ) : (
            featuredCars.map((car) => (
              <CarCard key={car._id || car.id} car={car} onBook={(c) => setSelectedCar(c)} />
            ))
          )}
        </div>
      </section>

      {/* Main Browse Fleet Section */}
      <section className="py-20 bg-slate-100 dark:bg-zinc-900/40 border-t border-b border-gray-100 dark:border-zinc-900 px-4 sm:px-6 lg:px-8" id="cars">
        <div className="max-w-7xl mx-auto w-full">
          
          <div className="mb-12 text-center md:text-left">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold tracking-widest text-xs uppercase block mb-1">
              Explore Our Fleet
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              Find Your Perfect Match
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Mobile Filter Toggle */}
            <div className="lg:hidden flex items-center justify-between bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-gray-100 dark:border-zinc-800 mb-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 font-bold text-gray-900 dark:text-white"
              >
                <SlidersHorizontal className="w-4 h-4 text-emerald-500" /> 
                {showFilters ? "Hide Filters" : "Show Filters"}
              </button>
              <span className="text-xs font-semibold text-gray-500">{filteredCars.length} vehicles</span>
            </div>

            {/* Left Filter Sidebar */}
            <aside className={`w-full lg:w-1/4 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-gray-100 dark:border-zinc-800 space-y-6 self-start ${showFilters ? 'block' : 'hidden lg:block'}`}>
              <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-zinc-800">
                <span className="font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                  <SlidersHorizontal className="w-4 h-4 text-emerald-500" /> Filters
                </span>
                <button
                  onClick={() => {
                    setSelectedType("All");
                    setSelectedBrand("All");
                    setSelectedFuel("All");
                    setMaxPrice(50000);
                  }}
                  className="text-xs text-emerald-600 font-semibold hover:underline"
                >
                  Reset All
                </button>
              </div>

              {/* Price Range Filter */}
              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider mb-3">
                  Max Daily Rate: <span className="text-emerald-600">Rs. {maxPrice.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min="5000"
                  max="50000"
                  step="1000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
              </div>

              {/* Car Type Filter */}
              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider mb-3">
                  Car Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {carTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        selectedType === type
                          ? "bg-emerald-600 text-white"
                          : "bg-gray-50 text-gray-700 hover:bg-gray-100 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-750"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fuel Type Filter */}
              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider mb-3">
                  Fuel Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {fuelTypes.map((fuel) => (
                    <button
                      key={fuel}
                      onClick={() => setSelectedFuel(fuel)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        selectedFuel === fuel
                          ? "bg-emerald-600 text-white"
                          : "bg-gray-50 text-gray-700 hover:bg-gray-100 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-750"
                      }`}
                    >
                      {fuel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Car Brand Filter */}
              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider mb-3">
                  Brand
                </label>
                <div className="flex flex-wrap gap-2">
                  {carBrands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        selectedBrand === brand
                          ? "bg-emerald-600 text-white"
                          : "bg-gray-50 text-gray-700 hover:bg-gray-100 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-750"
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Right Cars Listings List */}
            <main className="w-full lg:w-3/4 flex flex-col gap-6">
              
              {/* Error Message */}
              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4 flex items-start gap-3">
                  <div className="text-red-600 dark:text-red-400 mt-0.5">⚠️</div>
                  <div>
                    <p className="text-red-800 dark:text-red-300 font-semibold text-sm">{error}</p>
                    <p className="text-red-700 dark:text-red-400 text-xs mt-1">Showing cached car data. Please ensure MongoDB is running or MongoDB Atlas is configured.</p>
                  </div>
                </div>
              )}
              
              {/* Sort Bar header */}
              <div className="bg-white dark:bg-zinc-900 rounded-2xl p-4 border border-gray-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-sm font-medium text-gray-500 dark:text-zinc-400">
                  Showing <span className="text-gray-900 dark:text-white font-bold">{filteredCars.length}</span> available vehicles
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 shrink-0 font-bold uppercase tracking-wider">Sort By:</span>
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="pl-3 pr-8 py-1.5 bg-gray-50 border border-gray-200 dark:bg-zinc-850 dark:border-zinc-800 text-xs rounded-xl focus:outline-none text-gray-700 dark:text-zinc-300 dark:scheme-dark font-semibold appearance-none cursor-pointer"
                    >
                      <option key="recommended" value="recommended" className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">Recommended</option>
                      <option key="price-low" value="price-low" className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">Price: Low to High</option>
                      <option key="price-high" value="price-high" className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">Price: High to Low</option>
                      <option key="rating" value="rating" className="bg-white text-gray-900 dark:bg-zinc-900 dark:text-white">Best Rated</option>
                    </select>
                    <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Grid of Listing Cards */}
              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => <CarSkeleton key={i} />)}
                </div>
              ) : filteredCars.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCars.map((car) => (
                    <CarCard key={car._id || car.id} car={car} onBook={(c) => setSelectedCar(c)} />
                  ))}
                </div>
              ) : (
                <div className="bg-white dark:bg-zinc-900 rounded-3xl p-12 text-center border border-gray-100 dark:border-zinc-800">
                  <div className="text-gray-400 dark:text-zinc-600 mb-4 text-5xl">🔍</div>
                  <h3 className="text-xl font-bold mb-1 text-gray-900 dark:text-white">No Vehicles Match Your Criteria</h3>
                  <p className="text-gray-500 dark:text-zinc-400 text-sm max-w-md mx-auto">
                    Try adjusting your filters, expanding your price range, or clearing your current selections.
                  </p>
                </div>
              )}
            </main>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full" id="features">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-emerald-600 dark:text-emerald-400 font-bold tracking-widest text-xs uppercase block mb-1">
            Why Rently.pk
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            We Redefined Car Rental Industry
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl shadow-xs">
            <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl flex items-center justify-center mx-auto mb-6 text-emerald-600">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Verified Vehicles & Hosts</h3>
            <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">
              Every car and host is checked thoroughly to guarantee high standards and safe journeys.
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl shadow-xs">
            <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl flex items-center justify-center mx-auto mb-6 text-emerald-600">
              <Star className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Top Customer Support</h3>
            <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">
              Our support representatives are always ready to assist you. 24 hours a day, 7 days a week.
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl shadow-xs">
            <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl flex items-center justify-center mx-auto mb-6 text-emerald-600">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Flexible Payment & Dates</h3>
            <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">
              Plans change, we get that. Enjoy no-stress rescheduling and easy cash-on-delivery payments.
            </p>
          </div>
        </div>
      </section>

      <Footer />

      {/* Booking Modal Render */}
      {selectedCar && (
        <BookingModal
          car={selectedCar}
          pickupLocation={pickupLocation}
          startDate={startDate}
          endDate={endDate}
          onClose={() => setSelectedCar(null)}
          onBookingSuccess={handleBookingSuccess}
        />
      )}
    </div>
  );
}
