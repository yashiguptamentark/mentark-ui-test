"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Search, Building2, Plus } from "lucide-react";
import {
  searchInstitutions,
  createManualInstitution,
  findInstitutionByName,
  type InstitutionData,
} from "@/lib/data/indian-institutions";
import clsx from "clsx";

interface SearchableInstitutionDropdownProps {
  value?: { name: string; city: string; state: string; type: InstitutionData["type"] };
  onChange: (institution: {
    name: string;
    city: string;
    state: string;
    type: InstitutionData["type"];
    source: "UGC" | "AICTE" | "Library" | "Manual";
    id?: string;
  }) => void;
  institutionType: InstitutionData["type"];
  city?: { name: string; state: string }; // Required for manual entries
  error?: string;
  placeholder?: string;
  disabled?: boolean;
}

export default function SearchableInstitutionDropdown({
  value,
  onChange,
  institutionType,
  city,
  error,
  placeholder,
  disabled = false,
}: SearchableInstitutionDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showManualEntry, setShowManualEntry] = useState(false);
  const [manualName, setManualName] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Filter institutions based on search query
  const filteredInstitutions = useMemo(() => {
    if (!searchQuery.trim()) {
      return [];
    }
    return searchInstitutions(searchQuery, institutionType);
  }, [searchQuery, institutionType]);

  // Check if current search matches any institution
  const hasExactMatch = useMemo(() => {
    if (!searchQuery.trim()) return false;
    return findInstitutionByName(searchQuery.trim(), institutionType) !== null;
  }, [searchQuery, institutionType]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery("");
        setShowManualEntry(false);
        setManualName("");
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen]);

  const handleSelect = (institution: InstitutionData) => {
    // If institution doesn't have city/state (from library), use the selected city
    const selectedCity = institution.city || city?.name || '';
    const selectedState = institution.state || city?.state || '';
    
    onChange({
      name: institution.name,
      city: selectedCity,
      state: selectedState,
      type: institution.type,
      source: institution.source,
      id: institution.id,
    });
    setIsOpen(false);
    setSearchQuery("");
    setShowManualEntry(false);
  };

  const handleManualEntry = () => {
    if (!city) {
      // City should be selected first
      return;
    }

    const manualInstitution = createManualInstitution(
      manualName.trim(),
      city.name,
      city.state,
      institutionType
    );

    onChange({
      name: manualInstitution.name,
      city: manualInstitution.city,
      state: manualInstitution.state,
      type: manualInstitution.type,
      source: manualInstitution.source,
    });

    setIsOpen(false);
    setSearchQuery("");
    setShowManualEntry(false);
    setManualName("");
  };

  const displayValue = value ? value.name : "";
  const defaultPlaceholder =
    placeholder || `Select ${institutionType === "College" ? "college" : institutionType === "School" ? "school" : "junior college"}`;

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
          <Building2 className="h-4 w-4 text-slate-400 flex-shrink-0" />
          <span className={clsx("truncate", !displayValue && "text-slate-400")}>
            {displayValue || defaultPlaceholder}
          </span>
        </div>
        <ChevronDown
          className={clsx(
            "h-4 w-4 text-slate-400 flex-shrink-0 transition-transform",
            isOpen && "transform rotate-180"
          )}
        />
      </button>

      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}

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
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowManualEntry(e.target.value.trim().length > 0 && !hasExactMatch);
                  }}
                  placeholder={`Search ${institutionType.toLowerCase()}...`}
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  autoFocus
                />
              </div>
            </div>

            {/* Institution List or Manual Entry */}
            <div className="overflow-y-auto max-h-64">
              {showManualEntry && city ? (
                <div className="p-4 space-y-3 border-b border-slate-200">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Plus className="h-4 w-4" />
                    <span>Institution not found. Add manually:</span>
                  </div>
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={manualName}
                      onChange={(e) => setManualName(e.target.value)}
                      placeholder="Enter institution name"
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={handleManualEntry}
                      disabled={!manualName.trim()}
                      className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Add "{manualName.trim() || "Institution"}"
                    </button>
                  </div>
                </div>
              ) : filteredInstitutions.length > 0 ? (
                <div className="py-2">
                  {filteredInstitutions.map((institution) => {
                    const isSelected = value?.name === institution.name;
                    return (
                      <button
                        key={`${institution.id || institution.name}-${institution.city || 'no-city'}`}
                        type="button"
                        onClick={() => handleSelect(institution)}
                        className={clsx(
                          "w-full px-4 py-2 text-left hover:bg-slate-50 transition-colors",
                          isSelected && "bg-blue-50 text-blue-900"
                        )}
                      >
                        <div className="font-medium text-slate-900">{institution.name}</div>
                        {institution.city && institution.state ? (
                          <div className="text-sm text-slate-500">
                            {institution.city}, {institution.state}
                          </div>
                        ) : city ? (
                          <div className="text-sm text-slate-500 italic">
                            {city.name}, {city.state} (from your city selection)
                          </div>
                        ) : (
                          <div className="text-sm text-slate-500 italic">
                            Select city first
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : searchQuery.trim() ? (
                <div className="p-4 text-center text-slate-500">
                  {city ? (
                    <div className="space-y-2">
                      <p>Institution not found in database.</p>
                      <button
                        type="button"
                        onClick={() => setShowManualEntry(true)}
                        className="text-blue-600 hover:text-blue-700 font-medium"
                      >
                        Add manually
                      </button>
                    </div>
                  ) : (
                    <p>Please select a city first</p>
                  )}
                </div>
              ) : (
                <div className="p-4 text-center text-slate-500">
                  Start typing to search {institutionType.toLowerCase()}s
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

