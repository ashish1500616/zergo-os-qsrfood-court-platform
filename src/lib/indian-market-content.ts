/**
 * Indian Market Content Adaptations
 * Content, messaging, and user flows adapted for Indian QSR market
 */

export interface IndianMarketContent {
  hero: {
    title: string;
    subtitle: string;
    primaryCTA: string;
    secondaryCTA: string;
  };
  features: {
    title: string;
    items: Array<{
      title: string;
      description: string;
      icon: string;
    }>;
  };
  pricing: {
    title: string;
    subtitle: string;
    currency: string;
    billingNote: string;
  };
  testimonials: Array<{
    name: string;
    role: string;
    company: string;
    content: string;
    location: string;
  }>;
  trustIndicators: {
    security: string[];
    certifications: string[];
    support: string;
  };
  localizations: {
    paymentMethods: string[];
    supportHours: string;
    languages: string[];
  };
}

// Indian market specific content
export const INDIAN_MARKET_CONTENT: IndianMarketContent = {
  hero: {
    title: "🚀 India's Leading QSR & Food Court Operating System",
    subtitle: "Streamline operations, boost revenue, and delight customers across India's diverse food service landscape. Built for Indian businesses, by Indian experts.",
    primaryCTA: "Book Free Demo",
    secondaryCTA: "Talk to Indian Sales Team"
  },
  
  features: {
    title: "Built for Indian Food Service Industry",
    items: [
      {
        title: "Multi-Language Support",
        description: "Support for Hindi, English, and 10+ regional languages. Perfect for diverse Indian markets.",
        icon: "🌐"
      },
      {
        title: "GST Compliance",
        description: "Automated GST calculations, filing, and compliance reporting. Stay compliant with Indian tax regulations.",
        icon: "📊"
      },
      {
        title: "UPI & Digital Payments",
        description: "Integrated UPI, Paytm, PhonePe, and all major Indian payment gateways. Accept payments the Indian way.",
        icon: "💳"
      },
      {
        title: "Local Vendor Management",
        description: "Manage relationships with local suppliers, vendors, and delivery partners across Indian cities.",
        icon: "🤝"
      },
      {
        title: "Festival & Seasonal Planning",
        description: "Plan for Diwali, Holi, regional festivals, and monsoon seasons with specialized inventory management.",
        icon: "🎉"
      },
      {
        title: "Franchise Management",
        description: "Scale across Indian cities with comprehensive franchise management and local compliance tracking.",
        icon: "🏢"
      }
    ]
  },
  
  pricing: {
    title: "Transparent Pricing for Indian Businesses",
    subtitle: "No hidden costs. Pay in Indian Rupees. Cancel anytime.",
    currency: "INR",
    billingNote: "All prices in Indian Rupees (₹). GST applicable as per Indian tax laws."
  },
  
  testimonials: [
    {
      name: "Rajesh Kumar",
      role: "Founder & CEO",
      company: "Spice Junction Food Courts",
      content: "Zergo OS transformed our 15 food court locations across Delhi NCR. Revenue increased by 40% in just 6 months!",
      location: "New Delhi, India"
    },
    {
      name: "Priya Sharma",
      role: "Operations Head",
      company: "South Indian Express",
      content: "The GST compliance and multi-language support made expansion to Tier-2 cities seamless. Highly recommended!",
      location: "Bangalore, India"
    },
    {
      name: "Mohammed Ali",
      role: "Franchise Owner",
      company: "Biryani Palace Chain",
      content: "Managing 25 outlets became effortless. The UPI integration alone saved us thousands in transaction fees.",
      location: "Hyderabad, India"
    }
  ],
  
  trustIndicators: {
    security: [
      "RBI Approved Payment Gateway",
      "ISO 27001 Certified",
      "Data Localization Compliant",
      "GDPR & Indian Privacy Laws"
    ],
    certifications: [
      "Make in India Certified",
      "Startup India Recognized",
      "NASSCOM Member",
      "CII Food Processing Partner"
    ],
    support: "24/7 Support in Hindi & English"
  },
  
  localizations: {
    paymentMethods: [
      "UPI (PhonePe, Paytm, GPay)",
      "Net Banking (All Indian Banks)",
      "Credit/Debit Cards",
      "Digital Wallets",
      "Cash on Delivery"
    ],
    supportHours: "24/7 Support (IST Timezone)",
    languages: [
      "English", "Hindi", "Tamil", "Telugu", 
      "Bengali", "Marathi", "Gujarati", "Kannada",
      "Malayalam", "Punjabi", "Odia", "Assamese"
    ]
  }
};

// Regional content variations
export const REGIONAL_CONTENT = {
  north: {
    cuisine: ["North Indian", "Punjabi", "Rajasthani", "Street Food"],
    festivals: ["Diwali", "Holi", "Karva Chauth", "Dussehra"],
    languages: ["Hindi", "Punjabi", "Urdu"]
  },
  south: {
    cuisine: ["South Indian", "Tamil", "Telugu", "Kerala", "Karnataka"],
    festivals: ["Onam", "Pongal", "Ugadi", "Dussehra"],
    languages: ["Tamil", "Telugu", "Kannada", "Malayalam"]
  },
  west: {
    cuisine: ["Gujarati", "Maharashtrian", "Rajasthani", "Street Food"],
    festivals: ["Ganesh Chaturthi", "Navratri", "Gudi Padwa"],
    languages: ["Gujarati", "Marathi", "Hindi"]
  },
  east: {
    cuisine: ["Bengali", "Odia", "Assamese", "Street Food"],
    festivals: ["Durga Puja", "Kali Puja", "Poila Boishakh"],
    languages: ["Bengali", "Odia", "Assamese"]
  }
};

/**
 * Get content based on user's location/preference
 */
export function getLocalizedContent(region?: keyof typeof REGIONAL_CONTENT): IndianMarketContent {
  const baseContent = { ...INDIAN_MARKET_CONTENT };
  
  if (region && REGIONAL_CONTENT[region]) {
    const regionalData = REGIONAL_CONTENT[region];
    
    // Customize features based on region
    baseContent.features.items = baseContent.features.items.map(item => {
      if (item.title === "Multi-Language Support") {
        return {
          ...item,
          description: `Support for ${regionalData.languages.join(", ")} and more. Perfect for ${region}ern Indian markets.`
        };
      }
      return item;
    });
  }
  
  return baseContent;
}

/**
 * Get Indian market specific CTAs
 */
export function getIndianMarketCTAs() {
  return {
    primary: [
      "Book Free Demo",
      "Start Free Trial",
      "Get Started Today",
      "Schedule Demo Call"
    ],
    secondary: [
      "Talk to Indian Sales Team",
      "Call +91-XXXXXXXXX",
      "WhatsApp Us",
      "Download Brochure"
    ],
    urgency: [
      "Limited Time Offer",
      "Monsoon Special Pricing",
      "Festival Season Discount",
      "Early Bird Pricing"
    ]
  };
}

/**
 * Get trust building elements for Indian market
 */
export function getTrustElements() {
  return {
    badges: [
      {
        text: "Made in India",
        icon: "🇮🇳",
        description: "Proudly developed in India for Indian businesses"
      },
      {
        text: "GST Ready",
        icon: "📋",
        description: "Fully compliant with Indian GST regulations"
      },
      {
        text: "Local Support",
        icon: "🎧",
        description: "24/7 support in Hindi and English"
      },
      {
        text: "Secure Payments",
        icon: "🔒",
        description: "RBI approved payment processing"
      }
    ],
    testimonialCities: [
      "Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad",
      "Pune", "Kolkata", "Ahmedabad", "Jaipur", "Lucknow"
    ],
    clientLogos: [
      "Haldiram's", "Bikanervala", "Saravana Bhavan",
      "Cafe Coffee Day", "Domino's India", "Pizza Hut India"
    ]
  };
}

/**
 * Get Indian market specific pricing messages
 */
export function getPricingMessages() {
  return {
    value: [
      "Save ₹50,000+ annually on operations",
      "Increase revenue by 30-40%",
      "Reduce food wastage by 25%",
      "Cut staff costs by 20%"
    ],
    comparison: [
      "Cheaper than hiring 2 additional staff",
      "Cost of 1 day's revenue loss",
      "Less than your monthly electricity bill",
      "Price of 100 kg premium basmati rice"
    ],
    guarantees: [
      "30-day money back guarantee",
      "No setup fees for first 100 customers",
      "Free migration from existing systems",
      "Cancel anytime, no questions asked"
    ]
  };
}

/**
 * Get seasonal content for Indian market
 */
export function getSeasonalContent() {
  const now = new Date();
  const month = now.getMonth() + 1; // 1-12
  
  // Festival seasons and special offers
  const seasonalContent = {
    // Diwali season (Oct-Nov)
    diwali: {
      months: [10, 11],
      title: "Diwali Special Offer! 🪔",
      discount: "40% OFF",
      message: "Light up your business this Diwali season"
    },
    // New Year (Jan)
    newYear: {
      months: [1],
      title: "New Year, New Growth! 🎊",
      discount: "50% OFF",
      message: "Start the year with digital transformation"
    },
    // Summer season (Apr-Jun)
    summer: {
      months: [4, 5, 6],
      title: "Beat the Heat with Cool Savings! ☀️",
      discount: "30% OFF",
      message: "Keep your business cool and efficient"
    },
    // Monsoon season (Jul-Sep)
    monsoon: {
      months: [7, 8, 9],
      title: "Monsoon Madness Sale! 🌧️",
      discount: "35% OFF",
      message: "Weather-proof your food business"
    }
  };
  
  // Find current season
  for (const [season, data] of Object.entries(seasonalContent)) {
    if (data.months.includes(month)) {
      return data;
    }
  }
  
  // Default content
  return {
    title: "Special Launch Offer! 🚀",
    discount: "30% OFF",
    message: "Transform your food business today"
  };
}

/**
 * Hook for Indian market content
 */
export function useIndianMarketContent(region?: keyof typeof REGIONAL_CONTENT) {
  const content = getLocalizedContent(region);
  const ctas = getIndianMarketCTAs();
  const trustElements = getTrustElements();
  const pricingMessages = getPricingMessages();
  const seasonalContent = getSeasonalContent();
  
  return {
    content,
    ctas,
    trustElements,
    pricingMessages,
    seasonalContent,
    isIndianMarket: true
  };
}
