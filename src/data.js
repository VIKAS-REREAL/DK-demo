/**
 * Products Data
 * Each entry is ONE card = ONE image variant
 * Products with multiple sizes/colours get one card each
 */

export const products = [
    // ─── Floor Cleaner ───────────────────────────────────────────────────────────
    {
        id: 1,
        name: "Black Phenyl",
        variant: "(Big)",
        brand: "DK",
        description: "Our Phenyl floor cleaner delivers powerful disinfection and a long-lasting fresh fragrance, making it perfect for homes, offices, hotels, and commercial spaces. Formulated with eco-friendly ingredients, it eliminates 99.9% of germs while leaving floors gleaming. Available in bulk wholesale quantities and affordable retail packs — Mahakali Eco Clean Solutions, Ahmedabad.",
        sizes: ["5L"],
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
        name: "Black Phenyl",
        variant: "(Small)",
        brand: "DK",
        description: "Our Phenyl floor cleaner delivers powerful disinfection and a long-lasting fresh fragrance, making it perfect for homes, offices, hotels, and commercial spaces. Formulated with eco-friendly ingredients, it eliminates 99.9% of germs while leaving floors gleaming. Available in bulk wholesale quantities and affordable retail packs — Mahakali Eco Clean Solutions, Ahmedabad.",
        sizes: ["1L"],
        image: "/products/floor-clener-small 1.png",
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
            "Compact size for easy storage",
            "Pleasant natural fragrance",
            "Great for household use",
            "Safe for daily use"
        ]
    },
    {
        id: 3,
        name: "White Phenyl",
        variant: "(Big)",
        badge: "Highly Ordered",
        brand: "DK",
        description: "White variant of our premium floor cleaner. Our Phenyl floor cleaner delivers powerful disinfection and a long-lasting fresh fragrance, making it perfect for homes, offices, hotels, and commercial spaces. Mahakali Eco Clean Solutions, Ahmedabad.",
        sizes: ["5L"],
        image: "/products/floor-clener-big-white 1.png",
        images: [
            "/products/floor-clener-big 1.png",
            "/products/floor-clener-small 1.png",
            "/products/floor-clener-big-white 1.png"
        ],
        category: "Cleaning",
        features: [
            "Floral-fresh fragrance variant",
            "Safe for marble, tile, and granite surfaces",
            "Removes tough stains and grime effectively",
            "Non-toxic and eco-friendly formula"
        ],
        pros: [
            "Long-lasting shine",
            "Fresh floral fragrance",
            "Dilutable for cost savings",
            "Safe for daily use"
        ]
    },

    // ─── Bleaching Liquid ─────────────────────────────────────────────────────────
    {
        id: 4,
        name: "Bleaching Liquid",
        variant: "(Big)",
        badge: "Most Purchased",
        brand: "DK",
        description: "High-strength sanitization formula for deep cleaning and stain removal in commercial environments.",
        sizes: ["5L"],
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
        id: 5,
        name: "Bleaching Liquid",
        variant: "(Small)",
        brand: "DK",
        description: "Same hospital-grade bleaching power in a compact size. Perfect for home and small business use.",
        sizes: ["1L"],
        image: "/products/bleach-small 1.png",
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
            "Compact for easy use",
            "Multi-surface compatibility",
            "Great for home use",
            "Quick action formula"
        ]
    },

    // ─── Detergent Liquid ─────────────────────────────────────────────────────────
    {
        id: 6,
        name: "Detergent Liquid",
        variant: "(Big)",
        badge: "Highly Ordered",
        brand: "DK",
        description: "Mahakali Detergent Liquid is a high-performance fabric cleaner that tackles the toughest stains while being gentle on your clothes. Our advanced formula works in both hard and soft water, delivering bright and fresh results every time. Order in bulk at the best wholesale price in Ahmedabad or buy retail for your home.",
        sizes: ["5L"],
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
        id: 7,
        name: "Detergent Liquid",
        variant: "(Small)",
        brand: "DK",
        description: "Mahakali Detergent Liquid is a high-performance fabric cleaner that tackles the toughest stains while being gentle on your clothes. Our advanced formula works in both hard and soft water, delivering bright and fresh results every time. Order in bulk at the best wholesale price in Ahmedabad or buy retail for your home.",
        sizes: ["1L"],
        image: "/products/all-in-one-liquid-detergent-small 1.png",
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
            "Easy to store and handle",
            "Removes oil and grease stains",
            "Fresh lasting fragrance",
            "Suitable for all fabric types"
        ]
    },

    // ─── Toilet Cleaner ───────────────────────────────────────────────────────────
    {
        id: 8,
        name: "Toilet Cleaner",
        variant: "(Big)",
        brand: "DK",
        description: "Mahakali Toilet Cleaner is a powerful deep-action disinfectant that removes tough stains, limescale, and bacteria, leaving your toilet fresh and hygienically clean. Safe to use and highly effective — a trusted choice for homes, hotels, and commercial establishments. Best wholesale price in Ahmedabad.",
        sizes: ["5L"],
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

    // ─── Handwash ─────────────────────────────────────────────────────────────────
    {
        id: 9,
        name: "Handwash",
        variant: "(Big)",
        brand: "DK",
        description: "Protect your family with Mahakali Handwash Liquid — a gentle yet effective antibacterial formula that thoroughly cleanses hands while keeping skin soft and moisturised. Available in bulk for hotels, restaurants, offices, and schools or in retail bottles for your home. Eco-friendly and affordable from Ahmedabad's leading cleaning products supplier.",
        sizes: ["5L"],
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

    // ─── Dishwash ─────────────────────────────────────────────────────────────────
    {
        id: 10,
        name: "Dishwash Liquid",
        variant: "Green (Lime)",
        brand: "DK",
        description: "Cut through grease and grime effortlessly with Mahakali Dishwash Liquid. Our concentrated eco-friendly formula leaves your utensils spotless and streak-free with minimal usage. Ideal for households, restaurants, and hotels. Available wholesale and retail from Ahmedabad's trusted cleaning product supplier.",
        sizes: ["5L"],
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
            "Lime-fresh scent",
            "Economical dilution ratio"
        ]
    },
    {
        id: 11,
        name: "Dishwash Liquid",
        variant: "Yellow (Lemon)",
        badge: "Most Purchased",
        brand: "DK",
        description: "Cut through grease and grime effortlessly with Mahakali Dishwash Liquid. Our concentrated eco-friendly formula leaves your utensils spotless and streak-free with minimal usage. Ideal for households, restaurants, and hotels. Available wholesale and retail from Ahmedabad's trusted cleaning product supplier.",
        sizes: ["5L"],
        image: "/products/dishwash-liquid-yellow 1.png",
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
    },
    {
        id: 12,
        name: "Dishwash Liquid",
        variant: "Yellow (Lemon)",
        brand: "DK",
        description: "Our signature lemon-fresh Dishwash Liquid in a convenient 1L household pack. Formulated for maximum grease-cutting power with minimal water consumption. Perfect for retail sale and medium-sized households looking for professional cleaning results.",
        sizes: ["1L"],
        image: "/products/dishwash-liquid-yellow-1000ml.png",
        images: ["/products/dishwash-liquid-yellow-1000ml.png"],
        category: "Kitchen",
        features: [
            "Concentrated 1000ml value pack",
            "Enhanced lemon zest fragrance",
            "Safe for delicate glassware",
            "Biodegradable active ingredients"
        ],
        pros: [
            "High lather efficiency",
            "Tough on oil, soft on skin",
            "Compact storage size",
            "Trusted DK brand quality"
        ]
    },
    {
        id: 13,
        name: "Toilet Cleaner",
        variant: "(Small)",
        badge: "New Arrival",
        brand: "DK",
        description: "Deep action disinfection in a focused 500ml pack. The DK Intensive Care Toilet Cleaner targets tough limescale and bacterial buildup in hard-to-reach areas. An essential for maintaining high hygiene standards in shared and private restrooms alike.",
        sizes: ["500ml"],
        image: "/products/toilet-clener-500ml.png",
        images: ["/products/toilet-clener-500ml.png"],
        category: "Sanitation",
        features: [
            "Advanced germ-kill technology",
            "Fast-acting limescale removal",
            "Specialized nozzle for rim-cleaning",
            "Stain-lifting active gel"
        ],
        pros: [
            "Maximum disinfection power",
            "Ergonomic easy-grip bottle",
            "Instant odor neutralization",
            "Value pack for retail display"
        ]
    }
];

/**
 * Company Contact Information
 */
export const contactInfo = {
    phone1: "7227888019",
    phone: "7227888019", // Default fallback
    email: "dkproducts19@gmail.com",
    address: "Shop No. A/16, Shayona Greens, Nr. Setu Vatika, Gota, Ahmedabad, Gujarat, 382481",
    callingTime: "10 am to 7 pm",
    shopTime: "10 am - 1 pm, 5 pm - 8 pm"
};
