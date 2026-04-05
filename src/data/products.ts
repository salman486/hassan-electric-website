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
  rating?: number;
}

export const categories: string[] = [
  "All",
  "Circuit Breakers",
  "Contactors & Relays",
  "Cables & Wires",
  "Timers & Controllers",
  "Sensors & Switches",
  "Panel & Accessories",
  "Pneumatic",
  "Solar Products",
  "Lighting & Domestic",
  "Tools & Hardware",
  "Meters & Instruments",
  "Protection Devices",
  "Power Supplies",
];

export const products: Product[] = [
  // ==================== CIRCUIT BREAKERS ====================
  {
    id: "schneider-domae-mcb-1-pole",
    name: "Schneider Domae MCB 1 Pole",
    category: "Circuit Breakers",
    price: 333,
    description:
      "Schneider Domae single pole miniature circuit breaker for reliable overcurrent protection in residential and commercial installations.",
    features: [
      "Single pole configuration",
      "Schneider Electric Domae series",
      "DIN rail mountable",
      "Overcurrent and short-circuit protection",
      "Compact and reliable design",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2025/03/doma1111933f-ddcedee3b4e8.jpg.webp",
    badge: "Best Seller",
    rating: 4.3,
  },
  {
    id: "schneider-domae-mcb-2-pole",
    name: "Schneider Domae MCB 2 Pole",
    category: "Circuit Breakers",
    price: 698,
    description:
      "Schneider Domae two pole MCB providing dual-phase overcurrent protection for single-phase loads and circuits.",
    features: [
      "Two pole configuration",
      "Schneider Electric Domae series",
      "Suitable for single-phase circuits",
      "DIN rail mounting",
      "High breaking capacity",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2025/03/2-pole-doma.jpg",
    rating: 4.5,
  },
  {
    id: "chint-mcb-1-pole-nxb-63",
    name: "Chint MCB 1 Pole NXB-63",
    category: "Circuit Breakers",
    price: 499,
    originalPrice: 578,
    description:
      "Chint NXB-63 series single pole miniature circuit breaker with high breaking capacity for industrial and domestic use.",
    features: [
      "NXB-63 series by Chint",
      "Single pole protection",
      "High breaking capacity up to 6kA",
      "DIN rail mount",
      "Wide ampere range available",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2025/07/2.jpg.webp",
    rating: 5,
  },
  {
    id: "dc-breaker-32a-solar-2-pole",
    name: "DC Breaker 32A Solar 2 Pole",
    category: "Circuit Breakers",
    price: 1283,
    description:
      "32A two pole DC circuit breaker designed specifically for solar PV installations with high DC voltage rating.",
    features: [
      "32A rated current",
      "2 pole DC breaker",
      "Designed for solar PV systems",
      "High DC voltage rating up to 550V",
      "DIN rail mountable",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2021/12/31.jpg",
    rating: 4,
  },
  {
    id: "fes-63a-over-under-voltage-relay",
    name: "FES 63A Over/Under Voltage Relay",
    category: "Circuit Breakers",
    price: 1758,
    description:
      "FES 63A automatic over and under voltage protection relay that disconnects supply during abnormal voltage conditions.",
    features: [
      "63A rated current capacity",
      "Over and under voltage protection",
      "Automatic reconnection after fault clears",
      "LED voltage display",
      "Adjustable voltage thresholds",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2024/08/dxfzsdf.jpg.webp",
    badge: "Popular",
    rating: 5,
  },
  {
    id: "schneider-elcb-2-pole",
    name: "Schneider Earth Leakage ELCB 2 Pole",
    category: "Circuit Breakers",
    price: 1946,
    description:
      "Schneider 2 pole earth leakage circuit breaker providing protection against electric shock and earth fault currents.",
    features: [
      "2 pole earth leakage protection",
      "Schneider Electric brand",
      "30mA sensitivity for personnel protection",
      "DIN rail mounting",
      "Test button for periodic verification",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/03/Earth-Leakage-circuit-breaker-ELCB-schneider.jpg",
    rating: 4.5,
  },
  {
    id: "fes-mcb-1-pole-10a",
    name: "FES MCB 1 Pole 10A",
    category: "Circuit Breakers",
    price: 390,
    description:
      "FES single pole 10A miniature circuit breaker suitable for lighting and low-power circuit protection.",
    features: [
      "10A rated current",
      "Single pole MCB",
      "FES brand quality",
      "DIN rail mountable",
      "Overcurrent and short-circuit protection",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2025/11/3a797373-6118-4fb0-9e07-bda01a5deeef.jpg",
    rating: 4,
  },

  // ==================== CONTACTORS & RELAYS ====================
  {
    id: "ls-gmc-9-magnetic-contactor-3-pole",
    name: "LS GMC-9 Magnetic Contactor 3 Pole",
    category: "Contactors & Relays",
    price: 1615,
    description:
      "LS GMC-9 three pole magnetic contactor for controlling AC motors and electrical loads in industrial applications.",
    features: [
      "3 pole configuration",
      "LS (LG) brand GMC-9 series",
      "AC coil voltage options available",
      "Compact design with DIN rail mount",
      "Suitable for motor control up to 4kW",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/07/c1-555x555.jpg",
    badge: "Top Rated",
    rating: 5,
  },
  {
    id: "ls-gmc-22-contactor-3-pole",
    name: "LS GMC 22 Contactor 3 Pole",
    category: "Contactors & Relays",
    price: 1347,
    description:
      "LS GMC-22 three pole contactor rated at 22A for medium-duty motor control and power switching applications.",
    features: [
      "22A rated current",
      "3 pole magnetic contactor",
      "LS (LG) brand reliability",
      "Multiple coil voltage options",
      "DIN rail or screw mounting",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2023/10/GMC222.jpg",
    rating: 5,
  },
  {
    id: "ls-gmc-22-18-contactor-lot",
    name: "LS GMC 22-18 Contactor (Lot)",
    category: "Contactors & Relays",
    price: 1995,
    description:
      "LS GMC 22-18 Lot type contactor with built-in thermal overload relay for complete motor protection.",
    features: [
      "Integrated thermal overload relay",
      "22A contactor with 18A overload",
      "3 pole configuration",
      "Complete motor starter solution",
      "LS brand industrial grade",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/Lot-contactor-GMC-MC4.jpeg",
    rating: 5,
  },
  {
    id: "ls-mc-40-32a-contactor-lot",
    name: "LS MC 40/32A Contactor (Lot)",
    category: "Contactors & Relays",
    price: 3990,
    description:
      "LS MC 40A contactor with 32A thermal overload relay combination for heavy-duty motor protection applications.",
    features: [
      "40A contactor with 32A overload",
      "Lot type integrated starter",
      "Heavy-duty industrial grade",
      "3 pole configuration",
      "LS brand with high reliability",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/lot-contactor-mc-32.jpg",
    rating: 5,
  },
  {
    id: "chint-contactor-nxc-12-12a",
    name: "Chint Contactor NXC-12 12A",
    category: "Contactors & Relays",
    price: 2444,
    description:
      "Chint NXC-12 three pole AC contactor rated at 12A for light-duty motor control and switching applications.",
    features: [
      "12A rated operational current",
      "NXC series by Chint",
      "3 pole with auxiliary contacts",
      "AC coil operation",
      "DIN rail mountable",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/Chint-Contactor-3-Pole-NXC.jpg",
    rating: 4.5,
  },
  {
    id: "8-pin-round-base-socket-pf083a",
    name: "8 Pin Round Base Socket PF083A",
    category: "Contactors & Relays",
    price: 86,
    description:
      "PF083A 8-pin round relay base socket compatible with standard 8-pin relays for panel mounting.",
    features: [
      "8 pin round base configuration",
      "PF083A model",
      "Compatible with standard 8-pin relays",
      "Screw terminal connections",
      "Panel or DIN rail mount",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/b-1.jpg",
    rating: 5,
  },
  {
    id: "finder-8pin-relay-60-12",
    name: "FINDER 8pin Relay 60.12",
    category: "Contactors & Relays",
    price: 419,
    originalPrice: 473,
    description:
      "FINDER 60.12 series 8-pin miniature relay with DPDT contacts for control and automation circuits.",
    features: [
      "DPDT (2 changeover) contacts",
      "FINDER brand European quality",
      "8-pin octal base",
      "LED indicator option",
      "10A contact rating",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/p3-2.jpg",
    rating: 5,
  },
  {
    id: "omron-my2-miniature-relay",
    name: "Omron MY2 Miniature Relay",
    category: "Contactors & Relays",
    price: 290,
    originalPrice: 336,
    description:
      "Omron MY2 miniature power relay with DPDT contacts, widely used in industrial automation and control panels.",
    features: [
      "DPDT contacts (2 Form C)",
      "Omron brand reliability",
      "8-pin plug-in type",
      "Mechanical indicator flag",
      "5A contact rating at 220VAC",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/my2-1.jpg",
    badge: "Hot Deal",
    rating: 5,
  },
  {
    id: "glass-relay-my4-omron-14-pin",
    name: "Glass Relay MY4 Omron 14 Pin",
    category: "Contactors & Relays",
    price: 290,
    description:
      "Omron MY4 14-pin glass relay with 4PDT contacts for applications requiring multiple switching outputs.",
    features: [
      "4PDT contacts (4 Form C)",
      "14-pin plug-in type",
      "Transparent housing for visual inspection",
      "Omron brand quality",
      "3A contact rating",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/04/105274.jpg",
    rating: 4.5,
  },
  {
    id: "8-pin-small-flat-base-pyf08a",
    name: "8 Pin Small Flat Base PYF08A",
    category: "Contactors & Relays",
    price: 130,
    description:
      "PYF08A 8-pin small flat relay base socket for compact panel installations with screw terminals.",
    features: [
      "8 pin flat base design",
      "PYF08A model",
      "Compact form factor",
      "Screw terminal connections",
      "DIN rail or panel mount",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/b1-2.jpg",
    rating: 4,
  },
  {
    id: "electronic-overload-relay-eocr-ss-5-60a",
    name: "Electronic Overload Relay EOCR-SS 5-60A",
    category: "Contactors & Relays",
    price: 1397,
    description:
      "EOCR-SS electronic overload relay with adjustable current range from 5A to 60A for precise motor protection.",
    features: [
      "Adjustable range 5-60A",
      "Electronic sensing technology",
      "Phase loss and reversal protection",
      "LED status indication",
      "Compatible with standard contactors",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2023/10/EOCR-60A.jpg",
    rating: 4.5,
  },
  {
    id: "glass-changeover-relay-120a-casmo",
    name: "Glass Changeover Relay 120A Casmo",
    category: "Contactors & Relays",
    price: 1377,
    description:
      "Casmo 120A high-power glass changeover relay for heavy-duty switching applications including generators and transfer switches.",
    features: [
      "120A high current rating",
      "Changeover (SPDT) contacts",
      "Glass housing for visual inspection",
      "Suitable for generator changeover",
      "Robust construction",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2021/12/21-Power-relay.jpg",
    rating: 4,
  },

  // ==================== CABLES & WIRES ====================
  {
    id: "copper-cable-lug-6mm-6mm",
    name: "Copper Cable Lug 6mm/6mm",
    category: "Cables & Wires",
    price: 19,
    description:
      "Tinned copper cable lug 6mm cable size with 6mm bolt hole for secure electrical terminations.",
    features: [
      "6mm cable size",
      "6mm bolt hole diameter",
      "Tinned copper construction",
      "Crimp type termination",
      "Corrosion resistant",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/6-6-720x720-1.jpg",
    rating: 5,
  },
  {
    id: "copper-cable-lug-10mm-8mm",
    name: "Copper Cable Lug 10mm/8mm",
    category: "Cables & Wires",
    price: 23,
    description:
      "Tinned copper cable lug 10mm cable size with 8mm bolt hole for medium-duty cable terminations.",
    features: [
      "10mm cable size",
      "8mm bolt hole diameter",
      "Tinned copper material",
      "Crimp type connection",
      "Suitable for panel wiring",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/10-8.jpg",
    rating: 5,
  },
  {
    id: "copper-cable-lug-16mm-8mm",
    name: "Copper Cable Lug 16mm/8mm",
    category: "Cables & Wires",
    price: 27,
    description:
      "Tinned copper cable lug 16mm cable size with 8mm bolt hole for power distribution terminations.",
    features: [
      "16mm cable size",
      "8mm bolt hole diameter",
      "Heavy-duty copper construction",
      "Crimp termination",
      "Electrolytic copper material",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/16-8.jpg",
    rating: 3.5,
  },
  {
    id: "copper-cable-lug-25mm-8mm",
    name: "Copper Cable Lug 25mm/8mm",
    category: "Cables & Wires",
    price: 39,
    description:
      "Tinned copper cable lug 25mm cable size with 8mm bolt hole for high-current wiring applications.",
    features: [
      "25mm cable size",
      "8mm bolt hole diameter",
      "High conductivity copper",
      "Crimp type termination",
      "Suitable for power cables",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/25-8-720x711-1.jpg",
    rating: 5,
  },
  {
    id: "copper-cable-lug-35mm-10mm",
    name: "Copper Cable Lug 35mm/10mm",
    category: "Cables & Wires",
    price: 48,
    description:
      "Tinned copper cable lug 35mm cable size with 10mm bolt hole for heavy power cable terminations.",
    features: [
      "35mm cable size",
      "10mm bolt hole diameter",
      "Heavy-duty copper",
      "Crimp type connection",
      "Industrial grade quality",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/35-8.jpg",
    rating: 4.5,
  },
  {
    id: "copper-cable-lug-50mm-10mm",
    name: "Copper Cable Lug 50mm/10mm",
    category: "Cables & Wires",
    price: 80,
    description:
      "Tinned copper cable lug 50mm cable size with 10mm bolt hole for heavy-duty power distribution.",
    features: [
      "50mm cable size",
      "10mm bolt hole diameter",
      "Extra heavy-duty copper",
      "Crimp termination",
      "High current capacity",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/50-10-720x729-1.jpg",
    rating: 4,
  },
  {
    id: "cable-4-core-2-5mm",
    name: "Cable 4 Core 2.5mm",
    category: "Cables & Wires",
    price: 162,
    description:
      "4 core 2.5mm flexible copper cable per meter, suitable for three-phase motor wiring and power distribution.",
    features: [
      "4 core configuration",
      "2.5mm cross-section per core",
      "Flexible copper conductors",
      "PVC insulated and sheathed",
      "Price per meter",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/Cable-4-core.jpeg",
    rating: 4.5,
  },
  {
    id: "cable-4-core-4mm",
    name: "Cable 4 Core 4mm",
    category: "Cables & Wires",
    price: 238,
    description:
      "4 core 4mm flexible copper cable per meter for medium power three-phase installations.",
    features: [
      "4 core configuration",
      "4mm cross-section per core",
      "Flexible copper conductors",
      "PVC insulated and sheathed",
      "Price per meter",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/Cable-4-core-6mm.jpg",
    rating: 4.5,
  },
  {
    id: "cable-4-core-6mm",
    name: "Cable 4 Core 6mm",
    category: "Cables & Wires",
    price: 330,
    description:
      "4 core 6mm flexible copper cable per meter for heavy-duty three-phase motor and power connections.",
    features: [
      "4 core configuration",
      "6mm cross-section per core",
      "Flexible copper conductors",
      "PVC double insulation",
      "Price per meter",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/Cable-4-core-6mm.jpg",
    rating: 4,
  },
  {
    id: "cable-4-core-10mm",
    name: "Cable 4 Core 10mm",
    category: "Cables & Wires",
    price: 549,
    description:
      "4 core 10mm flexible copper cable per meter for high-current three-phase power distribution.",
    features: [
      "4 core configuration",
      "10mm cross-section per core",
      "Flexible copper conductors",
      "Heavy-duty PVC sheath",
      "Price per meter",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/Cable-4-core-10mm.jpg",
    rating: 4.5,
  },
  {
    id: "cable-3-core-2-5mm-flexible",
    name: "Cable 3 Core 2.5mm Flexible",
    category: "Cables & Wires",
    price: 124,
    description:
      "3 core 2.5mm flexible copper cable per meter for single-phase appliance wiring and extensions.",
    features: [
      "3 core configuration",
      "2.5mm cross-section per core",
      "Highly flexible stranded copper",
      "PVC insulated",
      "Price per meter",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/3-core-1.5mm-sq-1.png",
    rating: 4,
  },
  {
    id: "line-up-terminal-block-2-5mm",
    name: "Line Up Terminal Block 2.5mm",
    category: "Cables & Wires",
    price: 36,
    description:
      "Omika 2.5mm line up terminal block for organized wire connections on DIN rail in control panels.",
    features: [
      "2.5mm wire capacity",
      "Omika brand",
      "DIN rail mountable",
      "Screw clamp connection",
      "Modular lineup design",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/Line-Up-terminal-block-Omika-2.5mm.jpeg",
    rating: 4,
  },
  {
    id: "line-up-terminal-block-4mm",
    name: "Line Up Terminal Block 4mm",
    category: "Cables & Wires",
    price: 46,
    description:
      "Omika 4mm line up terminal block for medium-gauge wire connections on DIN rail.",
    features: [
      "4mm wire capacity",
      "Omika brand quality",
      "DIN rail mounting",
      "Screw clamp terminals",
      "Modular stackable design",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/Line-Up-terminal-block-Omika-4mm.jpeg",
    rating: 4,
  },
  {
    id: "line-up-terminal-block-10mm",
    name: "Line Up Terminal Block 10mm",
    category: "Cables & Wires",
    price: 65,
    description:
      "Omika 10mm line up terminal block for heavy-gauge wire connections in power distribution panels.",
    features: [
      "10mm wire capacity",
      "Omika brand",
      "DIN rail mountable",
      "Heavy-duty screw terminals",
      "High current rating",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/Line-Up-terminal-block-Omika-10mm.jpeg",
    rating: 4,
  },
  {
    id: "end-block-lineup-terminal",
    name: "End Block Lineup Terminal",
    category: "Cables & Wires",
    price: 19,
    description:
      "End block stopper for lineup terminal blocks to secure and organize terminal rows on DIN rail.",
    features: [
      "End block for terminal rows",
      "DIN rail compatible",
      "Snap-on installation",
      "Secures terminal block lineup",
      "Durable plastic construction",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/End-Block-Lineup-terminal.jpeg",
    rating: 4,
  },
  {
    id: "heat-shrink-sleeve-6mm",
    name: "Heat Shrink Sleeve 6mm",
    category: "Cables & Wires",
    price: 15,
    description:
      "6mm heat shrink sleeve tubing for insulating and protecting cable joints and terminations.",
    features: [
      "6mm diameter before shrinking",
      "2:1 shrink ratio",
      "Provides insulation and protection",
      "Flame retardant material",
      "Price per meter",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/Heat-shrink-sleeve.jpg",
    rating: 4,
  },
  {
    id: "cable-tie-8-inch-200mm",
    name: "Cable Tie 8 inch 200mm",
    category: "Cables & Wires",
    price: 120,
    description:
      "Pack of nylon cable ties 8 inch (200mm) length for bundling and organizing cables in panels and installations.",
    features: [
      "200mm (8 inch) length",
      "Nylon 66 material",
      "Self-locking mechanism",
      "UV resistant",
      "Pack quantity for bulk use",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2026/02/cable-tie.jpg",
    rating: 4,
  },

  // ==================== TIMERS & CONTROLLERS ====================
  {
    id: "digital-temperature-controller-xmtd-2001",
    name: "Digital Temperature Controller XMTD-2001",
    category: "Timers & Controllers",
    price: 3705,
    description:
      "XMTD-2001 digital temperature controller with thermocouple input and relay output for heating process control.",
    features: [
      "Digital PID temperature control",
      "Thermocouple K/J type input",
      "Relay output for heater control",
      "96x96mm panel mount size",
      "Accuracy within 0.5% of reading",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2017/02/51JYB6EKjqL._SX425_.jpg",
    badge: "Top Rated",
    rating: 5,
  },
  {
    id: "dh48s-2z-digital-time-delay-relay",
    name: "DH48S-2Z Digital Time Delay Relay",
    category: "Timers & Controllers",
    price: 1900,
    description:
      "DH48S-2Z programmable digital time delay relay with multiple timing modes and dual relay outputs.",
    features: [
      "Multiple timing ranges (0.01s to 99h)",
      "DPDT relay output",
      "8-pin plug-in socket mount",
      "Digital LED display",
      "Multiple timing modes available",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2017/02/timer3.jpg",
    rating: 5,
  },
  {
    id: "h3ba-8-analogue-timer",
    name: "H3BA-8 Analogue Timer",
    category: "Timers & Controllers",
    price: 1805,
    description:
      "H3BA-8 analogue time delay relay with adjustable knob and 8-pin base for industrial timing applications.",
    features: [
      "Analogue dial adjustment",
      "Multiple time ranges",
      "8-pin plug-in base",
      "DPDT contacts",
      "Industrial grade reliability",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2017/02/t1-555x555.jpg",
    rating: 5,
  },
  {
    id: "rkc-temperature-controller-rex-c900",
    name: "RKC Temperature Controller REX-C900",
    category: "Timers & Controllers",
    price: 2660,
    description:
      "RKC REX-C900 PID temperature controller with auto-tuning for precise heating and cooling process control.",
    features: [
      "PID control with auto-tuning",
      "Universal sensor input (TC/RTD)",
      "Relay and SSR output options",
      "96x96mm panel cutout",
      "RKC brand Japanese quality",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2017/02/Temperature-controller-REX-C900.jpg",
    rating: 5,
  },
  {
    id: "st3p-analogue-timer",
    name: "ST3P Analogue Timer",
    category: "Timers & Controllers",
    price: 618,
    description:
      "ST3P analogue time delay relay with simple knob adjustment for basic industrial timing needs.",
    features: [
      "Analogue knob adjustment",
      "Multiple time ranges",
      "8-pin socket compatible",
      "DPDT output contacts",
      "Affordable and reliable",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/n1-8.jpg",
    rating: 4,
  },
  {
    id: "temperature-controller-stc-100a",
    name: "Temperature Controller STC-100A",
    category: "Timers & Controllers",
    price: 1846,
    description:
      "STC-100A digital temperature controller with NTC sensor input for refrigeration and heating applications.",
    features: [
      "NTC sensor input",
      "Heating and cooling output",
      "Compact panel mount design",
      "Digital LED display",
      "Adjustable hysteresis settings",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/r1.jpg",
    rating: 4.5,
  },

  // ==================== SENSORS & SWITCHES ====================
  {
    id: "inductive-proximity-sensor-12mm-npn",
    name: "Inductive Proximity Sensor 12mm NPN",
    category: "Sensors & Switches",
    price: 479,
    description:
      "12mm inductive proximity sensor with NPN output for non-contact metal detection in automation systems.",
    features: [
      "12mm barrel diameter",
      "NPN (sinking) output",
      "4mm sensing distance",
      "DC 10-30V supply voltage",
      "IP67 waterproof rating",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/sensor2-1.jpg",
    rating: 4.5,
  },
  {
    id: "fotek-proximity-sensor-pl-05n-npn",
    name: "FOTEK Proximity Sensor PL-05N NPN",
    category: "Sensors & Switches",
    price: 499,
    description:
      "FOTEK PL-05N flat type inductive proximity sensor with NPN output for tight-space metal detection.",
    features: [
      "Flat type design (PL-05N)",
      "NPN output type",
      "5mm sensing distance",
      "FOTEK brand Taiwan quality",
      "DC 10-30V operating voltage",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/s3-720x720-1.jpg",
    rating: 4.5,
  },
  {
    id: "proximity-sensor-18mm-npn",
    name: "Proximity Sensor 18mm NPN",
    category: "Sensors & Switches",
    price: 599,
    description:
      "18mm inductive proximity sensor with NPN output for longer range metal detection in industrial settings.",
    features: [
      "18mm barrel diameter",
      "NPN (sinking) output",
      "8mm sensing distance",
      "DC 10-30V supply",
      "Stainless steel housing",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/proximity-Sensor-18mm.jpg",
    rating: 4,
  },
  {
    id: "thermocouple-k-type-m6-probe",
    name: "Thermocouple K-type M6 Probe",
    category: "Sensors & Switches",
    price: 219,
    description:
      "K-type thermocouple with M6 threaded probe for temperature measurement in industrial heating processes.",
    features: [
      "K-type thermocouple",
      "M6 threaded probe mount",
      "Temperature range up to 400C",
      "1 meter cable length",
      "Compatible with standard controllers",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/sensor15-1.jpg",
    rating: 4.5,
  },
  {
    id: "omron-limit-switch-wlca12-2",
    name: "Omron Limit Switch WLCA12-2",
    category: "Sensors & Switches",
    price: 1048,
    description:
      "Omron WLCA12-2 heavy-duty limit switch with adjustable roller lever for machine position sensing.",
    features: [
      "Adjustable roller lever actuator",
      "Omron brand industrial quality",
      "SPDT contact configuration",
      "Heavy-duty metal housing",
      "IP67 protection rating",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/l-7-scaled-720x720-1.jpg",
    rating: 4.5,
  },
  {
    id: "micro-limit-switch-tm-1307",
    name: "Micro Limit Switch TM-1307",
    category: "Sensors & Switches",
    price: 299,
    description:
      "TM-1307 micro limit switch with roller lever for compact machine position detection applications.",
    features: [
      "Compact micro switch design",
      "Roller lever actuator",
      "SPDT contacts",
      "Screw terminal connections",
      "Suitable for CNC and automation",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/A1-2.jpg",
    rating: 4,
  },
  {
    id: "foot-control-pedal-switch-tfs-201",
    name: "Foot Control Pedal Switch TFS-201",
    category: "Sensors & Switches",
    price: 523,
    description:
      "TFS-201 industrial foot pedal switch for hands-free machine control in workshop and production environments.",
    features: [
      "Heavy-duty foot pedal design",
      "SPDT momentary contact",
      "Non-slip rubber base",
      "15A contact rating",
      "Metal and rubber construction",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/p2-1.jpg",
    rating: 4,
  },
  {
    id: "precision-potentiometer-volume-control",
    name: "Precision Potentiometer Volume Control",
    category: "Sensors & Switches",
    price: 200,
    description:
      "Precision wire-wound potentiometer for speed control, volume adjustment, and variable resistance applications.",
    features: [
      "Wire-wound precision type",
      "Rotary knob adjustment",
      "Multiple resistance values available",
      "Panel mount design",
      "Smooth linear taper",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/03/130837-scaled.jpg",
    rating: 4,
  },

  // ==================== PANEL & ACCESSORIES ====================
  {
    id: "schneider-push-button-ba-35-green",
    name: "Schneider Push Button BA-35 Green",
    category: "Panel & Accessories",
    price: 219,
    description:
      "Schneider BA-35 22mm green push button for start and control functions in industrial control panels.",
    features: [
      "22mm panel cutout",
      "Green color (start/on function)",
      "Schneider Electric brand",
      "1NO contact block included",
      "Momentary spring return",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/t-3.jpg",
    rating: 4.5,
  },
  {
    id: "schneider-selector-switch-bj-25",
    name: "Schneider Selector Switch BJ-25",
    category: "Panel & Accessories",
    price: 279,
    description:
      "Schneider BJ-25 22mm 2-position selector switch for maintained on/off control in panels.",
    features: [
      "22mm panel cutout",
      "2-position maintained selector",
      "Schneider Electric brand",
      "1NO + 1NC contacts",
      "Black knob handle",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/mm.jpg",
    rating: 4.5,
  },
  {
    id: "schneider-selector-switch-bj-33-3-position",
    name: "Schneider Selector Switch BJ-33 3-Position",
    category: "Panel & Accessories",
    price: 279,
    description:
      "Schneider BJ-33 22mm 3-position selector switch for multi-mode control selection in industrial panels.",
    features: [
      "22mm panel cutout",
      "3-position maintained selector",
      "Schneider Electric brand",
      "2NO contact blocks",
      "Black knob handle",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/jj-720x724-1.jpg",
    rating: 4.5,
  },
  {
    id: "on-off-double-push-button",
    name: "ON/OFF Double Push Button",
    category: "Panel & Accessories",
    price: 250,
    description:
      "22mm double push button station with green start and red stop buttons for motor control panels.",
    features: [
      "22mm dual push button",
      "Green ON + Red OFF buttons",
      "1NO + 1NC contacts",
      "Panel mount design",
      "Spring return momentary action",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/p-2-720x743-1.jpg",
    rating: 4,
  },
  {
    id: "indication-light-22mm",
    name: "Indication Light 22mm",
    category: "Panel & Accessories",
    price: 80,
    description:
      "22mm panel mount LED indicator light for status indication in control panels and equipment.",
    features: [
      "22mm panel cutout",
      "LED type long-life illumination",
      "Multiple color options available",
      "AC/DC voltage options",
      "Screw terminal connection",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2025/01/fes-indication-lights.jpg",
    rating: 4,
  },
  {
    id: "panel-led-indicator-red-22mm",
    name: "Panel LED Indicator Red 22mm",
    category: "Panel & Accessories",
    price: 80,
    description:
      "22mm red LED panel indicator light for fault and power status indication in electrical panels.",
    features: [
      "22mm panel mount",
      "Red LED indicator",
      "Long-life LED technology",
      "AC/DC compatible",
      "Bright and visible indication",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2025/01/fes-indication-lights-red.jpg",
    rating: 4,
  },
  {
    id: "pg11-cable-gland-waterproof",
    name: "PG11 Cable Gland Waterproof",
    category: "Panel & Accessories",
    price: 21,
    description:
      "PG11 waterproof nylon cable gland for secure cable entry into enclosures and junction boxes.",
    features: [
      "PG11 thread size",
      "IP68 waterproof rating",
      "Nylon construction",
      "Cable range 5-10mm",
      "Includes locknut and washer",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/lllll.jpg",
    rating: 4.5,
  },
  {
    id: "pg16-cable-gland",
    name: "PG16 Cable Gland",
    category: "Panel & Accessories",
    price: 35,
    description:
      "PG16 nylon cable gland for medium-sized cable entries in panels and junction boxes.",
    features: [
      "PG16 thread size",
      "IP68 waterproof rating",
      "Nylon material",
      "Cable range 10-14mm",
      "Complete with locknut",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/pg16-720x720-1.jpg",
    rating: 4,
  },
  {
    id: "din-rail-aluminium-1m",
    name: "DIN Rail Aluminium 1m",
    category: "Panel & Accessories",
    price: 250,
    description:
      "1 meter aluminium DIN rail (35mm standard) for mounting circuit breakers, contactors, and terminal blocks.",
    features: [
      "1 meter length",
      "35mm standard DIN rail",
      "Aluminium construction",
      "Slotted for easy mounting",
      "Compatible with all DIN rail devices",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/y-1-1.jpg",
    rating: 4,
  },
  {
    id: "waterproof-pvc-junction-box-4x4",
    name: "Waterproof PVC Junction Box 4x4\"",
    category: "Panel & Accessories",
    price: 120,
    description:
      "4x4 inch waterproof PVC junction box for outdoor and damp environment electrical connections.",
    features: [
      "4x4 inch size",
      "PVC waterproof construction",
      "IP65 rated enclosure",
      "Knockouts for cable entry",
      "Screw-on lid",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/03/130797-scaled.jpg",
    rating: 4,
  },
  {
    id: "metal-panel-box-10x12",
    name: "Metal Panel Box 10x12\"",
    category: "Panel & Accessories",
    price: 1646,
    description:
      "10x12 inch metal panel enclosure box for housing circuit breakers, contactors, and control equipment.",
    features: [
      "10x12 inch dimensions",
      "Powder-coated metal construction",
      "Hinged door with lock",
      "Internal mounting plate included",
      "Wall mount design",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/Metal-Pannel-Box.-5.jpeg",
    rating: 4.5,
  },
  {
    id: "breaker-db-box-4-way",
    name: "Breaker DB Box 4 Way",
    category: "Panel & Accessories",
    price: 190,
    description:
      "4-way distribution board box for housing miniature circuit breakers in residential and light commercial installations.",
    features: [
      "4-way MCB capacity",
      "Flush or surface mount options",
      "DIN rail included",
      "Plastic cover with door",
      "Neutral and earth bars included",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/03/131367-scaled.jpg",
    rating: 4,
  },
  {
    id: "led-push-button-switch-22mm-green",
    name: "LED Push Button Switch 22mm Green",
    category: "Panel & Accessories",
    price: 350,
    description:
      "22mm illuminated LED push button switch in green for start functions with built-in indicator.",
    features: [
      "22mm panel cutout",
      "Green LED illuminated ring",
      "Momentary action",
      "1NO contact block",
      "Modern flat design",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/jkvuj-720x726-1.jpg",
    rating: 4.5,
  },

  // ==================== PNEUMATIC ====================
  {
    id: "pneumatic-pipe-6mm-ft",
    name: "Pneumatic Pipe 6mm/ft",
    category: "Pneumatic",
    price: 16,
    description:
      "6mm polyurethane pneumatic pipe per foot for compressed air lines in automation systems.",
    features: [
      "6mm outer diameter",
      "Polyurethane material",
      "Flexible and kink-resistant",
      "Working pressure up to 8 bar",
      "Price per foot",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/bb.jpg",
    rating: 4,
  },
  {
    id: "pneumatic-pipe-8mm-ft",
    name: "Pneumatic Pipe 8mm/ft",
    category: "Pneumatic",
    price: 24,
    description:
      "8mm polyurethane pneumatic pipe per foot for medium-flow compressed air applications.",
    features: [
      "8mm outer diameter",
      "Polyurethane material",
      "Flexible tubing",
      "Working pressure up to 8 bar",
      "Price per foot",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/d-1.jpg",
    rating: 4,
  },
  {
    id: "pneumatic-pipe-10mm-ft",
    name: "Pneumatic Pipe 10mm/ft",
    category: "Pneumatic",
    price: 38,
    description:
      "10mm polyurethane pneumatic pipe per foot for high-flow compressed air distribution.",
    features: [
      "10mm outer diameter",
      "Polyurethane material",
      "High-flow capacity",
      "Working pressure up to 8 bar",
      "Price per foot",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/101-2.jpg",
    rating: 4,
  },
  {
    id: "pneumatic-tee-6mm",
    name: "Pneumatic Tee 6mm",
    category: "Pneumatic",
    price: 35,
    description:
      "6mm push-in pneumatic tee connector for branching compressed air lines.",
    features: [
      "6mm push-in fitting",
      "Tee (T) junction design",
      "Quick connect/disconnect",
      "Plastic body construction",
      "Leak-free connection",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/6-2.jpg",
    rating: 4,
  },
  {
    id: "pneumatic-tee-8mm",
    name: "Pneumatic Tee 8mm",
    category: "Pneumatic",
    price: 40,
    description:
      "8mm push-in pneumatic tee connector for branching medium-bore air lines.",
    features: [
      "8mm push-in fitting",
      "Tee junction connector",
      "Quick push-fit connection",
      "Durable plastic body",
      "Suitable for PU tubing",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/8-2.jpg",
    rating: 4,
  },
  {
    id: "pneumatic-socket-6mm-equal",
    name: "Pneumatic Socket 6mm Equal",
    category: "Pneumatic",
    price: 25,
    description:
      "6mm equal straight pneumatic socket connector for joining two pneumatic tubes inline.",
    features: [
      "6mm equal push-in connector",
      "Straight inline design",
      "Quick connect fitting",
      "Plastic body",
      "For PU and nylon tubing",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/6-1-720x720-2.jpg",
    rating: 4,
  },
  {
    id: "pneumatic-socket-8mm-equal",
    name: "Pneumatic Socket 8mm Equal",
    category: "Pneumatic",
    price: 30,
    description:
      "8mm equal straight pneumatic socket connector for inline tubing connections.",
    features: [
      "8mm equal push-in connector",
      "Straight coupling design",
      "Quick connect/disconnect",
      "Durable construction",
      "Compatible with PU tubing",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/8-1-720x720-1.jpg",
    rating: 4,
  },
  {
    id: "pc-connector-8-2-8mm-1-4",
    name: "PC Connector 8-2 8mmx1/4\"",
    category: "Pneumatic",
    price: 50,
    description:
      "PC type pneumatic connector 8mm tube to 1/4 inch thread for connecting tubing to valves and cylinders.",
    features: [
      "8mm tube push-in end",
      "1/4 inch BSP male thread",
      "PC (male connector) type",
      "Nickel-plated brass thread",
      "Quick connect design",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/82.jpg",
    rating: 4,
  },
  {
    id: "airtac-solenoid-valve-5way-1-4",
    name: "Airtac Solenoid Valve 5way 1/4\"",
    category: "Pneumatic",
    price: 998,
    description:
      "Airtac 5/2 way solenoid valve with 1/4 inch ports for controlling pneumatic cylinders and actuators.",
    features: [
      "5/2 way configuration",
      "1/4 inch BSP ports",
      "Airtac brand Taiwan quality",
      "24VDC or 220VAC coil options",
      "Aluminum body construction",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/airtac-solenoid-valve-1.jpg",
    rating: 4.5,
  },
  {
    id: "sns-solenoid-valve-5way-1-4",
    name: "SNS Solenoid Valve 5way 1/4\"",
    category: "Pneumatic",
    price: 1547,
    description:
      "SNS premium 5/2 way solenoid valve with 1/4 inch ports for reliable pneumatic system control.",
    features: [
      "5/2 way solenoid valve",
      "1/4 inch BSP port size",
      "SNS brand premium quality",
      "Multiple coil voltage options",
      "Die-cast aluminum body",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/s1-2-720x720-3.jpg",
    rating: 4.5,
  },

  // ==================== SOLAR PRODUCTS ====================
  {
    id: "mc4-connector-solar",
    name: "MC4 Connector Solar",
    category: "Solar Products",
    price: 130,
    description:
      "MC4 solar panel connector pair (male + female) for secure and weatherproof solar cable connections.",
    features: [
      "MC4 standard connector pair",
      "IP67 waterproof rated",
      "30A current rating",
      "1000V DC voltage rating",
      "Tool-free assembly",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2023/07/mc4.jpg",
    rating: 4,
  },

  // ==================== LIGHTING & DOMESTIC ====================
  {
    id: "paklite-led-bulb-12w-executive",
    name: "PakLite LED Bulb 12W Executive",
    category: "Lighting & Domestic",
    price: 170,
    description:
      "PakLite 12W executive LED bulb with bright daylight output and energy-efficient performance.",
    features: [
      "12W power consumption",
      "Equivalent to 100W incandescent",
      "E27 standard base",
      "6500K daylight color",
      "Long lifespan up to 25000 hours",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/02/129854-scaled.jpg",
    rating: 4,
  },
  {
    id: "paklite-led-bulb-18w",
    name: "PakLite LED Bulb 18W",
    category: "Lighting & Domestic",
    price: 299,
    description:
      "PakLite 18W high-output LED bulb for bright illumination in commercial and residential spaces.",
    features: [
      "18W power consumption",
      "High lumen output",
      "E27 standard base",
      "Energy-efficient LED technology",
      "Durable polycarbonate housing",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/02/129856-scaled.jpg",
    rating: 4,
  },
  {
    id: "paklite-led-bulb-30w",
    name: "PakLite LED Bulb 30W",
    category: "Lighting & Domestic",
    price: 658,
    description:
      "PakLite 30W ultra-bright LED bulb for high-ceiling areas, workshops, and commercial lighting.",
    features: [
      "30W high-power LED",
      "Ultra-bright output",
      "E27 base fitting",
      "Wide beam angle",
      "Built-in heat dissipation",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2024/10/pk30.jpg.webp",
    rating: 4,
  },
  {
    id: "paklite-smd-panel-12w-3-inch",
    name: "Paklite SMD Panel 12W 3\"",
    category: "Lighting & Domestic",
    price: 299,
    description:
      "PakLite 12W SMD recessed panel light 3 inch cutout for false ceiling and modern interior lighting.",
    features: [
      "12W SMD LED panel",
      "3 inch recessed cutout",
      "Slim and modern design",
      "Even light distribution",
      "Easy installation clips",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/02/129861-1-scaled.jpg",
    rating: 4.5,
  },
  {
    id: "osaka-pvc-tape-black",
    name: "Osaka PVC Tape Black",
    category: "Lighting & Domestic",
    price: 48,
    description:
      "Osaka brand black PVC electrical insulation tape for wire joints and cable insulation.",
    features: [
      "Black color for standard wiring",
      "Osaka brand quality",
      "PVC insulation material",
      "Good adhesion and stretch",
      "Flame retardant",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/n-1-2.jpg",
    rating: 4,
  },
  {
    id: "osaka-pvc-tape-red",
    name: "Osaka PVC Tape Red",
    category: "Lighting & Domestic",
    price: 50,
    description:
      "Osaka brand red PVC electrical insulation tape for phase identification and wire insulation.",
    features: [
      "Red color for phase marking",
      "Osaka brand quality",
      "PVC insulation material",
      "Excellent adhesion",
      "Flame retardant grade",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/o-2-720x731-1.jpg",
    rating: 4,
  },

  // ==================== TOOLS & HARDWARE ====================
  {
    id: "tester-flat-normal",
    name: "Tester Flat Normal",
    category: "Tools & Hardware",
    price: 40,
    description:
      "Standard flat-blade voltage tester screwdriver for checking live wires and basic electrical testing.",
    features: [
      "Flat blade design",
      "Neon indicator for live detection",
      "Insulated handle",
      "Pocket clip included",
      "100-500V AC detection",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/03/afco-tester-yellow.jpg",
    rating: 3.5,
  },
  {
    id: "tester-flat-good-quality",
    name: "Tester Flat Good Quality",
    category: "Tools & Hardware",
    price: 60,
    description:
      "Premium quality flat-blade voltage tester with enhanced insulation and reliable neon indicator.",
    features: [
      "Premium flat blade tester",
      "Bright neon indicator",
      "Double insulated handle",
      "Durable tip construction",
      "100-500V AC range",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/03/afco-tester-good-qualty.jpg",
    rating: 4.5,
  },
  {
    id: "cil-jet-silicon-spray-500ml",
    name: "Cil Jet Silicon Spray 500ml",
    category: "Tools & Hardware",
    price: 390,
    description:
      "Cil Jet 500ml silicone spray lubricant for electrical contacts, molds, and general-purpose lubrication.",
    features: [
      "500ml spray can",
      "Silicone-based formula",
      "Water displacing properties",
      "Safe for electrical contacts",
      "Multi-purpose lubricant",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2023/04/ciljet-1.jpg",
    rating: 4.5,
  },
  {
    id: "cable-cutter-yth-6-inch",
    name: "Cable Cutter YTH 6\"",
    category: "Tools & Hardware",
    price: 489,
    description:
      "YTH 6 inch cable cutter for clean cutting of copper and aluminium electrical cables up to 10mm.",
    features: [
      "6 inch cutting length",
      "Hardened steel blades",
      "Clean flush cut design",
      "Comfortable grip handles",
      "Suitable for cables up to 10mm",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2024/10/yy1.jpg",
    rating: 4,
  },
  {
    id: "wd40-100ml",
    name: "WD40 100ml",
    category: "Tools & Hardware",
    price: 618,
    description:
      "WD-40 100ml multi-purpose spray for lubrication, rust prevention, and moisture displacement.",
    features: [
      "100ml spray can",
      "Multi-purpose formula",
      "Rust prevention and removal",
      "Moisture displacement",
      "Genuine WD-40 brand",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/02/129638-scaled.jpg",
    rating: 4.5,
  },
  {
    id: "double-side-screwdriver-meizhoubao",
    name: "Double Side Screwdriver Meizhoubao",
    category: "Tools & Hardware",
    price: 330,
    description:
      "Meizhoubao double-sided screwdriver with flat and Phillips heads for versatile fastening work.",
    features: [
      "Double-sided blade",
      "Flat and Phillips heads",
      "Comfortable grip handle",
      "Chrome vanadium steel",
      "Meizhoubao brand",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2025/08/51500660-0b3f-4829-bcb5-428e87131c3e.jpg.webp",
    rating: 4,
  },
  {
    id: "gmsa-silicone-310ml",
    name: "GMSA Silicone 310ml",
    category: "Tools & Hardware",
    price: 449,
    description:
      "GMSA 310ml silicone sealant for sealing electrical enclosures, waterproofing, and general-purpose bonding.",
    features: [
      "310ml cartridge",
      "Silicone sealant formula",
      "Waterproof and flexible",
      "Suitable for electrical enclosures",
      "Standard caulking gun compatible",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/gmsa-silicone.jpg",
    rating: 4,
  },
  {
    id: "gmsa-glue-elfi-20g",
    name: "GMSA Glue Elfi 20g",
    category: "Tools & Hardware",
    price: 130,
    description:
      "GMSA Elfi 20g super glue for quick bonding of plastic, rubber, and metal components.",
    features: [
      "20g tube",
      "Instant bonding formula",
      "Works on plastic, metal, rubber",
      "Strong adhesion",
      "Quick-drying cyanoacrylate",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/02/129848-scaled.jpg",
    rating: 4,
  },

  // ==================== METERS & INSTRUMENTS ====================
  {
    id: "sub-meter-digital-fes-kwh-single-phase",
    name: "Sub Meter Digital FES KWH Single Phase",
    category: "Meters & Instruments",
    price: 1397,
    description:
      "FES digital KWH sub meter for single-phase energy monitoring in residential and commercial installations.",
    features: [
      "Single phase energy meter",
      "Digital LCD display",
      "DIN rail mountable",
      "KWH energy measurement",
      "FES brand reliability",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2023/12/5ff409d4-86d8-42fe-abd2-c67282c666e8.jpg",
    rating: 4.5,
  },
  {
    id: "fes-hour-meter-hm-48d",
    name: "FES Hour Meter HM-48D",
    category: "Meters & Instruments",
    price: 1568,
    description:
      "FES HM-48D digital hour meter for tracking equipment running time and maintenance scheduling.",
    features: [
      "Digital hour counter",
      "48mm panel mount",
      "Non-resettable total counter",
      "Wide voltage input range",
      "FES brand quality",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2026/03/f531052c-f6b0-4b77-acf9-2f4386866ca9-100x100.jpg.webp",
    badge: "New",
    rating: 5,
  },
  {
    id: "puma-ac-volt-meter-96x96",
    name: "Puma AC Volt Meter 96x96",
    category: "Meters & Instruments",
    price: 2394,
    description:
      "Puma 96x96mm analogue AC voltmeter for panel mounting in power distribution and generator installations.",
    features: [
      "96x96mm panel mount size",
      "Analogue AC voltmeter",
      "Clear scale markings",
      "Puma brand Pakistan made",
      "Moving iron type mechanism",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/02/Puma-Counter-meter-Pakistan.jpg",
    rating: 4,
  },
  {
    id: "tense-meter-3-in-1-current-ampere",
    name: "Tense Meter 3-in-1 Current Ampere",
    category: "Meters & Instruments",
    price: 3242,
    description:
      "Tense 3-in-1 digital panel meter displaying current on three phases simultaneously for 3-phase monitoring.",
    features: [
      "3-phase current measurement",
      "Digital LED display",
      "CT (current transformer) operated",
      "Panel mount 96x96mm",
      "Tense brand Turkish quality",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2024/11/ca33eb90-6406-4c67-a307-dda7bfe0b0a9.jpg",
    rating: 4.5,
  },

  // ==================== PROTECTION DEVICES ====================
  {
    id: "glass-fuse-small-5x20mm",
    name: "Glass Fuse Small 5x20mm",
    category: "Protection Devices",
    price: 7,
    description:
      "5x20mm glass cartridge fuse for PCB and equipment protection in low-current circuits.",
    features: [
      "5x20mm standard size",
      "Glass body for visual inspection",
      "Fast-blow type",
      "Multiple ampere ratings available",
      "250V AC rating",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/08/Fuse-glass.jpg",
    rating: 4,
  },
  {
    id: "glass-fuse-6x30mm",
    name: "Glass Fuse 6x30mm",
    category: "Protection Devices",
    price: 10,
    description:
      "6x30mm glass cartridge fuse for equipment and circuit protection in medium-current applications.",
    features: [
      "6x30mm standard size",
      "Glass tube construction",
      "Fast-acting fuse element",
      "Various current ratings",
      "250V AC voltage rating",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/03/glass-fuses-500x500-1.jpg",
    rating: 4,
  },
  {
    id: "ro15-ceramic-fuse-10x38-6a",
    name: "RO15 Ceramic Fuse 10x38 6A",
    category: "Protection Devices",
    price: 50,
    description:
      "RO15 10x38mm ceramic fuse rated at 6A for industrial fuse holders and motor protection circuits.",
    features: [
      "10x38mm cylindrical size",
      "6A current rating",
      "Ceramic body for high breaking capacity",
      "500V AC voltage rating",
      "Fast-acting protection",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2020/07/5-1-1.jpg",
    rating: 4,
  },
  {
    id: "changeover-switch-63a-breaker-type",
    name: "Changeover Switch 63A Breaker Type",
    category: "Protection Devices",
    price: 903,
    description:
      "63A breaker-type manual changeover switch for switching between mains and generator power sources.",
    features: [
      "63A rated current",
      "Breaker type changeover mechanism",
      "Manual operation handle",
      "DIN rail mountable",
      "Prevents parallel connection of sources",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2024/06/ab35bf2b-2d06-4425-ac06-abff3d86a646.jpeg.webp",
    rating: 4.5,
  },

  // ==================== POWER SUPPLIES ====================
  {
    id: "bridge-rectifier-kbpc3510",
    name: "Bridge Rectifier KBPC3510",
    category: "Power Supplies",
    price: 200,
    description:
      "KBPC3510 bridge rectifier module rated at 35A 1000V for AC to DC conversion in power supply circuits.",
    features: [
      "35A forward current rating",
      "1000V reverse voltage",
      "4-pin terminal configuration",
      "Metal case for heat dissipation",
      "Suitable for power supply builds",
    ],
    image:
      "https://fiaz.com.pk/wp-content/uploads/2022/12/3510.jpg",
    rating: 4,
  },

  // ==================== NEW CIRCUIT BREAKERS (automationcontrols.com.pk) ====================
  {
    id: "legrand-mcb-1-pole",
    name: "Legrand MCB 1 Pole",
    category: "Circuit Breakers",
    price: 656,
    originalPrice: 690,
    description:
      "Legrand single pole miniature circuit breaker offering dependable overcurrent protection for residential and light commercial circuits.",
    features: [
      "Single pole configuration",
      "Legrand brand European quality",
      "DIN rail mountable",
      "High breaking capacity",
      "Compact modular design",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2020/11/1p1.jpg",
    rating: 4.5,
  },
  {
    id: "legrand-mcb-2-pole",
    name: "Legrand MCB 2 Pole",
    category: "Circuit Breakers",
    price: 1235,
    originalPrice: 1300,
    description:
      "Legrand two pole MCB for dual-phase overcurrent protection in single-phase installations with neutral isolation.",
    features: [
      "Two pole configuration",
      "Legrand brand reliability",
      "Simultaneous phase and neutral switching",
      "DIN rail mounting",
      "High breaking capacity up to 6kA",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2020/11/2p1.jpg",
    rating: 4.5,
  },
  {
    id: "legrand-mcb-3-pole",
    name: "Legrand MCB 3 Pole",
    category: "Circuit Breakers",
    price: 1710,
    originalPrice: 1800,
    description:
      "Legrand three pole MCB for three-phase circuit protection in industrial and commercial electrical panels.",
    features: [
      "Three pole configuration",
      "Legrand brand European standard",
      "Suitable for 3-phase circuits",
      "DIN rail mountable",
      "Thermal and magnetic trip mechanism",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2020/11/3p1.jpg",
    rating: 4.5,
  },
  {
    id: "legrand-mcb-4-pole",
    name: "Legrand MCB 4 Pole",
    category: "Circuit Breakers",
    price: 2090,
    originalPrice: 2200,
    description:
      "Legrand four pole MCB providing full three-phase plus neutral protection for complete circuit isolation.",
    features: [
      "Four pole configuration",
      "Legrand brand premium quality",
      "3-phase plus neutral protection",
      "DIN rail mounting",
      "High breaking capacity",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2020/11/4p1-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "siemens-elcb-4-pole-earth-leakage",
    name: "Siemens ELCB 4 Pole Earth Leakage",
    category: "Circuit Breakers",
    price: 3183,
    originalPrice: 3350,
    description:
      "Siemens four pole earth leakage circuit breaker providing shock protection and earth fault detection for three-phase systems.",
    features: [
      "4 pole earth leakage protection",
      "Siemens brand German engineering",
      "30mA sensitivity for personnel safety",
      "DIN rail mountable",
      "Test button for periodic verification",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2020/10/siemenselcb4p-555x555.jpg",
    rating: 4.5,
  },

  // ==================== NEW CONTACTORS (automationcontrols.com.pk) ====================
  {
    id: "fuji-sc-0-magnetic-contactor-20a",
    name: "Fuji SC-0 Magnetic Contactor 20A",
    category: "Contactors & Relays",
    price: 3040,
    originalPrice: 3200,
    description:
      "Fuji Electric SC-0 magnetic contactor rated at 20A for reliable motor control and power switching in industrial automation.",
    features: [
      "20A rated operational current",
      "Fuji Electric brand Japanese quality",
      "3 pole main contacts",
      "AC coil operation",
      "DIN rail or screw mounting",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2021/01/SC-0-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "fuji-sc-03-magnetic-contactor-20a",
    name: "Fuji SC-03 Magnetic Contactor 20A",
    category: "Contactors & Relays",
    price: 2755,
    originalPrice: 2900,
    description:
      "Fuji Electric SC-03 compact magnetic contactor rated at 20A, ideal for light-duty motor control and switching applications.",
    features: [
      "20A rated current capacity",
      "Fuji Electric SC-03 series",
      "Compact form factor",
      "Multiple coil voltage options",
      "Built-in auxiliary contacts",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2021/01/sc-03-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "fuji-sc-4-0-magnetic-contactor-25a",
    name: "Fuji SC-4-0 Magnetic Contactor 25A",
    category: "Contactors & Relays",
    price: 4560,
    originalPrice: 4800,
    description:
      "Fuji Electric SC-4-0 magnetic contactor rated at 25A for medium-duty motor control in industrial and HVAC applications.",
    features: [
      "25A rated operational current",
      "Fuji Electric SC-4-0 series",
      "3 pole configuration with auxiliaries",
      "Wide coil voltage range",
      "High mechanical durability",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2021/01/sc-4-0-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "fuji-sc-5-1-magnetic-contactor-32a",
    name: "Fuji SC-5-1 Magnetic Contactor 32A",
    category: "Contactors & Relays",
    price: 5130,
    originalPrice: 5400,
    description:
      "Fuji Electric SC-5-1 heavy-duty magnetic contactor rated at 32A for robust motor control and industrial power switching.",
    features: [
      "32A rated operational current",
      "Fuji Electric SC-5-1 series",
      "Heavy-duty 3 pole contacts",
      "High electrical endurance",
      "Suitable for motors up to 15kW",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2021/01/sc-5-1.jpg",
    rating: 5,
  },
  {
    id: "fuji-sc-n1-magnetic-contactor-50a",
    name: "Fuji SC-N1 Magnetic Contactor 50A",
    category: "Contactors & Relays",
    price: 9120,
    originalPrice: 9600,
    description:
      "Fuji Electric SC-N1 high-capacity magnetic contactor rated at 50A for heavy industrial motor control and power distribution.",
    features: [
      "50A rated operational current",
      "Fuji Electric SC-N1 series",
      "Heavy-duty silver alloy contacts",
      "Suitable for motors up to 22kW",
      "Long mechanical and electrical life",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2021/01/sc-n1.jpg",
    rating: 5,
  },
  {
    id: "fuji-sc-n2-magnetic-contactor-60a",
    name: "Fuji SC-N2 Magnetic Contactor 60A",
    category: "Contactors & Relays",
    price: 14440,
    originalPrice: 15200,
    description:
      "Fuji Electric SC-N2 premium magnetic contactor rated at 60A for high-power motor control and heavy industrial switching.",
    features: [
      "60A rated operational current",
      "Fuji Electric SC-N2 series",
      "Premium silver alloy contacts",
      "Suitable for motors up to 30kW",
      "Exceptional electrical endurance",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2021/01/SC-N2-555x555.jpg",
    rating: 5,
  },

  // ==================== NEW TIMERS & CONTROLLERS (automationcontrols.com.pk) ====================
  {
    id: "ms4s-a-analogue-timer-100-220v",
    name: "MS4S-A Analogue Timer 100-220V",
    category: "Timers & Controllers",
    price: 1520,
    originalPrice: 1600,
    description:
      "MS4S-A multi-range analogue timer with wide 100-220V input voltage for versatile industrial timing applications.",
    features: [
      "Wide input voltage 100-220V AC",
      "Multiple time range selection",
      "8-pin plug-in base",
      "DPDT relay output",
      "Analogue dial adjustment",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/09/p.jpg",
    rating: 4.5,
  },
  {
    id: "omron-h3y-4-analogue-timer-ac-220v",
    name: "Omron H3Y-4 Analogue Timer AC 220V",
    category: "Timers & Controllers",
    price: 1140,
    originalPrice: 1200,
    description:
      "Omron H3Y-4 compact analogue timer with 220V AC coil and 4PDT output for precise industrial time delay control.",
    features: [
      "AC 220V coil voltage",
      "4PDT (4 Form C) output contacts",
      "Omron brand reliability",
      "Multiple time ranges available",
      "14-pin plug-in socket mount",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/07/1-7-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "omron-h3y-4-analogue-timer-dc-24v",
    name: "Omron H3Y-4 Analogue Timer DC 24V",
    category: "Timers & Controllers",
    price: 1140,
    originalPrice: 1200,
    description:
      "Omron H3Y-4 compact analogue timer with 24V DC coil for PLC-compatible and low-voltage timing applications.",
    features: [
      "DC 24V coil voltage",
      "4PDT (4 Form C) output contacts",
      "Omron brand industrial quality",
      "Multiple time ranges available",
      "14-pin plug-in socket mount",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/07/2-7-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "dh48s-s-digital-time-delay-relay",
    name: "DH48S-S Digital Time Delay Relay",
    category: "Timers & Controllers",
    price: 1900,
    originalPrice: 2000,
    description:
      "DH48S-S programmable digital time delay relay with repeat cycle mode and dual relay outputs for automated timing sequences.",
    features: [
      "Repeat cycle timing mode",
      "Adjustable time range 0.01s to 99h",
      "DPDT relay output",
      "Digital LED display",
      "8-pin plug-in socket mount",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/09/l1-1-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "rkc-temperature-controller-rex-c100",
    name: "RKC Temperature Controller REX-C100",
    category: "Timers & Controllers",
    price: 2660,
    originalPrice: 2800,
    description:
      "RKC REX-C100 compact PID temperature controller with auto-tuning for precise process heating control in a 48x48mm form factor.",
    features: [
      "PID control with auto-tuning",
      "Universal sensor input (TC/RTD)",
      "Relay and SSR output options",
      "48x48mm compact panel cutout",
      "RKC brand Japanese precision",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/09/t2-2-555x555.jpg",
    rating: 5,
  },
  {
    id: "rkc-temperature-controller-rex-c400",
    name: "RKC Temperature Controller REX-C400",
    category: "Timers & Controllers",
    price: 2660,
    originalPrice: 2800,
    description:
      "RKC REX-C400 PID temperature controller in 48x96mm form factor with auto-tuning for industrial heating and cooling processes.",
    features: [
      "PID control with auto-tuning",
      "Universal sensor input (TC/RTD)",
      "Relay and SSR output options",
      "48x96mm panel cutout size",
      "RKC brand Japanese engineering",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/09/b1-555x555.jpg",
    rating: 5,
  },
  {
    id: "rkc-temperature-controller-rex-c700",
    name: "RKC Temperature Controller REX-C700",
    category: "Timers & Controllers",
    price: 2660,
    originalPrice: 2800,
    description:
      "RKC REX-C700 PID temperature controller in 72x72mm form factor with auto-tuning for versatile process temperature regulation.",
    features: [
      "PID control with auto-tuning",
      "Universal sensor input (TC/RTD)",
      "Relay and SSR output options",
      "72x72mm panel cutout size",
      "RKC brand Japanese quality",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/09/tt-555x555.jpg",
    rating: 5,
  },
  {
    id: "digital-temperature-controller-xmta-2001",
    name: "Digital Temperature Controller XMTA-2001",
    category: "Timers & Controllers",
    price: 2945,
    originalPrice: 3100,
    description:
      "XMTA-2001 digital temperature controller with thermocouple input and relay output for industrial heating process control.",
    features: [
      "Digital PID temperature control",
      "Thermocouple K/J type input",
      "Relay output for heater control",
      "96x96mm panel mount size",
      "High accuracy temperature measurement",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/09/p1-1-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "dhc-100-plus-digital-humidity-controller",
    name: "DHC-100+ Digital Humidity Controller",
    category: "Timers & Controllers",
    price: 7505,
    originalPrice: 7900,
    description:
      "DHC-100+ digital humidity controller with sensor input and relay output for precise humidity regulation in controlled environments.",
    features: [
      "Digital humidity measurement and control",
      "Built-in humidity sensor input",
      "Relay output for humidifier/dehumidifier",
      "Adjustable setpoint and hysteresis",
      "Panel mount with LED display",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2020/04/h1-1.jpg",
    rating: 4.5,
  },

  // ==================== NEW SENSORS & SWITCHES (automationcontrols.com.pk) ====================
  {
    id: "limit-switch-me-8104-roller-arm",
    name: "Limit Switch ME-8104 Roller Arm",
    category: "Sensors & Switches",
    price: 836,
    originalPrice: 880,
    description:
      "ME-8104 industrial limit switch with roller arm actuator for reliable position detection in machinery and automation systems.",
    features: [
      "Roller arm actuator type",
      "SPDT contact configuration",
      "Heavy-duty metal housing",
      "IP65 protection rating",
      "Screw terminal connections",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/10/1l-555x555.jpg",
    rating: 4,
  },
  {
    id: "limit-switch-me-8108-adjustable-roller",
    name: "Limit Switch ME-8108 Adjustable Roller",
    category: "Sensors & Switches",
    price: 836,
    originalPrice: 880,
    description:
      "ME-8108 industrial limit switch with adjustable roller lever for flexible position sensing in automated machinery.",
    features: [
      "Adjustable roller lever actuator",
      "SPDT contact configuration",
      "Rugged metal enclosure",
      "IP65 protection rating",
      "Wide operating temperature range",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/10/l1-4-555x555.jpg",
    rating: 4,
  },
  {
    id: "limit-switch-me-8112-straight-roller",
    name: "Limit Switch ME-8112 Straight Roller",
    category: "Sensors & Switches",
    price: 836,
    originalPrice: 880,
    description:
      "ME-8112 industrial limit switch with straight roller plunger for compact position detection in tight spaces.",
    features: [
      "Straight roller plunger actuator",
      "SPDT contact configuration",
      "Compact metal housing",
      "IP65 protection rating",
      "High repeatability",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/10/p-3-555x555.jpg",
    rating: 4,
  },
  {
    id: "18mm-photoelectric-sensor-220v-nc",
    name: "18mm Photoelectric Sensor 220V NC",
    category: "Sensors & Switches",
    price: 1378,
    originalPrice: 1450,
    description:
      "18mm barrel photoelectric sensor with 220V AC supply and normally closed output for direct mains-powered object detection.",
    features: [
      "18mm barrel diameter",
      "220V AC supply voltage",
      "Normally closed (NC) output",
      "Diffuse reflective sensing",
      "Adjustable sensing distance",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2020/05/18mmphotocellnc-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "18mm-photoelectric-sensor-220v-no",
    name: "18mm Photoelectric Sensor 220V NO",
    category: "Sensors & Switches",
    price: 1378,
    originalPrice: 1450,
    description:
      "18mm barrel photoelectric sensor with 220V AC supply and normally open output for direct mains-powered detection applications.",
    features: [
      "18mm barrel diameter",
      "220V AC supply voltage",
      "Normally open (NO) output",
      "Diffuse reflective sensing",
      "Adjustable sensing distance",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2020/05/18mmphotocellno-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "sick-cdd-40n-photoelectric-sensor-18mm",
    name: "SICK CDD-40N Photoelectric Sensor 18mm",
    category: "Sensors & Switches",
    price: 2375,
    originalPrice: 2500,
    description:
      "SICK CDD-40N premium 18mm photoelectric sensor with high-precision optics for demanding industrial object detection.",
    features: [
      "18mm barrel form factor",
      "SICK brand German engineering",
      "High-precision optical sensing",
      "Long sensing range",
      "IP67 waterproof housing",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2021/11/CDD-40N-555x555.jpg",
    rating: 4.5,
  },

  // ==================== NEW PANEL & ACCESSORIES (automationcontrols.com.pk) ====================
  {
    id: "1-hole-electric-control-box-22mm",
    name: "1 Hole Electric Control Box 22mm (3pcs)",
    category: "Panel & Accessories",
    price: 1140,
    originalPrice: 1200,
    description:
      "Single-hole 22mm electric control box enclosure for mounting push buttons or indicator lights in standalone applications.",
    features: [
      "Single 22mm cutout hole",
      "Pack of 3 pieces",
      "Durable ABS plastic construction",
      "Wall or machine mount",
      "IP54 protection rating",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/10/b-2.jpg",
    rating: 4,
  },
  {
    id: "2-hole-electric-control-box-22mm",
    name: "2 Hole Electric Control Box 22mm (2pcs)",
    category: "Panel & Accessories",
    price: 1235,
    originalPrice: 1300,
    description:
      "Two-hole 22mm electric control box for mounting start/stop push button stations on machinery and equipment.",
    features: [
      "Two 22mm cutout holes",
      "Pack of 2 pieces",
      "Sturdy ABS plastic body",
      "Surface mount design",
      "IP54 protection rating",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/10/b-3.jpg",
    rating: 4,
  },
  {
    id: "4-hole-electric-control-box-22mm",
    name: "4 Hole Electric Control Box 22mm (2pcs)",
    category: "Panel & Accessories",
    price: 1615,
    originalPrice: 1700,
    description:
      "Four-hole 22mm electric control box for multi-function push button stations in industrial control applications.",
    features: [
      "Four 22mm cutout holes",
      "Pack of 2 pieces",
      "Heavy-duty ABS plastic",
      "Wall or machine mount",
      "IP54 protection rating",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/10/pp-1-555x555.jpg",
    rating: 4,
  },
  {
    id: "emergency-stop-push-button-la38-11zs-22mm",
    name: "Emergency Stop Push Button LA38-11ZS 22mm (5pcs)",
    category: "Panel & Accessories",
    price: 2090,
    originalPrice: 2200,
    description:
      "LA38-11ZS 22mm emergency stop push button with twist-to-release mechanism for critical safety applications in machinery.",
    features: [
      "22mm panel cutout",
      "Twist-to-release mushroom head",
      "Pack of 5 pieces",
      "1NO + 1NC contact block",
      "Red and yellow safety markings",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/09/l-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "22mm-green-push-button-la38-203",
    name: "22mm Green Push Button LA38/203 (5pcs)",
    category: "Panel & Accessories",
    price: 1520,
    originalPrice: 1600,
    description:
      "LA38/203 22mm green momentary push button for start and control functions in industrial panels and machinery.",
    features: [
      "22mm panel cutout",
      "Green color for start/run functions",
      "Pack of 5 pieces",
      "1NO contact block included",
      "Spring return momentary action",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/09/g1-2-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "electric-panel-fan-6-inch",
    name: "Electric Panel Fan 6 inch",
    category: "Panel & Accessories",
    price: 2375,
    originalPrice: 2500,
    description:
      "6 inch electric panel cooling fan for temperature management inside electrical enclosures and control cabinets.",
    features: [
      "6 inch blade diameter",
      "220V AC operation",
      "Ball bearing motor for long life",
      "Panel mount with filter option",
      "Effective heat dissipation",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/10/jk-555x522.jpg",
    rating: 4,
  },
  {
    id: "slotted-din-rail-iron-1m",
    name: "Slotted DIN Rail Iron 1m",
    category: "Panel & Accessories",
    price: 665,
    originalPrice: 700,
    description:
      "1 meter slotted iron DIN rail for heavy-duty mounting of circuit breakers, contactors, and other DIN rail equipment.",
    features: [
      "1 meter length",
      "35mm standard DIN rail profile",
      "Slotted iron construction",
      "Heavy-duty load capacity",
      "Compatible with all DIN rail devices",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/10/t-555x555.jpg",
    rating: 4,
  },
  {
    id: "digital-square-volt-ampere-meter",
    name: "Digital Square Volt & Ampere Meter",
    category: "Panel & Accessories",
    price: 855,
    originalPrice: 900,
    description:
      "Compact digital square panel meter displaying both voltage and ampere readings for real-time electrical monitoring.",
    features: [
      "Dual voltage and current display",
      "22mm square panel mount",
      "LED digital readout",
      "Wide measurement range",
      "Easy snap-in installation",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/09/r1-3-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "cob-63-push-button-rain-proof",
    name: "COB-63 Push Button Rain Proof",
    category: "Panel & Accessories",
    price: 1615,
    originalPrice: 1700,
    description:
      "COB-63 rain-proof push button pendant station for outdoor crane and hoist control in wet environments.",
    features: [
      "Rain-proof IP65 enclosure",
      "Push button pendant design",
      "Durable weather-resistant housing",
      "Suitable for crane and hoist control",
      "Easy cable entry glands",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/10/c1-1.jpg",
    rating: 4,
  },

  // ==================== NEW METERS & INSTRUMENTS (automationcontrols.com.pk) ====================
  {
    id: "d69-2058-multi-function-digital-meter-6-in-1",
    name: "D69-2058 Multi-function Digital Meter 6-in-1",
    category: "Meters & Instruments",
    price: 3800,
    originalPrice: 4000,
    description:
      "D69-2058 six-in-one digital panel meter measuring voltage, current, power, energy, frequency, and power factor simultaneously.",
    features: [
      "6-in-1 measurement functions",
      "Voltage, current, power, energy, frequency, PF",
      "Digital LED display",
      "DIN rail mountable",
      "Wide measurement range",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2021/10/d69.-555x555.jpg",
    rating: 5,
  },
  {
    id: "digital-clamp-multimeter",
    name: "Digital Clamp Multimeter",
    category: "Meters & Instruments",
    price: 1805,
    originalPrice: 1900,
    description:
      "Digital clamp multimeter for non-contact AC current measurement along with voltage, resistance, and continuity testing.",
    features: [
      "Non-contact AC current clamp",
      "Measures voltage, current, resistance",
      "Digital LCD display with backlight",
      "Auto-ranging for easy use",
      "Data hold function",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/09/m-1-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "digital-counter-relay-dh48j",
    name: "Digital Counter Relay DH48J",
    category: "Meters & Instruments",
    price: 1900,
    originalPrice: 2000,
    description:
      "DH48J digital counter relay with preset count and relay output for production counting and batch control applications.",
    features: [
      "Preset digital counter with relay output",
      "LED display for count value",
      "8-pin plug-in socket mount",
      "Multiple input signal types",
      "Adjustable preset count value",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/10/1-3-555x555.jpg",
    rating: 4.5,
  },

  // ==================== NEW PROTECTION DEVICES (automationcontrols.com.pk) ====================
  {
    id: "phase-sequence-voltage-monitor-gkrc-02fa",
    name: "Phase Sequence Voltage Monitor GKRC-02FA",
    category: "Protection Devices",
    price: 6175,
    originalPrice: 6500,
    description:
      "GKRC-02FA phase sequence and voltage monitoring relay protecting three-phase equipment from phase loss, reversal, and voltage imbalance.",
    features: [
      "Phase sequence and voltage monitoring",
      "Phase loss and reversal protection",
      "Adjustable voltage thresholds",
      "LED status indication",
      "DIN rail mountable",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/07/gkrc-02fa-555x555.jpg",
    badge: "New",
    rating: 5,
  },
  {
    id: "omron-floatless-level-switch-61f-gp",
    name: "Omron Floatless Level Switch 61F-GP",
    category: "Protection Devices",
    price: 2660,
    originalPrice: 2800,
    description:
      "Omron 61F-GP floatless level controller for automatic water tank level monitoring and pump control without mechanical floats.",
    features: [
      "Floatless electrode-based sensing",
      "Omron brand Japanese quality",
      "Automatic pump control output",
      "8-pin plug-in base",
      "Adjustable sensitivity settings",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/10/f1-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "danfoss-pressure-switch-kp35",
    name: "Danfoss Pressure Switch KP35",
    category: "Protection Devices",
    price: 5320,
    originalPrice: 5600,
    description:
      "Danfoss KP35 pressure switch for automatic compressor control and pressure regulation in refrigeration and air systems.",
    features: [
      "Danfoss brand Danish engineering",
      "Adjustable cut-in and cut-out pressure",
      "SPDT contact output",
      "Suitable for refrigeration and HVAC",
      "IP44 enclosure protection",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/07/d1-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "4pole-63a-changeover-breaker-switch",
    name: "4 Pole 63A Changeover Breaker Switch",
    category: "Protection Devices",
    price: 2850,
    originalPrice: 3000,
    description:
      "4 pole 63A manual changeover breaker switch for safe switching between mains and generator in three-phase installations.",
    features: [
      "63A rated current",
      "4 pole configuration",
      "Manual changeover operation",
      "DIN rail mountable",
      "Prevents parallel source connection",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2020/04/co-4-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "4pole-63a-ats-automatic-transfer-switch",
    name: "4 Pole 63A ATS Automatic Transfer Switch",
    category: "Protection Devices",
    price: 12350,
    originalPrice: 13000,
    description:
      "4 pole 63A automatic transfer switch for seamless power switching between mains and generator without manual intervention.",
    features: [
      "Automatic mains-generator switchover",
      "63A rated current capacity",
      "4 pole configuration",
      "Built-in time delay for stability",
      "DIN rail mountable design",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2020/10/toq3-6341-555x555.jpg",
    rating: 4.5,
  },

  // ==================== NEW PNEUMATIC (automationcontrols.com.pk) ====================
  {
    id: "pneumatic-cylinder-mal-25x50",
    name: "Pneumatic Cylinder MAL 25x50",
    category: "Pneumatic",
    price: 2993,
    originalPrice: 3150,
    description:
      "MAL series 25mm bore x 50mm stroke mini pneumatic cylinder for compact actuation in automation and packaging machinery.",
    features: [
      "25mm bore diameter",
      "50mm stroke length",
      "MAL mini aluminium series",
      "Double-acting operation",
      "Magnetic piston for sensor compatibility",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/10/h1-555x555.jpg",
    rating: 4,
  },
  {
    id: "pneumatic-cylinder-mal-25x100",
    name: "Pneumatic Cylinder MAL 25x100",
    category: "Pneumatic",
    price: 3278,
    originalPrice: 3450,
    description:
      "MAL series 25mm bore x 100mm stroke mini pneumatic cylinder for extended reach actuation in industrial automation.",
    features: [
      "25mm bore diameter",
      "100mm stroke length",
      "MAL mini aluminium series",
      "Double-acting operation",
      "Magnetic piston for position sensing",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/10/hh-555x555.jpg",
    rating: 4,
  },

  // ==================== NEW CABLES & WIRES (automationcontrols.com.pk) ====================
  {
    id: "3m-scotch-23-rubber-splicing-tape",
    name: "3M Scotch 23 Rubber Splicing Tape",
    category: "Cables & Wires",
    price: 903,
    originalPrice: 950,
    description:
      "3M Scotch 23 self-fusing rubber splicing tape for high-voltage cable insulation, splicing, and moisture sealing.",
    features: [
      "Self-fusing rubber construction",
      "3M Scotch brand premium quality",
      "Rated for high-voltage insulation",
      "Moisture and weather resistant",
      "Conforms to irregular surfaces",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/06/11.jpg",
    rating: 4.5,
  },
  {
    id: "slotted-cable-duct-25x25mm-grey",
    name: "Slotted Cable Duct 25x25mm Grey",
    category: "Cables & Wires",
    price: 1805,
    originalPrice: 1900,
    description:
      "25x25mm grey slotted cable duct for organized wire routing and cable management inside electrical panels.",
    features: [
      "25x25mm cross-section",
      "Grey PVC construction",
      "Slotted sides for easy cable entry",
      "Snap-on cover lid",
      "Standard 2m length",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/07/2-4.jpg",
    rating: 4,
  },
  {
    id: "slotted-cable-duct-40x40mm-grey",
    name: "Slotted Cable Duct 40x40mm Grey",
    category: "Cables & Wires",
    price: 2280,
    originalPrice: 2400,
    description:
      "40x40mm grey slotted cable duct for larger wire bundles and organized cable management in control panels.",
    features: [
      "40x40mm cross-section",
      "Grey PVC construction",
      "Wide slots for thick cable bundles",
      "Snap-on cover lid",
      "Standard 2m length",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2019/07/1-5.jpg",
    rating: 4,
  },

  // ==================== NEW TOOLS & HARDWARE (automationcontrols.com.pk) ====================
  {
    id: "xinimin-combination-plier-8-inch",
    name: "XINIMIN Combination Plier 8\" (2pcs)",
    category: "Tools & Hardware",
    price: 1045,
    originalPrice: 1100,
    description:
      "XINIMIN 8 inch combination plier set for gripping, cutting, and bending wires in electrical installation work.",
    features: [
      "8 inch combination plier",
      "Pack of 2 pieces",
      "Drop-forged steel construction",
      "Insulated comfort grip handles",
      "Wire cutting and gripping jaws",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2020/09/plass-555x555.jpg",
    rating: 4,
  },
  {
    id: "xinimin-plier-nose-cutter-set",
    name: "XINIMIN Plier+Nose+Cutter Set (3pcs)",
    category: "Tools & Hardware",
    price: 1615,
    originalPrice: 1700,
    description:
      "XINIMIN three-piece plier set including combination plier, long nose plier, and side cutter for complete electrical toolkit.",
    features: [
      "3-piece tool set",
      "Combination plier, long nose, side cutter",
      "Drop-forged steel construction",
      "Insulated comfort grip handles",
      "Essential electrician toolkit",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2020/09/all.jpg",
    rating: 4,
  },

  // ==================== NEW POWER SUPPLIES (automationcontrols.com.pk) ====================
  {
    id: "precision-potentiometer-10k-ohm-3590s",
    name: "Precision Potentiometer 10K ohm 3590S",
    category: "Power Supplies",
    price: 855,
    originalPrice: 900,
    description:
      "3590S series 10-turn precision wire-wound potentiometer rated at 10K ohm for accurate speed control and signal adjustment.",
    features: [
      "10K ohm resistance value",
      "10-turn precision adjustment",
      "3590S wire-wound series",
      "High linearity and accuracy",
      "Panel mount with locking nut",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2020/04/10K-555x555.jpg",
    rating: 4.5,
  },
  {
    id: "precision-potentiometer-5k-ohm-3590s",
    name: "Precision Potentiometer 5K ohm 3590S",
    category: "Power Supplies",
    price: 855,
    originalPrice: 900,
    description:
      "3590S series 10-turn precision wire-wound potentiometer rated at 5K ohm for fine-tuning speed drives and control circuits.",
    features: [
      "5K ohm resistance value",
      "10-turn precision adjustment",
      "3590S wire-wound series",
      "High linearity and accuracy",
      "Panel mount with locking nut",
    ],
    image:
      "https://www.automationcontrols.com.pk/wp-content/uploads/2020/04/5k-555x555.jpg",
    rating: 4.5,
  },
];
