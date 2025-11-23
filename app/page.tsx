"use client";
import ThreeDGlobe from "@/src/components/threed-globe";
import { useCloudfareGeolocations } from "@/src/hooks/use-cloudfare-radar";

export default function Home() {
  const { data: geolocations } = useCloudfareGeolocations();
  console.log("🚀 ~ Home ~ geolocations:", geolocations);
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-white">
      {/* <ThreeDGlobe /> */}
      <ThreeDGlobe />
    </div>
  );
}
