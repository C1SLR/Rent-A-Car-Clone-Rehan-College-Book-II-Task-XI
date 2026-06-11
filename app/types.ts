export interface Car {
  id: string;
  _id?: string;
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
  isFeatured?: boolean;
  isAvailable?: boolean;
}

export interface Booking {
  id: string;
  carId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  pickupLocation: string;
  dropoffLocation: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
  createdAt: string;
}

export const PAKISTANI_LOCATIONS = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Sialkot",
  "Gujranwala"
];

export const MOCK_CARS: Car[] = [
  {
    id: "1",
    name: "Honda Civic Oriel 1.5 VTEC",
    brand: "Honda",
    type: "Sedan",
    fuelType: "Petrol",
    transmission: "Automatic",
    seats: 5,
    luggage: 3,
    pricePerDay: 12000,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    reviewsCount: 42,
    features: ["Sunroof", "Cruise Control", "Apple CarPlay", "Reverse Camera", "Leather Seats"],
    isFeatured: true,
    isAvailable: true
  },
  {
    id: "2",
    name: "Toyota Corolla GLi 1.3",
    brand: "Toyota",
    type: "Sedan",
    fuelType: "Petrol",
    transmission: "Automatic",
    seats: 5,
    luggage: 2,
    pricePerDay: 7500,
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=600",
    rating: 4.7,
    reviewsCount: 56,
    features: ["Air Conditioner", "Power Windows", "Keyless Entry", "Bluetooth Connect"],
    isFeatured: true,
    isAvailable: true
  },
  {
    id: "3",
    name: "Toyota Fortuner Legender",
    brand: "Toyota",
    type: "SUV",
    fuelType: "Diesel",
    transmission: "Automatic",
    seats: 7,
    luggage: 5,
    pricePerDay: 28000,
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    reviewsCount: 18,
    features: ["4x4 Drive", "Leather Seats", "Dual AC", "Driving Modes", "Power Tailgate"],
    isFeatured: true,
    isAvailable: true
  },
  {
    id: "4",
    name: "Suzuki Swift GLX AW",
    brand: "Suzuki",
    type: "Hatchback",
    fuelType: "Petrol",
    transmission: "Automatic",
    seats: 5,
    luggage: 2,
    pricePerDay: 6000,
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600",
    rating: 4.5,
    reviewsCount: 23,
    features: ["Push Start", "LED Projector Headlamps", "Rear Parking Sensors", "Cruisetronic"],
    isFeatured: false,
    isAvailable: true
  },
  {
    id: "5",
    name: "KIA Sportage AWD",
    brand: "KIA",
    type: "SUV",
    fuelType: "Petrol",
    transmission: "Automatic",
    seats: 5,
    luggage: 4,
    pricePerDay: 16000,
    image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    reviewsCount: 31,
    features: ["Panoramic Sunroof", "AWD", "Wireless Charger", "Electronic Parking Brake"],
    isFeatured: true,
    isAvailable: true
  },
  {
    id: "6",
    name: "Hyundai Elantra GLS 2.0",
    brand: "Hyundai",
    type: "Sedan",
    fuelType: "Petrol",
    transmission: "Automatic",
    seats: 5,
    luggage: 3,
    pricePerDay: 10000,
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=600",
    rating: 4.6,
    reviewsCount: 15,
    features: ["Sunroof", "Wireless Charging", "Dual Zone AC", "10-Way Power Seat"],
    isFeatured: false,
    isAvailable: true
  },
  {
    id: "7",
    name: "Changan Alsvin Lumiere",
    brand: "Changan",
    type: "Sedan",
    fuelType: "Petrol",
    transmission: "Automatic",
    seats: 5,
    luggage: 2,
    pricePerDay: 5500,
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=600",
    rating: 4.4,
    reviewsCount: 29,
    features: ["Sunroof", "Cruise Control", "Eco Drive Mode", "TPMS"],
    isFeatured: false,
    isAvailable: true
  },
  {
    id: "8",
    name: "Audi A6 S-Line",
    brand: "Audi",
    type: "Luxury",
    fuelType: "Petrol",
    transmission: "Automatic",
    seats: 5,
    luggage: 4,
    pricePerDay: 45000,
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=600",
    rating: 5.0,
    reviewsCount: 8,
    features: ["Matrix LED", "Virtual Cockpit", "Bang & Olufsen Sound", "Air Suspension"],
    isFeatured: true,
    isAvailable: true
  }
];
