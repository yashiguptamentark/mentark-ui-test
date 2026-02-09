/**
 * Indian Cities Data Utilities
 * 
 * Uses country-state-city package for Indian cities.
 * Provides searchable city data with state information.
 */

import { City } from "country-state-city";

export interface CityData {
  name: string;
  state: string;
  stateCode: string;
  countryCode: string;
}

/**
 * Get all Indian cities with state information
 */
export function getIndianCities(): CityData[] {
  const cities = City.getCitiesOfCountry("IN") || [];
  
  return cities.map(city => ({
    name: city.name,
    state: city.stateCode ? getStateName(city.stateCode) : "Unknown",
    stateCode: city.stateCode || "",
    countryCode: city.countryCode || "IN",
  }));
}

/**
 * Get state name from state code
 */
function getStateName(stateCode: string): string {
  // Common Indian state codes mapping
  const stateMap: Record<string, string> = {
    "AN": "Andaman and Nicobar Islands",
    "AP": "Andhra Pradesh",
    "AR": "Arunachal Pradesh",
    "AS": "Assam",
    "BR": "Bihar",
    "CH": "Chandigarh",
    "CT": "Chhattisgarh",
    "DH": "Dadra and Nagar Haveli and Daman and Diu",
    "DL": "Delhi",
    "GA": "Goa",
    "GJ": "Gujarat",
    "HP": "Himachal Pradesh",
    "HR": "Haryana",
    "JH": "Jharkhand",
    "JK": "Jammu and Kashmir",
    "KA": "Karnataka",
    "KL": "Kerala",
    "LA": "Ladakh",
    "LD": "Lakshadweep",
    "MH": "Maharashtra",
    "ML": "Meghalaya",
    "MN": "Manipur",
    "MP": "Madhya Pradesh",
    "MZ": "Mizoram",
    "NL": "Nagaland",
    "OR": "Odisha",
    "PB": "Punjab",
    "PY": "Puducherry",
    "RJ": "Rajasthan",
    "SK": "Sikkim",
    "TG": "Telangana",
    "TN": "Tamil Nadu",
    "TR": "Tripura",
    "UP": "Uttar Pradesh",
    "UT": "Uttarakhand",
    "WB": "West Bengal",
  };
  
  return stateMap[stateCode] || stateCode;
}

/**
 * Search cities by name (case-insensitive)
 */
export function searchCities(query: string, cities?: CityData[]): CityData[] {
  const cityList = cities || getIndianCities();
  const lowerQuery = query.toLowerCase().trim();
  
  if (!lowerQuery) return cityList;
  
  return cityList.filter(city => 
    city.name.toLowerCase().includes(lowerQuery) ||
    city.state.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Get unique states from cities
 */
export function getStatesFromCities(cities?: CityData[]): string[] {
  const cityList = cities || getIndianCities();
  const states = new Set(cityList.map(c => c.state));
  return Array.from(states).sort();
}

