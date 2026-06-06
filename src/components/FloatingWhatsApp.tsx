"use client";

import { MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleWhatsAppClick = () => {
    const url = getWhatsAppUrl(
      "Hi! I'm interested in learning more about Zergo OS for my restaurant."
    );
    if (url === "#") return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!siteConfig.whatsappNumber) return null;

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      {/* Tooltip */}
      <div
        className={`absolute bottom-full right-0 mb-4 transition-all duration-300 ${
          showTooltip
            ? "opacity-100 translate-y-0 visible"
            : "opacity-0 translate-y-2 invisible"
        }`}
      >
        <div className="bg-white px-4 py-3 rounded-lg shadow-lg border border-gray-200 whitespace-nowrap text-sm font-medium text-gray-700 relative">
          Chat with Us on WhatsApp
          <div className="absolute top-full right-6 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-white"></div>
          <div className="absolute top-full right-6 mt-[1px] w-0 h-0 border-l-[5px] border-r-[5px] border-t-[5px] border-l-transparent border-r-transparent border-t-gray-200"></div>
        </div>
      </div>

      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="group relative w-14 h-14 md:w-16 md:h-16 bg-[#25D366] hover:bg-[#20b85a] rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 animate-pulse hover:animate-none"
        aria-label="Chat with us on WhatsApp"
      >
        {/* Pulse ring animation */}
        <div className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping group-hover:animate-none"></div>
        
        {/* Icon */}
        <div className="relative flex items-center justify-center w-full h-full">
          <MessageCircle className="w-6 h-6 md:w-8 md:h-8 text-white transition-transform duration-200 group-hover:scale-110" />
        </div>

        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </button>

      {/* Mobile-specific smaller size adjustments */}
      <style jsx>{`
        @media (max-width: 640px) {
          .animate-pulse {
            animation-duration: 2.5s;
          }
        }
      `}</style>
    </div>
  );
}