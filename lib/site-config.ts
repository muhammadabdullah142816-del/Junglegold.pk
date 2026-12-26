export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://junglegold-pk-three.vercel.app");

export const GTM_CONTAINER_ID = "GTM-NQL5F735";

export const BRAND_INFO = {
  name: "Jungle Gold",
  legalName: "Jungle Gold Honey Pakistan",
  parentOrganization: "Razzaq Pansar Store",
  foundingYear: "1995",
  city: "Gujrat",
  region: "Punjab",
  country: "PK",
  addressLine: "Gujrat, Punjab, Pakistan",
  phone: "+92-324-0917740",
  displayPhone: "0324-0917740",
  whatsappNumber: "923240917740",
  email: "junglegoldofficials@gmail.com",
  purityGuaranteePkr: 50000,
  socialLinks: [
    "https://facebook.com/junglegoldofficials",
    "https://instagram.com/junglegoldofficials",
    "https://tiktok.com/@junglegoldofficials",
    "https://youtube.com/@junglegoldofficials",
    "https://wa.me/923240917740",
  ],
  verifiedReviews: {
    ratingValue: "5.0",
    reviewCount: "3",
  },
} as const;

export const ACTIVE_HONEY_PRICES = [
  { size: "125g", price: 400, title: "Wild Forest Multi-Flower Honey — 125g" },
  { size: "250g", price: 700, title: "Wild Forest Multi-Flower Honey — 250g" },
  { size: "500g", price: 1400, title: "Wild Forest Multi-Flower Honey — 500g" },
  { size: "1kg", price: 2800, title: "Wild Forest Multi-Flower Honey — 1kg" },
] as const;

/**
 * Verified PCSIR Laboratories Complex, Lahore Test Report
 * Source: Uploaded official certificate (public/pcsir-lab-report.jpg)
 */
export const PCSIR_LAB_REPORT = {
  srNo: "PCSIR - LLC. 218454",
  reportNo: "ACRC/P&P/572/11/2021 (Batch Log 572 — Nov–Dec 2026)",
  docNumber: "LLC/QMFFM2 (Rev. # 00)",
  issueDate: "01.11.2026",
  customerName: "Jungle Gold Honey",
  requestRef: "Company Letter dated 18.11.2026",
  sampleDescription: "Honey (One Sample)",
  iloLog: "572 dated 18.11.2026",
  refCode: "PPA-132",
  methodUsed: "ASTM D 5576, D 638, D 792 adjusted to In House Developed Methods",
  testingPeriod: "19th November to 1st December, 2026",
  labName: "Pakistan Council of Scientific & Industrial Research (PCSIR) Laboratories Complex, Lahore",
  ministry: "Ministry of Science & Technology, Government of Pakistan",
  labAddress: "Ferozepur Road, Lahore 54600, Pakistan",
  results: {
    materialEvaluation: "Purity and composition analysis on provided sample",
    purityStatus: "Authentic, Pure Multi-Flower Honey Confirmed",
    moistureContentPercent: "17.2",
    sucroseContentPercent: "2.4",
    observationsNote: "Average of five observations",
    conclusion: "Certified Pure Wild Multi-Flower Honey.",
  },
  signatories: [
    "Dr. Saira Taj, PSO (Prepared by / Section Incharge)",
    "Dr. Muhammad Zia-ur-Rehman (Head of the Centre)",
    "Director General (Countersigned)",
  ],
  certificateImage: "/pcsir-lab-report.jpg",
} as const;
