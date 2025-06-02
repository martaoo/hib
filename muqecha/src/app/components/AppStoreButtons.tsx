"use client";

// import { Apple } from "lucide-react";
import { cn } from "@/lib/utils";
import { SiGoogleplay } from "react-icons/si"; // <-- new real Google Play icon
import { FaApple } from "react-icons/fa"; // <-- optional: better Apple logo
import React from "react";

interface AppStoreButtonsProps {
  className?: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
}

export default function AppStoreButtons({
  className,
  playStoreUrl = "https://play.google.com/store/apps/details?id=com.MuqechaStudios.Lomi",
  appStoreUrl = "https://apps.apple.com/",
}: AppStoreButtonsProps) {
  return (
    <div className={cn("flex flex-col sm:flex-row gap-8", className)}>
      {/* Google Play Store Button */}
      <a
        href={playStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-14 items-center rounded-lg border border-gray-300 bg-white px-4 py-2 transition-all duration-300 
                   hover:scale-110 hover:bg-gray-50 hover:shadow-md 
                   focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2
                   active:scale-95"
      >
        <div className="mr-3 flex h-8 w-8 items-center justify-center transition-transform duration-300 group-hover:scale-110">
          <SiGoogleplay className="h-7 w-7 text-black" />
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-gray-600 transition-colors group-hover:text-gray-800">
            GET IT ON
          </span>
          <span className="text-base font-medium text-black">Google Play</span>
        </div>
      </a>

      {/* Apple App Store Button */}
      <a
        href={appStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-14 items-center rounded-lg bg-white px-4 py-2 transition-all duration-300 
                   hover:scale-110 hover:shadow-md hover:shadow-gray-400/20
                   focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2
                   active:scale-95"
      >
        <div className="mr-3 flex h-8 w-8 items-center justify-center transition-transform duration-300 group-hover:scale-110">
          <FaApple className="h-7 w-7 text-black" />
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-black transition-colors group-hover:text-black">
            Download on the
          </span>
          <span className="text-base font-medium text-black">App Store</span>
        </div>
      </a>
    </div>
  );
}
