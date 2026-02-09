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
          "w-full px-4 py-3 rounded-xl border-2 text-left transition-all",
          "flex items-center justify-between gap-2",
          "bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
          error
            ? "border-red-300 focus:ring-red-500"
            : isOpen
            ? "border-blue-500"
            : "border-slate-200 hover:border-slate-300",
          disabled && "opacity-50 cursor-not-allowed"
        )}
      >
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <MapPin className="h-4 w-4 text-slate-400 flex-shrink-0" />
          <span className={clsx("truncate", !displayValue && "text-slate-400")}>
            {displayValue || placeholder}
          </span>
        </div>
        <ChevronDown
          className={clsx(
            "h-4 w-4 text-slate-400 flex-shrink-0 transition-transform",
            isOpen && "transform rotate-180"
          )}
        />
      </button>

      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 w-full mt-2 bg-white border-2 border-slate-200 rounded-xl shadow-xl max-h-80 overflow-hidden"
          >
            {/* Search Input */}
            <div className="p-3 border-b border-slate-200 sticky top-0 bg-white">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search city or state..."
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  autoFocus
                />
              </div>
            </div>

            {/* City List */}
            <div className="overflow-y-auto max-h-64">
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
                          "w-full px-4 py-2 text-left hover:bg-slate-50 transition-colors",
                          isSelected && "bg-blue-50 text-blue-900"
                        )}
                      >
                        <div className="font-medium text-slate-900">{city.name}</div>
                        <div className="text-sm text-slate-500">{city.state}</div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="p-4 text-center text-slate-500">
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

