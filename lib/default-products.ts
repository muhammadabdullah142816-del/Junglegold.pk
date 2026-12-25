import type { Product } from "@/types/database";

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: "prod-multi-125g",
    title: "Wild Forest Multi-Flower Honey — 125g",
    description:
      "100% pure raw wild forest honey in compact 125g jar. Rich in live bee pollen and natural active enzymes from Margalla & Skardu blossoms.",
    images: [
      "https://jaqvvehsroxfvdavqdvy.supabase.co/storage/v1/object/public/product-images/product-1787175084414-te5v48.jpg",
      "https://jaqvvehsroxfvdavqdvy.supabase.co/storage/v1/object/public/product-images/product-1787175096212-0gm1wj.jpg",
      "https://jaqvvehsroxfvdavqdvy.supabase.co/storage/v1/object/public/product-images/product-1787175125769-jfukvs.jpg",
      "/products.jpg",
    ],
    variants: [{ id: "var-125g", size: "125g", price: 400, in_stock: true }],
    created_at: "2026-08-18T17:04:15.577Z",
  },
  {
    id: "prod-multi-250g",
    title: "Wild Forest Multi-Flower Honey — 250g",
    description:
      "100% pure raw wild forest honey in classic 250g jar. Cold-extracted, unfiltered organic sweetness for daily wellness and immunity.",
    images: [
      "https://jaqvvehsroxfvdavqdvy.supabase.co/storage/v1/object/public/product-images/product-1787177451524-njyy1h.jpg",
      "https://jaqvvehsroxfvdavqdvy.supabase.co/storage/v1/object/public/product-images/product-1787177495450-xhe9za.jpg",
      "https://jaqvvehsroxfvdavqdvy.supabase.co/storage/v1/object/public/product-images/product-1787177511056-00xbsh.jpg",
      "/products.jpg",
    ],
    variants: [{ id: "var-250g", size: "250g", price: 700, in_stock: true }],
    created_at: "2026-08-19T22:12:05.066Z",
  },
  {
    id: "prod-multi-500g",
    title: "Wild Forest Multi-Flower Honey — 500g",
    description:
      "100% pure raw wild forest honey in family 500g jar. Unpasteurized and packed with authentic floral aroma and active antioxidants.",
    images: [
      "https://jaqvvehsroxfvdavqdvy.supabase.co/storage/v1/object/public/product-images/product-1787206276027-xml245.jpg",
      "https://jaqvvehsroxfvdavqdvy.supabase.co/storage/v1/object/public/product-images/product-1787206301359-ldibuu.jpg",
      "https://jaqvvehsroxfvdavqdvy.supabase.co/storage/v1/object/public/product-images/product-1787206343781-g1fkj.jpg",
      "/products.jpg",
    ],
    variants: [{ id: "var-500g", size: "500g", price: 1400, in_stock: true }],
    created_at: "2026-08-20T06:13:04.045Z",
  },
  {
    id: "prod-multi-1kg",
    title: "Wild Forest Multi-Flower Honey — 1kg",
    description:
      "100% pure raw wild forest honey in premium 1kg bulk jar (Best Value). Untreated, unheated honey harvested straight from wild hives.",
    images: [
      "https://jaqvvehsroxfvdavqdvy.supabase.co/storage/v1/object/public/product-images/product-1787207453493-aunrlq.jpg",
      "https://jaqvvehsroxfvdavqdvy.supabase.co/storage/v1/object/public/product-images/product-1787207475938-err98.jpg",
      "https://jaqvvehsroxfvdavqdvy.supabase.co/storage/v1/object/public/product-images/product-1787207489705-wgjyva.jpg",
      "/products.jpg",
    ],
    variants: [{ id: "var-1kg", size: "1kg", price: 2800, in_stock: true }],
    created_at: "2026-08-20T06:33:38.512Z",
  },
];
