/**
 * 2026/2027 Leopards Courier Shipping & Delivery Cost Calculator (Pakistan)
 * Official rate matrix, volumetric & actual weight calculations,
 * and comprehensive Pakistan city-to-zone routing.
 */

export type ServiceType = "economy" | "express";
export type ZoneKey = "same_city" | "same_province" | "cross_province" | "remote";
export type ZoneCode = "Zone A" | "Zone B" | "Zone C" | "Zone D";

export interface ZoneInfo {
  zoneKey: ZoneKey;
  zoneCode: ZoneCode;
  zoneDescription: string;
}

export interface LeopardsRateTier {
  base: number;
  extra: number;
  days: string;
  label: string;
}

export const LEOPARDS_RATES: Record<ServiceType, Record<ZoneKey, LeopardsRateTier>> = {
  economy: {
    same_city: {
      base: 120,
      extra: 40,
      days: "3–5 Business Days",
      label: "Economy (Same City)",
    },
    same_province: {
      base: 200,
      extra: 60,
      days: "3–5 Business Days",
      label: "Economy (Intra-Province)",
    },
    cross_province: {
      base: 280,
      extra: 80,
      days: "3–5 Business Days",
      label: "Economy (Cross-Province)",
    },
    remote: {
      base: 400,
      extra: 120,
      days: "4–6 Business Days",
      label: "Economy (Remote Area)",
    },
  },
  express: {
    same_city: {
      base: 200,
      extra: 60,
      days: "1–2 Business Days",
      label: "Overnight Express (Same City)",
    },
    same_province: {
      base: 320,
      extra: 90,
      days: "1–2 Business Days",
      label: "Overnight Express (Intra-Province)",
    },
    cross_province: {
      base: 450,
      extra: 110,
      days: "1–2 Business Days",
      label: "Overnight Express (Cross-Province)",
    },
    remote: {
      base: 600,
      extra: 150,
      days: "2–3 Business Days",
      label: "Overnight Express (Remote Area)",
    },
  },
};

/** Default dispatch hub for Jungle Gold */
export const DEFAULT_ORIGIN_CITY = "Gujrat";
export const DEFAULT_ORIGIN_PROVINCE = "Punjab";

export interface CityData {
  name: string;
  province: "Punjab" | "Sindh" | "KPK" | "Balochistan" | "Islamabad" | "AJK" | "Gilgit-Baltistan";
  isRemote?: boolean;
}

/** Curated top major hubs for the Quick Select row (kept compact and neat) */
export const TOP_QUICK_CITIES = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Gujrat",
] as const;

/** Complete, exhaustive database of all Pakistani cities & regional towns across all provinces */
export const PAKISTAN_CITIES: CityData[] = [
  // ─── Federal Capital ──────────────────────────────────────────
  { name: "Islamabad", province: "Islamabad" },

  // ─── Punjab (Major Cities & Districts) ────────────────────────
  { name: "Ahmedpur East", province: "Punjab" },
  { name: "Alipur", province: "Punjab" },
  { name: "Arifwala", province: "Punjab" },
  { name: "Attock", province: "Punjab" },
  { name: "Bahawalnagar", province: "Punjab" },
  { name: "Bahawalpur", province: "Punjab" },
  { name: "Bhakkar", province: "Punjab" },
  { name: "Bhalwal", province: "Punjab" },
  { name: "Burewala", province: "Punjab" },
  { name: "Chakwal", province: "Punjab" },
  { name: "Chichawatni", province: "Punjab" },
  { name: "Chiniot", province: "Punjab" },
  { name: "Chishtian", province: "Punjab" },
  { name: "Choa Saidan Shah", province: "Punjab" },
  { name: "Chunian", province: "Punjab" },
  { name: "Daska", province: "Punjab" },
  { name: "Depalpur", province: "Punjab" },
  { name: "Dera Ghazi Khan", province: "Punjab" },
  { name: "Dina", province: "Punjab" },
  { name: "Dinga", province: "Punjab" },
  { name: "Faisalabad", province: "Punjab" },
  { name: "Fateh Jang", province: "Punjab" },
  { name: "Fazilpur", province: "Punjab" },
  { name: "Gojra", province: "Punjab" },
  { name: "Gujar Khan", province: "Punjab" },
  { name: "Gujranwala", province: "Punjab" },
  { name: "Gujrat", province: "Punjab" },
  { name: "Hafizabad", province: "Punjab" },
  { name: "Haroonabad", province: "Punjab" },
  { name: "Hasilpur", province: "Punjab" },
  { name: "Hasan Abdal", province: "Punjab" },
  { name: "Haveli Lakha", province: "Punjab" },
  { name: "Hazro", province: "Punjab" },
  { name: "Jahanian", province: "Punjab" },
  { name: "Jalalpur Jattan", province: "Punjab" },
  { name: "Jampur", province: "Punjab" },
  { name: "Jaranwala", province: "Punjab" },
  { name: "Jauharabad", province: "Punjab" },
  { name: "Jhang", province: "Punjab" },
  { name: "Jhelum", province: "Punjab" },
  { name: "Kabirwala", province: "Punjab" },
  { name: "Kahror Pakka", province: "Punjab" },
  { name: "Kamalia", province: "Punjab" },
  { name: "Kamoke", province: "Punjab" },
  { name: "Kasur", province: "Punjab" },
  { name: "Khanewal", province: "Punjab" },
  { name: "Khanpur", province: "Punjab" },
  { name: "Kharian", province: "Punjab" },
  { name: "Khushab", province: "Punjab" },
  { name: "Kot Addu", province: "Punjab" },
  { name: "Kot Radha Kishan", province: "Punjab" },
  { name: "Lahore", province: "Punjab" },
  { name: "Lalamusa", province: "Punjab" },
  { name: "Layyah", province: "Punjab" },
  { name: "Liaquatpur", province: "Punjab" },
  { name: "Lodhran", province: "Punjab" },
  { name: "Mailsi", province: "Punjab" },
  { name: "Malakwal", province: "Punjab" },
  { name: "Mandi Bahauddin", province: "Punjab" },
  { name: "Mian Channu", province: "Punjab" },
  { name: "Mianwali", province: "Punjab" },
  { name: "Multan", province: "Punjab" },
  { name: "Muridke", province: "Punjab" },
  { name: "Murree", province: "Punjab" },
  { name: "Muzaffargarh", province: "Punjab" },
  { name: "Nankana Sahib", province: "Punjab" },
  { name: "Narowal", province: "Punjab" },
  { name: "Okara", province: "Punjab" },
  { name: "Pakpattan", province: "Punjab" },
  { name: "Pasrur", province: "Punjab" },
  { name: "Pattoki", province: "Punjab" },
  { name: "Pindi Bhattian", province: "Punjab" },
  { name: "Pind Dadan Khan", province: "Punjab" },
  { name: "Pir Mahal", province: "Punjab" },
  { name: "Rahim Yar Khan", province: "Punjab" },
  { name: "Raiwind", province: "Punjab" },
  { name: "Rajanpur", province: "Punjab" },
  { name: "Rawalpindi", province: "Punjab" },
  { name: "Renala Khurd", province: "Punjab" },
  { name: "Sadiqabad", province: "Punjab" },
  { name: "Sahiwal", province: "Punjab" },
  { name: "Sambrial", province: "Punjab" },
  { name: "Samundri", province: "Punjab" },
  { name: "Sangla Hill", province: "Punjab" },
  { name: "Sarai Alamgir", province: "Punjab" },
  { name: "Sargodha", province: "Punjab" },
  { name: "Shahkot", province: "Punjab" },
  { name: "Shakargarh", province: "Punjab" },
  { name: "Sheikhupura", province: "Punjab" },
  { name: "Shorkot", province: "Punjab" },
  { name: "Shujabad", province: "Punjab" },
  { name: "Sialkot", province: "Punjab" },
  { name: "Talagang", province: "Punjab" },
  { name: "Taunsa", province: "Punjab" },
  { name: "Taxila", province: "Punjab" },
  { name: "Toba Tek Singh", province: "Punjab" },
  { name: "Vehari", province: "Punjab" },
  { name: "Wah Cantt", province: "Punjab" },
  { name: "Wazirabad", province: "Punjab" },
  { name: "Yazman", province: "Punjab" },

  // ─── Sindh ────────────────────────────────────────────────────
  { name: "Badin", province: "Sindh" },
  { name: "Dadu", province: "Sindh" },
  { name: "Daharki", province: "Sindh" },
  { name: "Digri", province: "Sindh" },
  { name: "Gambat", province: "Sindh" },
  { name: "Ghotki", province: "Sindh" },
  { name: "Hala", province: "Sindh" },
  { name: "Hyderabad", province: "Sindh" },
  { name: "Jacobabad", province: "Sindh" },
  { name: "Jamshoro", province: "Sindh" },
  { name: "Kandhkot", province: "Sindh" },
  { name: "Kandiaro", province: "Sindh" },
  { name: "Karachi", province: "Sindh" },
  { name: "Kashmore", province: "Sindh" },
  { name: "Khairpur", province: "Sindh" },
  { name: "Kotri", province: "Sindh" },
  { name: "Larkana", province: "Sindh" },
  { name: "Matiari", province: "Sindh" },
  { name: "Mehar", province: "Sindh" },
  { name: "Mirpur Khas", province: "Sindh" },
  { name: "Mirpur Mathelo", province: "Sindh" },
  { name: "Mithi", province: "Sindh" },
  { name: "Moro", province: "Sindh" },
  { name: "Nasirabad", province: "Sindh" },
  { name: "Naushahro Feroze", province: "Sindh" },
  { name: "Nawabshah", province: "Sindh" },
  { name: "Pano Akil", province: "Sindh" },
  { name: "Ranipur", province: "Sindh" },
  { name: "Ratodero", province: "Sindh" },
  { name: "Rohri", province: "Sindh" },
  { name: "Sanghar", province: "Sindh" },
  { name: "Sehwan Sharif", province: "Sindh" },
  { name: "Shahdadkot", province: "Sindh" },
  { name: "Shahdadpur", province: "Sindh" },
  { name: "Shikarpur", province: "Sindh" },
  { name: "Sukkur", province: "Sindh" },
  { name: "Tando Adam", province: "Sindh" },
  { name: "Tando Allahyar", province: "Sindh" },
  { name: "Tando Muhammad Khan", province: "Sindh" },
  { name: "Thari Mirwah", province: "Sindh" },
  { name: "Thatta", province: "Sindh" },
  { name: "Ubauro", province: "Sindh" },
  { name: "Umerkot", province: "Sindh" },

  // ─── Khyber Pakhtunkhwa (KPK) ─────────────────────────────────
  { name: "Abbottabad", province: "KPK" },
  { name: "Bannu", province: "KPK" },
  { name: "Batkhela", province: "KPK" },
  { name: "Battagram", province: "KPK", isRemote: true },
  { name: "Besham", province: "KPK", isRemote: true },
  { name: "Charsadda", province: "KPK" },
  { name: "Chitral", province: "KPK", isRemote: true },
  { name: "Dargai", province: "KPK" },
  { name: "Dera Ismail Khan", province: "KPK" },
  { name: "Dir", province: "KPK", isRemote: true },
  { name: "Hangu", province: "KPK" },
  { name: "Haripur", province: "KPK" },
  { name: "Havelian", province: "KPK" },
  { name: "Jamrud", province: "KPK" },
  { name: "Kaghan", province: "KPK", isRemote: true },
  { name: "Kalam", province: "KPK", isRemote: true },
  { name: "Karak", province: "KPK" },
  { name: "Kohat", province: "KPK" },
  { name: "Kohistan", province: "KPK", isRemote: true },
  { name: "Kulachi", province: "KPK" },
  { name: "Lakki Marwat", province: "KPK" },
  { name: "Landi Kotal", province: "KPK" },
  { name: "Malakand", province: "KPK" },
  { name: "Mansehra", province: "KPK" },
  { name: "Mardan", province: "KPK" },
  { name: "Mingora", province: "KPK", isRemote: true },
  { name: "Naran", province: "KPK", isRemote: true },
  { name: "Nowshera", province: "KPK" },
  { name: "Pabbi", province: "KPK" },
  { name: "Parachinar", province: "KPK", isRemote: true },
  { name: "Peshawar", province: "KPK" },
  { name: "Risalpur", province: "KPK" },
  { name: "Saidu Sharif", province: "KPK", isRemote: true },
  { name: "Shabqadar", province: "KPK" },
  { name: "Shangla", province: "KPK", isRemote: true },
  { name: "Swabi", province: "KPK" },
  { name: "Swat", province: "KPK", isRemote: true },
  { name: "Takht-i-Bahi", province: "KPK" },
  { name: "Tank", province: "KPK" },
  { name: "Timergara", province: "KPK", isRemote: true },
  { name: "Topi", province: "KPK" },
  { name: "Wana", province: "KPK", isRemote: true },

  // ─── Balochistan ──────────────────────────────────────────────
  { name: "Barkhan", province: "Balochistan", isRemote: true },
  { name: "Chaman", province: "Balochistan", isRemote: true },
  { name: "Dera Bugti", province: "Balochistan", isRemote: true },
  { name: "Gwadar", province: "Balochistan", isRemote: true },
  { name: "Harnai", province: "Balochistan", isRemote: true },
  { name: "Hub", province: "Balochistan" },
  { name: "Jaffarabad", province: "Balochistan", isRemote: true },
  { name: "Kalat", province: "Balochistan", isRemote: true },
  { name: "Kharan", province: "Balochistan", isRemote: true },
  { name: "Khuzdar", province: "Balochistan", isRemote: true },
  { name: "Kohlu", province: "Balochistan", isRemote: true },
  { name: "Loralai", province: "Balochistan", isRemote: true },
  { name: "Mastung", province: "Balochistan", isRemote: true },
  { name: "Nushki", province: "Balochistan", isRemote: true },
  { name: "Ormara", province: "Balochistan", isRemote: true },
  { name: "Panjgur", province: "Balochistan", isRemote: true },
  { name: "Pasni", province: "Balochistan", isRemote: true },
  { name: "Pishin", province: "Balochistan" },
  { name: "Qila Abdullah", province: "Balochistan", isRemote: true },
  { name: "Qila Saifullah", province: "Balochistan", isRemote: true },
  { name: "Quetta", province: "Balochistan" },
  { name: "Sibi", province: "Balochistan", isRemote: true },
  { name: "Sui", province: "Balochistan", isRemote: true },
  { name: "Turbat", province: "Balochistan", isRemote: true },
  { name: "Usta Muhammad", province: "Balochistan", isRemote: true },
  { name: "Zhob", province: "Balochistan", isRemote: true },
  { name: "Ziarat", province: "Balochistan", isRemote: true },

  // ─── Azad Jammu & Kashmir (AJK) ──────────────────────────────
  { name: "Athmuqam (Neelum)", province: "AJK", isRemote: true },
  { name: "Bagh", province: "AJK", isRemote: true },
  { name: "Bhimber", province: "AJK", isRemote: true },
  { name: "Hajira", province: "AJK", isRemote: true },
  { name: "Hattian Bala", province: "AJK", isRemote: true },
  { name: "Haveli", province: "AJK", isRemote: true },
  { name: "Kotli", province: "AJK", isRemote: true },
  { name: "Mirpur (AJK)", province: "AJK", isRemote: true },
  { name: "Muzaffarabad", province: "AJK", isRemote: true },
  { name: "Pallandri", province: "AJK", isRemote: true },
  { name: "Rawalakot", province: "AJK", isRemote: true },
  { name: "Sehnsa", province: "AJK", isRemote: true },
  { name: "Sharda", province: "AJK", isRemote: true },

  // ─── Gilgit-Baltistan (GB) ────────────────────────────────────
  { name: "Aliabad (Hunza)", province: "Gilgit-Baltistan", isRemote: true },
  { name: "Astore", province: "Gilgit-Baltistan", isRemote: true },
  { name: "Chilas", province: "Gilgit-Baltistan", isRemote: true },
  { name: "Danyor", province: "Gilgit-Baltistan", isRemote: true },
  { name: "Ghanche", province: "Gilgit-Baltistan", isRemote: true },
  { name: "Ghizer", province: "Gilgit-Baltistan", isRemote: true },
  { name: "Gilgit", province: "Gilgit-Baltistan", isRemote: true },
  { name: "Hunza", province: "Gilgit-Baltistan", isRemote: true },
  { name: "Khaplu", province: "Gilgit-Baltistan", isRemote: true },
  { name: "Nagar", province: "Gilgit-Baltistan", isRemote: true },
  { name: "Shigar", province: "Gilgit-Baltistan", isRemote: true },
  { name: "Skardu", province: "Gilgit-Baltistan", isRemote: true },
  { name: "Yasin", province: "Gilgit-Baltistan", isRemote: true },
];

/**
 * Determine zone based on destination city and origin city
 */
export function getDestinationZone(
  destinationCity: string,
  originCity = DEFAULT_ORIGIN_CITY
): ZoneInfo {
  const normDest = (destinationCity || "").trim().toLowerCase();
  const normOrigin = (originCity || "").trim().toLowerCase();

  // Zone A: Same City (Local Hub)
  if (normDest && normDest === normOrigin) {
    return {
      zoneKey: "same_city",
      zoneCode: "Zone A",
      zoneDescription: "Same City (Local Hub)",
    };
  }

  // Look up in database
  const matched = PAKISTAN_CITIES.find(
    (c) => c.name.toLowerCase() === normDest || normDest.includes(c.name.toLowerCase())
  );

  // Zone D: Remote Areas (KPK High Altitude, Interior Balochistan, GB, AJK)
  if (matched?.isRemote || matched?.province === "AJK" || matched?.province === "Gilgit-Baltistan") {
    return {
      zoneKey: "remote",
      zoneCode: "Zone D",
      zoneDescription: "Remote Areas (GB, AJK, Interior)",
    };
  }

  // Zone B: Same Province (Intra-Province: Punjab or ICT)
  if (matched && (matched.province === "Punjab" || matched.province === "Islamabad")) {
    return {
      zoneKey: "same_province",
      zoneCode: "Zone B",
      zoneDescription: "Same Province (Intra-Province)",
    };
  }

  // Zone C: Cross Province (Inter-Province, e.g. LHR/Gujrat to Karachi, Quetta, Peshawar)
  return {
    zoneKey: "cross_province",
    zoneCode: "Zone C",
    zoneDescription: "Cross Province (Inter-Province)",
  };
}

/**
 * Honey Jar specifications: Actual Weight (Honey + Glass Jar + Packaging) & Package Dimensions (L x W x H in cm)
 */
export interface ProductPackageSpecs {
  actualWeightKg: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
}

export const JAR_SPECS: Record<string, ProductPackageSpecs> = {
  "125g": {
    actualWeightKg: 0.25,
    lengthCm: 8,
    widthCm: 8,
    heightCm: 10,
  },
  "250g": {
    actualWeightKg: 0.45,
    lengthCm: 9,
    widthCm: 9,
    heightCm: 12,
  },
  "500g": {
    actualWeightKg: 0.8,
    lengthCm: 11,
    widthCm: 11,
    heightCm: 14,
  },
  "1kg": {
    actualWeightKg: 1.45,
    lengthCm: 14,
    widthCm: 14,
    heightCm: 18,
  },
};

/**
 * Fallback parser for arbitrary jar size strings
 */
export function getSpecsForSize(sizeString?: string): ProductPackageSpecs {
  if (!sizeString) return JAR_SPECS["500g"];
  const s = sizeString.toLowerCase();

  if (s.includes("125")) return JAR_SPECS["125g"];
  if (s.includes("250")) return JAR_SPECS["250g"];
  if (s.includes("500") || s.includes("200ml")) return JAR_SPECS["500g"];
  if (s.includes("1kg") || s.includes("1000g") || s.includes("720ml")) return JAR_SPECS["1kg"];

  return JAR_SPECS["500g"];
}

export interface ShippingParams {
  originCity?: string;
  destinationCity: string;
  actualWeightKg: number;
  lengthCm?: number;
  widthCm?: number;
  heightCm?: number;
  quantity: number;
  serviceType: ServiceType;
  isCOD: boolean;
  productPricePKR: number;
}

export interface ShippingCalculationResult {
  originCity: string;
  destinationCity: string;
  zone: ZoneInfo;
  serviceType: ServiceType;
  serviceLabel: string;
  estimatedDays: string;
  singleActualWeightKg: number;
  singleVolumetricWeightKg: number;
  singleBillableWeightKg: number;
  totalWeightKg: number;
  chargeableWeightKg: number;
  extraWeightKg: number;
  baseRate: number;
  extraRatePerKg: number;
  shippingCharge: number;
  subtotal: number;
  isCOD: boolean;
  codFee: number;
  grandTotal: number;
}

/**
 * Calculates dynamic Leopards Courier shipping, volumetric weight,
 * extra weight, and COD surcharges according to the 2026/2027 Pakistan rate matrix.
 */
export function calculateLeopardsShipping(params: ShippingParams): ShippingCalculationResult {
  const {
    originCity = DEFAULT_ORIGIN_CITY,
    destinationCity,
    actualWeightKg,
    lengthCm = 0,
    widthCm = 0,
    heightCm = 0,
    quantity = 1,
    serviceType = "economy",
    isCOD = true,
    productPricePKR,
  } = params;

  const validQty = Math.max(1, quantity);

  // 1. Calculate Volumetric vs Actual Weight
  // Volumetric formula: (Length × Width × Height) / 5000
  const volumetricWeight =
    lengthCm > 0 && widthCm > 0 && heightCm > 0
      ? (lengthCm * widthCm * heightCm) / 5000
      : 0;

  const singleBillableWeight = Math.max(actualWeightKg, volumetricWeight);
  const totalWeight = singleBillableWeight * validQty;

  // Minimum chargeable weight is 1.0 kg
  const chargeableWeight = Math.max(1.0, totalWeight);

  // 2. Determine Zone Strategy
  const zone = getDestinationZone(destinationCity, originCity);

  // 3. Rate Calculation from 2026/2027 Matrix
  const tariff = LEOPARDS_RATES[serviceType][zone.zoneKey];
  const baseRate = tariff.base;
  const extraWeight = Math.max(0, chargeableWeight - 1.0);
  const roundedExtraKg = Math.ceil(extraWeight);
  const extraCharge = roundedExtraKg * tariff.extra;
  const shippingCharge = baseRate + extraCharge;

  // 4. COD Surcharge: 1.0% of total product purchase value, minimum PKR 50
  const subtotal = productPricePKR * validQty;
  const codFee = isCOD ? Math.max(50, Math.round(subtotal * 0.01)) : 0;

  // 5. Total Order Value
  const grandTotal = subtotal + shippingCharge + codFee;

  return {
    originCity,
    destinationCity,
    zone,
    serviceType,
    serviceLabel: tariff.label,
    estimatedDays: tariff.days,
    singleActualWeightKg: actualWeightKg,
    singleVolumetricWeightKg: Number(volumetricWeight.toFixed(3)),
    singleBillableWeightKg: Number(singleBillableWeight.toFixed(3)),
    totalWeightKg: Number(totalWeight.toFixed(2)),
    chargeableWeightKg: Number(chargeableWeight.toFixed(2)),
    extraWeightKg: roundedExtraKg,
    baseRate,
    extraRatePerKg: tariff.extra,
    shippingCharge,
    subtotal,
    isCOD,
    codFee,
    grandTotal,
  };
}

export interface MultiItemCartItem {
  id: string;
  title: string;
  size: string;
  quantity: number;
  price: number;
}

export interface MultiItemShippingParams {
  originCity?: string;
  destinationCity: string;
  items: MultiItemCartItem[];
  serviceType: ServiceType;
  isCOD: boolean;
}

/**
 * Calculates Leopards shipping across an entire cart of items
 */
export function calculateCartLeopardsShipping(params: MultiItemShippingParams) {
  const {
    originCity = DEFAULT_ORIGIN_CITY,
    destinationCity,
    items,
    serviceType,
    isCOD,
  } = params;

  let totalActualWeight = 0;
  let totalVolumetricWeight = 0;
  let itemsSubtotal = 0;

  for (const item of items) {
    const specs = getSpecsForSize(item.size);
    const vol = (specs.lengthCm * specs.widthCm * specs.heightCm) / 5000;
    totalActualWeight += specs.actualWeightKg * item.quantity;
    totalVolumetricWeight += vol * item.quantity;
    itemsSubtotal += item.price * item.quantity;
  }

  const billableWeight = Math.max(totalActualWeight, totalVolumetricWeight);
  const chargeableWeight = Math.max(1.0, billableWeight);
  const zone = getDestinationZone(destinationCity, originCity);
  const tariff = LEOPARDS_RATES[serviceType][zone.zoneKey];
  const baseRate = tariff.base;
  const extraWeight = Math.max(0, chargeableWeight - 1.0);
  const roundedExtraKg = Math.ceil(extraWeight);
  const shippingCharge = items.length === 0 ? 0 : baseRate + roundedExtraKg * tariff.extra;
  const codFee = isCOD && items.length > 0 ? Math.max(50, Math.round(itemsSubtotal * 0.01)) : 0;
  const grandTotal = itemsSubtotal + shippingCharge + codFee;

  return {
    originCity,
    destinationCity,
    zone,
    serviceType,
    serviceLabel: tariff.label,
    estimatedDays: tariff.days,
    totalActualWeightKg: Number(totalActualWeight.toFixed(2)),
    totalVolumetricWeightKg: Number(totalVolumetricWeight.toFixed(2)),
    billableWeightKg: Number(billableWeight.toFixed(2)),
    chargeableWeightKg: Number(chargeableWeight.toFixed(2)),
    extraWeightKg: roundedExtraKg,
    baseRate,
    extraRatePerKg: tariff.extra,
    shippingCharge,
    itemsSubtotal,
    isCOD,
    codFee,
    grandTotal,
  };
}
