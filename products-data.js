const PRODUCTS = {
  shoe1: {
    name: "GEL KAYANO 14",
    category: "Men's Running Shoes",
    price: 9990,
    desc: "The GEL-KAYANO™ 14 offers premium stability and cushioning, inspired by retro running heritage.",
    images: ["images/shoe1.webp", "images/gel-14.webp", "images/gel-15.webp"],
    details: "Equipped with TRUSSTIC™ support and GEL™ pods for shock absorption across long distances.",
    shipping: "Free delivery for all orders over ₱10,000. Returns within 30 days of purchase.",
    stock: {
      "US 7": 5,
      "US 7.5": 10,
      "US 8": 2,    // Low stock
      "US 8.5": 0,   // Out of stock
      "US 9": 8
    }
  },
  shoe2: {
    name: "GLACIER GEL-NYC",
    category: "Unisex Running Shoes",
    price: 7990,
    desc: "The GLACIER GEL-NYC combines performance tech with a city-ready design for comfort and style.",
    images: ["images/shoe2.webp", "images/shoe1.webp", "images/shoe5.webp"],
    details: "Features a layered midsole with GEL™ and foam blend for adaptive comfort on city terrain.",
    shipping: "Ships free nationwide. Returns accepted within 30 days in original packaging.",
    stock: {
      "US 7": 0,
      "US 7.5": 10,
      "US 8": 10,
      "US 8.5": 0,
      "US 9": 10
    }
  },
  shoe3: {
    name: "GEL-CUMULUS",
    category: "Women's Running Shoes",
    price: 4990,
    desc: "A lightweight women's runner built for breathability and soft landings with GEL™ cushioning.",
    images: ["images/shoe3.webp", "images/shoe 7.webp", "images/shoe8.webp"],
    details: "Built with a gender-specific last and lightweight mesh for enhanced airflow and fit.",
    shipping: "Free delivery available. Exchanges allowed within 30 days of receipt.",
    stock: {
      "US 7": 10,
      "US 7.5": 0,
      "US 8": 0,
      "US 8.5": 10,
      "US 9": 10
    }
  },
  shoe7: {
    name: "JOLT 5 EXTRA WIDE",
    category: "Men's Running Shoes",
    price: 3990,
    desc: "A reliable daily trainer with an extra-wide fit for enhanced comfort and room.",
    images: ["images/shoe 7.webp", "images/shoe9.jpg", "images/shoe10.webp"],
    details: "Wider forefoot design with GEL™ heel cushioning and a breathable upper for daily runs.",
    shipping: "Free delivery for all orders over ₱10,000. Returns within 30 days of purchase.",
    stock: {
      "US 7": 1,    // Low stock
      "US 7.5": 0,   // Out of stock
      "US 8": 3,
      "US 8.5": 2,
      "US 9": 0
    }
  },
  shoe5: {
    name: "GEL-PULSE 16",
    category: "Women's Running Shoes",
    price: 7590,
    desc: "Experience a smooth and supportive ride for everyday training and weekend jogs.",
    images: ["images/shoe5.webp", "images/shoe11.webp", "images/shoe12.jpg"],
    details: "AMPLIFOAM™ midsole and GUIDANCE LINE™ tech promote natural stride and shock dispersion.",
    shipping: "Ships free nationwide. Returns accepted within 30 days in original packaging.",
    stock: {
      "US 7": 10,
      "US 7.5": 0,
      "US 8": 0,
      "US 8.5": 10,
      "US 9": 0
    }
  },
  shoe8: {
    name: "NOVABLAST LITE",
    category: "Men's Running Shoes",
    price: 5990,
    desc:  "High-energy return with a featherlight feel for tempo runs and daily training.",
    images: ["images/shoe8.webp", "images/shoe13.webp", "images/shoe14.webp"],
    details: "FF BLAST™ foam and trampoline-inspired outsole deliver bounce and propulsion.",
    shipping: "Free delivery available. Exchanges allowed within 30 days of receipt.",
    stock: {
      "US 7": 0,
      "US 7.5": 0,
      "US 8": 10,
      "US 8.5": 10,
      "US 9": 10
    }
  },
  shoe9: {
    name: "GEL-NIMBUS 27",
    category: "Women's Running Shoes",
    price: 8990,
    desc: "Premium cushioning for long-distance comfort and smooth, cloud-like transitions.",
    images: ["images/shoe9.jpg", "images/shoe15.webp", "images/shoe16.webp"],
    details: "PureGEL™ technology and 3D SPACE CONSTRUCTION™ adapt to stride and reduce impact.",
    shipping: "Free delivery for all orders over ₱10,000. Returns within 30 days of purchase.",
    stock: {
      "US 7": 0,
      "US 7.5": 10,
      "US 8": 10,
      "US 8.5": 0,
      "US 9": 10
    }
  },
  shoe10: {
    name: "GEL-KAYANO 12.1",
    category: "Women's Running Shoes",
    price: 8990,
    desc: "A modern interpretation of a classic stability runner, blending style and support.",
    images: ["images/shoe10.webp", "images/shoe17.jpg", "images/shoe18.jpg"],
    details: "Dynamic DuoMax™ support system and engineered mesh upper for secure lockdown.",
    shipping: "Ships free nationwide. Returns accepted within 30 days in original packaging.",
    stock: {
      "US 7": 10,
      "US 7.5": 0,
      "US 8": 10,
      "US 8.5": 0,
      "US 9": 0
    }
  },
  shoe11: {
    name: "FUJISPEED 3",
    category: "Men's Running Shoes",
    price: 4390,
    desc: "A trail-ready speed shoe built for grip and agility on uneven, technical terrain.",
    images: ["images/shoe11.webp", "images/shoe19.webp", "images/shoe20.webp"],
    details: "Carbon plate propulsion and ASICSGRIP™ outsole ensure traction and forward drive.",
    shipping: "Free delivery available. Exchanges allowed within 30 days of receipt.",
    stock: {
      "US 7": 10,
      "US 7.5": 0,
      "US 8": 10,
      "US 8.5": 10,
      "US 9": 0
    }
  },
  shoe12: {
    name: "JOG 100S",
    category: "Unisex Running Shoes",
    price: 3790,
    desc: "A reliable everyday jogger with breathable comfort and soft landings for casual runs.",
    images: ["images/shoe12.jpg", "images/shoe21.webp", "images/shoe22.webp"],
    details: "EVA cushioning and a padded ankle collar provide comfort for casual runs and walks.",
    shipping: "Free delivery for all orders over ₱10,000. Returns within 30 days of purchase.",
    stock: {
      "US 7": 0,
      "US 7.5": 0,
      "US 8": 10,
      "US 8.5": 10,
      "US 9": 0
    }
  },
  shoe13: {
    name: "SUPERBLAST 2",
    category: "Men's Running Shoes",
    price: 11990,
    desc: "Maximum cushioning for your longest runs, providing a bouncy and protective ride.",
    images: ["images/shoe13.webp", "images/shoe1.webp", "images/shoe14.webp"],
    details: "Combines FF BLAST™ TURBO and FF BLAST™ ECO foam for a highly responsive, stacked midsole.",
    shipping: "Ships free nationwide. Returns accepted within 30 days in original packaging.",
    stock: {
      "US 7": 0,
      "US 7.5": 10,
      "US 8": 10,
      "US 8.5": 10,
      "US 9": 10
    }
  },
  shoe14: {
    name: "MAGIC SPEED 4",
    category: "Women's Running Shoes",
    price: 10790,
    desc: "A carbon-plated racing shoe designed to help you hit new personal bests.",
    images: ["images/shoe14.webp", "images/shoe15.webp", "images/shoe2.webp"],
    details: "Features a full-length carbon plate and FF BLAST™ PLUS foam for propulsive speed.",
    shipping: "Free delivery available. Exchanges allowed within 30 days of receipt.",
    stock: {
      "US 7": 10,
      "US 7.5": 10,
      "US 8": 10,
      "US 8.5": 10,
      "US 9": 0
    }
  },
  shoe15: {
    name: "NOOSA TRI 16",
    category: "Women's Running Shoes",
    price: 9090,
    desc: "Built for triathlons, this shoe offers quick transitions and an energy-saving ride.",
    images: ["images/shoe15.webp", "images/shoe16.webp", "images/shoe3.webp"],
    details: "GUIDESOLE™ technology helps reduce ankle flexion, while toggle laces allow for easy on/off.",
    shipping: "Free delivery for all orders over ₱10,000. Returns within 30 days of purchase.",
    stock: {
      "US 7": 0,
      "US 7.5": 0,
      "US 8": 10,
      "US 8.5": 0,
      "US 9": 10
    }
  },
  shoe16: {
    name: "GT-2000 14",
    category: "Men's Running Shoes",
    price: 9490,
    desc: "The quintessential stability shoe, providing reliable support for overpronators.",
    images: ["images/shoe16.webp", "images/shoe17.jpg", "images/shoe 7.webp"],
    details: "3D GUIDANCE SYSTEM™ offers adaptive stability, paired with PureGEL™ for soft landings.",
    shipping: "Ships free nationwide. Returns accepted within 30 days in original packaging.",
    stock: {
      "US 7": 10,
      "US 7.5": 0,
      "US 8": 0,
      "US 8.5": 0,
      "US 9": 10
    }
  },
  shoe17: {
    name: "GEL-NIMBUS 27",
    category: "Women's Running Shoes",
    price: 10990,
    desc: "The latest in the GEL-NIMBUS line, offering the most comfortable, cushioned ride yet.",
    images: ["images/shoe17.jpg", "images/shoe18.jpg", "images/shoe5.webp"],
    details: "Features new HYBRID GEL™ technology for superior shock absorption and a plush feel.",
    shipping: "Free delivery available. Exchanges allowed within 30 days of receipt.",
    stock: {
      "US 7": 0,
      "US 7.5": 0,
      "US 8": 10,
      "US 8.5": 10,
      "US 9": 10
    }
  },
  shoe18: {
    name: "SUPERBLAST 2 PARIS",
    category: "Men's Running Shoes",
    price: 13890,
    desc: "A special edition of the max-cushioned trainer, celebrating the spirit of Paris.",
    images: ["images/shoe18.jpg", "images/shoe19.webp", "images/shoe8.webp"],
    details: "Limited edition colorway with the same high-stack FF BLAST™ TURBO foam.",
    shipping: "Free delivery for all orders over ₱10,000. Returns within 30 days of purchase.",
    stock: {
      "US 7": 10,
      "US 7.5": 0,
      "US 8": 0,
      "US 8.5": 10,
      "US 9": 10
    }
  },
  shoe19: {
    name: "NETBURNER BALLISTIC4",
    category: "Men's Running Shoes",
    price: 12990,
    desc: "A court shoe designed for volleyball, offering responsive cushioning and stability.",
    images: ["images/shoe19.webp", "images/shoe20.webp", "images/shoe9.jpg"],
    details: "FLYTEFOAM™ Propel technology gives you maximum bounce for jumps and quick movements.",
    shipping: "Ships free nationwide. Returns accepted within 30 days in original packaging.",
    stock: {
      "US 7": 10,
      "US 7.5": 0,
      "US 8": 10,
      "US 8.5": 10,
      "US 9": 10
    }
  },
  shoe20: {
    name: "SKY ELITE FF 3",
    category: "Women's Running Shoes",
    price: 10990,
    desc: "An indoor court shoe built for powerful jumps and stable landings, ideal for attackers.",
    images: ["images/shoe20.webp", "images/shoe21.webp", "images/shoe10.webp"],
    details: "TWISTRUSS™ system improves stability during pivots and cuts on the court.",
    shipping: "Free delivery available. Exchanges allowed within 30 days of receipt.",
    stock: {
      "US 7": 10,
      "US 7.5": 0,
      "US 8": 10,
      "US 8.5": 0,
      "US 9": 10
    }
  },
  shoe21: {
    name: "GEL-ROCKET 12",
    category: "Men's Running Shoes",
    price: 7990,
    desc: "A versatile and popular indoor court shoe offering great value, comfort, and grip.",
    images: ["images/shoe21.webp", "images/shoe22.webp", "images/shoe11.webp"],
    details: "Forefoot GEL™ cushioning and a TRUSSTIC™ midfoot system provide all-around support.",
    shipping: "Free delivery for all orders over ₱10,000. Returns within 30 days of purchase.",
    stock: {
      "US 7": 0,
      "US 7.5": 10,
      "US 8": 10,
      "US 8.5": 0,
      "US 9": 10
    }
  },
  shoe22: {
    name: "POWERBREAK FF",
    category: "Women's Running Shoes",
    price: 12390,
    desc: "A dynamic indoor shoe designed for handball and other court sports requiring power.",
    images: ["images/shoe22.webp", "images/shoe1.webp", "images/shoe12.jpg"],
    details: "FLYTEFOAM™ cushioning provides lightweight yet powerful impact absorption.",
    shipping: "Ships free nationwide. Returns accepted within 30 days in original packaging.",
    stock: {
      "US 7": 10,
      "US 7.5": 0,
      "US 8": 0,
      "US 8.5": 0,
      "US 9": 10
    }
  }
};

window.PRODUCTS = PRODUCTS;