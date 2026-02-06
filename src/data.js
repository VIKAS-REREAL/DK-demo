/**
 * Products Data
 * Contains all DK product information for the catalog
 * Each product has multiple images for different sizes
 */

export const products = [
    {
        id: 1,
        name: "Floor Cleaner",
        brand: "DK",
        description: "Powerful pine-infused formula for sparkling clean marble and tile surfaces. Perfect for commercial and household use.",
        sizes: ["1L", "5L"],
        image: "/products/floor-clener-big 1.png",
        images: [
            "/products/floor-clener-big 1.png",
            "/products/floor-clener-small 1.png",
            "/products/floor-clener-big-white 1.png"
        ],
        category: "Cleaning",
        features: [
            "Pine-fresh fragrance that lasts for hours",
            "Safe for marble, tile, and granite surfaces",
            "Removes tough stains and grime effectively",
            "Non-toxic and eco-friendly formula"
        ],
        pros: [
            "Long-lasting shine",
            "Pleasant natural fragrance",
            "Dilutable for cost savings",
            "Safe for daily use"
        ]
    },
    {
        id: 2,
        name: "Bleaching Liquid",
        brand: "DK",
        description: "High-strength sanitization formula for deep cleaning and stain removal in commercial environments.",
        sizes: ["1L", "5L"],
        image: "/products/Bleach 1.png",
        images: [
            "/products/Bleach 1.png",
            "/products/bleach-small 1.png"
        ],
        category: "Cleaning",
        features: [
            "99.9% germ elimination guarantee",
            "Powerful stain removal action",
            "Whitens and brightens fabrics",
            "Industrial-grade concentration"
        ],
        pros: [
            "Hospital-grade disinfection",
            "Multi-surface compatibility",
            "Economical bulk packaging",
            "Quick action formula"
        ]
    },
    {
        id: 3,
        name: "Detergent Liquid",
        brand: "DK",
        description: "Advanced fabric care for commercial laundries. Keeps colors bright and removes tough stains.",
        sizes: ["1L", "5L"],
        image: "/products/all-in-one-liquid-detergent-big 1.png",
        images: [
            "/products/all-in-one-liquid-detergent-big 1.png",
            "/products/all-in-one-liquid-detergent-small 1.png"
        ],
        category: "Laundry",
        features: [
            "Color-safe brightening technology",
            "Works in cold and hot water",
            "Low-foam formula for machines",
            "Fabric softening agents included"
        ],
        pros: [
            "Preserves fabric quality",
            "Removes oil and grease stains",
            "Fresh lasting fragrance",
            "Suitable for all fabric types"
        ]
    },
    {
        id: 4,
        name: "Toilet Cleaner",
        brand: "DK",
        description: "Thick gel formula with 99.9% germ elimination. Long-lasting freshness for commercial washrooms.",
        sizes: ["1L", "5L"],
        image: "/products/toilet-clener-big 1.png",
        images: [
            "/products/toilet-clener-big 1.png"
        ],
        category: "Sanitation",
        features: [
            "Thick gel clings to bowl surface",
            "Removes limescale and rust stains",
            "Under-rim nozzle for full coverage",
            "Long-lasting fresh scent"
        ],
        pros: [
            "Professional-grade cleaning",
            "Prevents bacterial buildup",
            "Easy squeeze bottle design",
            "Safe for septic systems"
        ]
    },
    {
        id: 5,
        name: "Handwash",
        brand: "DK",
        description: "Gentle yet effective formula designed for high-frequency use in commercial washrooms.",
        sizes: ["1L", "5L"],
        image: "/products/handwash-liquid-big 1.png",
        images: [
            "/products/handwash-liquid-big 1.png"
        ],
        category: "Personal Care",
        features: [
            "Moisturizing formula prevents dryness",
            "Antibacterial protection",
            "pH-balanced for sensitive skin",
            "Rich lathering action"
        ],
        pros: [
            "Gentle on hands with frequent use",
            "Pleasant herbal fragrance",
            "Dispenser-compatible packaging",
            "Cost-effective for high traffic areas"
        ]
    },
    {
        id: 6,
        name: "Dishwash",
        brand: "DK",
        description: "Powerful grease-cutting formula. Ideal for bulk restaurant and commercial kitchen usage.",
        sizes: ["1L", "5L"],
        image: "/products/dishwash-liquid-green 1.png",
        images: [
            "/products/dishwash-liquid-green 1.png",
            "/products/dishwash-liquid-yellow 1.png"
        ],
        category: "Kitchen",
        features: [
            "Triple grease-cutting action",
            "Gentle on hands and utensils",
            "Leaves no residue or spots",
            "Concentrated formula - use less"
        ],
        pros: [
            "Cuts through baked-on grease",
            "Safe for all dishware",
            "Lemon-fresh scent",
            "Economical dilution ratio"
        ]
    }
];

/**
 * Company Contact Information
 */
export const contactInfo = {
    phone: "+91 98765 43210",
    email: "wholesale@mahakali.eco",
    address: "GIDC Industrial Area, Gujarat, India",
    businessHours: "Mon-Sat, 9am - 7pm"
};
