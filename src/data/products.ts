export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  image: string;
  badge?: string;
}

export const categories = [
  "All",
  "Lighting",
  "Fans",
  "Switches & Sockets",
  "Wiring & Cables",
  "Circuit Breakers",
  "Solar",
  "Tools",
];

export const products: Product[] = [
  {
    id: "led-panel-18w",
    name: "LED Panel Light 18W",
    category: "Lighting",
    price: 850,
    originalPrice: 1100,
    description:
      "Ultra-slim LED panel light with high luminous efficiency. Perfect for offices, homes, and commercial spaces. Energy-saving design with 50,000 hours lifespan.",
    features: [
      "18W power consumption",
      "1600 lumens brightness",
      "Cool white 6500K",
      "50,000 hours lifespan",
      "Easy ceiling mount installation",
    ],
    image: "https://placehold.co/600x600/1a1a2e/e0e0e0?text=LED+Panel+18W",
    badge: "Best Seller",
  },
  {
    id: "ceiling-fan-56",
    name: 'Royal Ceiling Fan 56"',
    category: "Fans",
    price: 4500,
    originalPrice: 5200,
    description:
      'Premium 56-inch ceiling fan with powerful copper motor. Elegant design with 3 speed settings and energy-efficient operation.',
    features: [
      "56 inch sweep",
      "100% copper motor",
      "3 speed settings",
      "1200 RPM",
      "Energy efficient",
    ],
    image: "https://placehold.co/600x600/1a1a2e/e0e0e0?text=Ceiling+Fan+56",
    badge: "Popular",
  },
  {
    id: "modular-switch-6m",
    name: "Modular Switch Board 6M",
    category: "Switches & Sockets",
    price: 320,
    description:
      "6 module modular switch board with elegant white finish. Fire retardant material with easy snap-fit installation.",
    features: [
      "6 module capacity",
      "Fire retardant ABS",
      "ISI certified",
      "Easy snap-fit",
      "White glossy finish",
    ],
    image: "https://placehold.co/600x600/1a1a2e/e0e0e0?text=Switch+Board+6M",
  },
  {
    id: "copper-wire-1mm",
    name: "Copper Wire 1.0mm (90m)",
    category: "Wiring & Cables",
    price: 1650,
    originalPrice: 1900,
    description:
      "High-quality 1.0mm single core copper wire. 90 meters roll with PVC insulation. Suitable for domestic wiring applications.",
    features: [
      "1.0mm single core",
      "90 meters roll",
      "99.97% pure copper",
      "PVC insulated",
      "ISI certified",
    ],
    image: "https://placehold.co/600x600/1a1a2e/e0e0e0?text=Copper+Wire+1mm",
  },
  {
    id: "mcb-32a",
    name: "MCB 32A Single Pole",
    category: "Circuit Breakers",
    price: 280,
    description:
      "32 Amp miniature circuit breaker for overload and short circuit protection. DIN rail mounting with trip indicator.",
    features: [
      "32A rated current",
      "Single pole",
      "10kA breaking capacity",
      "DIN rail mount",
      "Trip indicator window",
    ],
    image: "https://placehold.co/600x600/1a1a2e/e0e0e0?text=MCB+32A",
  },
  {
    id: "solar-panel-540w",
    name: "Solar Panel 540W Mono",
    category: "Solar",
    price: 28500,
    originalPrice: 32000,
    description:
      "High-efficiency 540W monocrystalline solar panel. Ideal for residential and commercial solar installations with 25-year performance warranty.",
    features: [
      "540W output",
      "Monocrystalline cells",
      "21.3% efficiency",
      "25-year warranty",
      "Anti-reflective glass",
    ],
    image: "https://placehold.co/600x600/1a1a2e/e0e0e0?text=Solar+Panel+540W",
    badge: "Hot Deal",
  },
  {
    id: "led-bulb-12w",
    name: "LED Bulb 12W (Pack of 4)",
    category: "Lighting",
    price: 480,
    originalPrice: 640,
    description:
      "Energy-saving 12W LED bulb pack. Bright white light equivalent to 100W incandescent. Long 25,000 hours lifespan.",
    features: [
      "12W (100W equivalent)",
      "Pack of 4 bulbs",
      "B22 base",
      "Cool daylight",
      "25,000 hours life",
    ],
    image: "https://placehold.co/600x600/1a1a2e/e0e0e0?text=LED+Bulb+12W",
  },
  {
    id: "exhaust-fan-8",
    name: 'Exhaust Fan 8"',
    category: "Fans",
    price: 1200,
    description:
      '8-inch exhaust fan for kitchen and bathroom ventilation. Low noise operation with powerful airflow.',
    features: [
      "8 inch blade",
      "2000 RPM",
      "Low noise < 40dB",
      "Wall mount",
      "Auto shutters",
    ],
    image: "https://placehold.co/600x600/1a1a2e/e0e0e0?text=Exhaust+Fan+8in",
  },
  {
    id: "multimeter-digital",
    name: "Digital Multimeter DT-830D",
    category: "Tools",
    price: 550,
    description:
      "Professional digital multimeter for measuring voltage, current, and resistance. Essential tool for every electrician.",
    features: [
      "AC/DC voltage",
      "AC/DC current",
      "Resistance measurement",
      "Diode test",
      "LCD display",
    ],
    image: "https://placehold.co/600x600/1a1a2e/e0e0e0?text=Multimeter",
  },
  {
    id: "inverter-1kva",
    name: "Solar Inverter 1KVA",
    category: "Solar",
    price: 12500,
    originalPrice: 14000,
    description:
      "Pure sine wave solar inverter with MPPT charge controller. Compatible with 12V battery bank for home backup.",
    features: [
      "1KVA / 800W output",
      "Pure sine wave",
      "MPPT controller",
      "12V battery system",
      "LCD display",
    ],
    image: "https://placehold.co/600x600/1a1a2e/e0e0e0?text=Inverter+1KVA",
    badge: "New",
  },
  {
    id: "wire-stripper",
    name: "Wire Stripper & Cutter Pro",
    category: "Tools",
    price: 350,
    description:
      "Professional wire stripper and cutter tool. Adjustable gauge settings with comfortable grip handles.",
    features: [
      "10-22 AWG range",
      "Spring loaded",
      "Comfortable grip",
      "Built-in cutter",
      "Chrome vanadium steel",
    ],
    image: "https://placehold.co/600x600/1a1a2e/e0e0e0?text=Wire+Stripper",
  },
  {
    id: "socket-5pin",
    name: "5 Pin Industrial Socket 16A",
    category: "Switches & Sockets",
    price: 450,
    description:
      "Heavy-duty 5 pin industrial socket rated at 16A. Weatherproof IP44 design for industrial and outdoor use.",
    features: [
      "16A rated",
      "5 pin configuration",
      "IP44 weatherproof",
      "Industrial grade",
      "Screw terminals",
    ],
    image: "https://placehold.co/600x600/1a1a2e/e0e0e0?text=Socket+5Pin+16A",
  },
];
