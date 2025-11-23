"use client";
import { useQuery } from "@tanstack/react-query";

export const useCloudfareGeolocations = () => {
  return useQuery({
    queryKey: ["cloudfare-geolocations"],
    queryFn: async () => {
      console.log("🔵 API call triggered at:", new Date().toISOString());
      const response = await fetch("/api/radar/locations");
      if (!response.ok) {
        throw new Error("Failed to fetch locations");
      }
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
};
