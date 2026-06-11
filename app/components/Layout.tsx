"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Car, Phone, Sun, Moon, LogOut, User as UserIcon } from "lucide-react";
import { useSession, signOut } from "next-auth/react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const { data: session, status } = useSession();

  useEffect(() => {
    // Check local storage or system preference on mount
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-xs dark:bg-zinc-950 dark:border-zinc-900">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex items-center justify-center w-10 h-10 text-white rounded-xl bg-emerald-600">
                <Car className="w-6 h-6" />
              </span>
              <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                Rently<span className="text-emerald-600">.pk</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link
              href="/"
              className="text-sm font-medium text-gray-700 transition hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-500"
            >
              Home
            </Link>
            <a
              href="#cars"
              className="text-sm font-medium text-gray-700 transition hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-500"
            >
              Our Fleet
            </a>
            <a
              href="#features"
              className="text-sm font-medium text-gray-700 transition hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-500"
            >
              Why Choose Us
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-gray-700 transition hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-500"
            >
              Contact
            </a>
            
            <span className="w-px h-6 bg-gray-200 dark:bg-zinc-800" />

            <a
              href="tel:+923001234567"
              className="flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
            >
              <Phone className="w-4 h-4" />
              <span>+92 300 1234567</span>
            </a>

            {status === "authenticated" && session?.user ? (
              <>
                <Link
                  href="/profile"
                  className="flex items-center gap-2 text-sm font-medium text-gray-700 transition hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-500"
                >
                  <UserIcon className="w-4 h-4" />
                  Profile
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white rounded-lg bg-emerald-600 hover:bg-emerald-700 transition"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-gray-700 transition hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-500"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-3 py-2 text-sm font-medium text-white rounded-lg bg-emerald-600 hover:bg-emerald-700 transition"
                >
                  Sign Up
                </Link>
              </>
            )}

            <button
              onClick={toggleTheme}
              className="p-2 ml-2 transition-colors rounded-lg bg-gray-50 dark:bg-zinc-900 text-gray-500 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile menu and theme toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 transition-colors rounded-lg bg-gray-50 dark:bg-zinc-900 text-gray-500 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 text-gray-400 rounded-md hover:text-gray-500 hover:bg-gray-100 dark:text-zinc-400 dark:hover:text-zinc-300 dark:hover:bg-zinc-900"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-100 dark:bg-zinc-950 dark:border-zinc-900">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-gray-700 rounded-md hover:bg-gray-50 hover:text-emerald-600 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-emerald-500"
            >
              Home
            </Link>
            <a
              href="#cars"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-gray-700 rounded-md hover:bg-gray-50 hover:text-emerald-600 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-emerald-500"
            >
              Our Fleet
            </a>
            <a
              href="#features"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-gray-700 rounded-md hover:bg-gray-50 hover:text-emerald-600 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-emerald-500"
            >
              Why Choose Us
            </a>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-gray-700 rounded-md hover:bg-gray-50 hover:text-emerald-600 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-emerald-500"
            >
              Contact
            </a>
            <div className="pt-4 pb-2 border-t border-gray-200 dark:border-zinc-800">
              <a
                href="tel:+923001234567"
                className="flex items-center gap-2 px-3 text-base font-semibold text-emerald-600"
              >
                <Phone className="w-5 h-5" />
                <span>+92 300 1234567</span>
              </a>
            </div>
            {status === "authenticated" && session?.user ? (
              <>
                <Link
                  href="/profile"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 text-base font-medium text-gray-700 rounded-md hover:bg-gray-50 hover:text-emerald-600 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-emerald-500"
                >
                  <UserIcon className="w-5 h-5 inline mr-2" />
                  Profile
                </Link>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    signOut({ callbackUrl: "/" });
                  }}
                  className="w-full text-left px-3 py-2 text-base font-medium text-white rounded-md bg-emerald-600 hover:bg-emerald-700"
                >
                  <LogOut className="w-5 h-5 inline mr-2" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 text-base font-medium text-gray-700 rounded-md hover:bg-gray-50 hover:text-emerald-600 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-emerald-500"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 text-base font-medium text-white rounded-md bg-emerald-600 hover:bg-emerald-700"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 dark:bg-zinc-950 border-t border-gray-800 dark:border-zinc-900" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-8 h-8 text-white rounded-lg bg-emerald-600">
                <Car className="w-5 h-5" />
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                Rently<span className="text-emerald-600">.pk</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Premium self-drive car rentals in Pakistan. Effortless bookings, well-maintained vehicles, and top-tier customer service.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Locations</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Lahore (Head Office)</li>
              <li>Karachi</li>
              <li>Islamabad & Rawalpindi</li>
              <li>Peshawar</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Popular Cars</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Honda Civic</li>
              <li>Toyota Corolla GLi</li>
              <li>Toyota Fortuner Legender</li>
              <li>Suzuki Swift</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Support & Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Email: info@rently.pk</li>
              <li>Phone: +92 300 1234567</li>
              <li>Address: DHA Phase 5, Lahore, Pakistan</li>
              <li>24/7 Roadside Assistance</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 dark:border-zinc-900 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} Rently.pk. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-gray-400">
            <a href="#" className="hover:text-emerald-500">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-500">Terms of Service</a>
            <a href="#" className="hover:text-emerald-500">FAQs</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
