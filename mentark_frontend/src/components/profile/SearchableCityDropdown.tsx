"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Search, MapPin } from "lucide-react";
import { getIndianCities, searchCities, type CityData } from "@/lib/data/indian-cities";
import clsx from "clsx";

interface SearchableCityDropdownProps {
  value?: { name: string; state: string };
  onChange: (city: { name: string; state: string }) => void;
  error?: string;
  placeholder?: string;
  disabled?: boolean;
}

export default function SearchableCityDropdown({
  value,
  onChange,
  error,
  placeholder = "Select city",
  disabled = false,
}: SearchableCityDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [cities] = useState<CityData[]>(() => getIndianCities());
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Filter cities based on search query
  const filteredCities = useMemo(() => {
    if (!searchQuery.trim()) {
      return cities.slice(0, 100); // Show first 100 by default for performance
    }
    return searchCities(searchQuery, cities).slice(0, 100);
  }, [searchQuery, cities]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery("");
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen]);

  const handleSelect = (city: CityData) => {
    onChange({ name: city.name, state: city.state });
    setIsOpen(false);
    setSearchQuery("");
  };

  const displayValue = value ? `${value.name}, ${value.state}` : "";

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={clsx(
          "w-full px-4 py-3 rounded-xl border text-left transition-all",
          "flex items-center justify-between gap-2",
          "bg-gray-50/50 hover:bg-white focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900",
          error
            ? "border-red-300 focus:border-red-500"
            : isOpen
              ? "border-gray-900 bg-white ring-1 ring-gray-900"
              : "border-gray-200",
          disabled && "opacity-50 cursor-not-allowed"
        )}
      >
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <MapPin className="h-4 w-4 text-gray-400 flex-shrink-0" />
          <span className={clsx("truncate", !displayValue && "text-gray-400")}>
            {displayValue || placeholder}
          </span>
        </div>
        <ChevronDown
          className={clsx(
            "h-4 w-4 text-gray-400 flex-shrink-0 transition-transform",
            isOpen && "transform rotate-180"
          )}
        />
      </button>

      {error && (
        <p className="mt-1.5 text-sm text-red-500">{error}</p>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-xl max-h-80 overflow-hidden"
          >
            {/* Search Input */}
            <div className="p-3 border-b border-gray-100 sticky top-0 bg-white">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search city or state..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900 text-sm"
                  autoFocus
                />
              </div>
            </div>

            {/* City List */}
            <div className="overflow-y-auto max-h-64 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-300">
              {filteredCities.length > 0 ? (
                <div className="py-2">
                  {filteredCities.map((city) => {
                    const isSelected = value?.name === city.name && value?.state === city.state;
                    return (
                      <button
                        key={`${city.name}-${city.state}`}
                        type="button"
                        onClick={() => handleSelect(city)}
                        className={clsx(
                          "w-full px-4 py-2.5 text-left transition-colors flex flex-col",
                          isSelected
                            ? "bg-gray-900 text-white"
                            : "hover:bg-gray-50 text-gray-900"
                        )}
                      >
                        <span className={clsx("font-medium", isSelected ? "text-white" : "text-gray-900")}>
                          {city.name}
                        </span>
                        <span className={clsx("text-xs", isSelected ? "text-gray-300" : "text-gray-500")}>
                          {city.state}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="p-4 text-center text-gray-500 text-sm">
                  No cities found
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
