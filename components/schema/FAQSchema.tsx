import React from "react";
import { SITE_URL, BRAND_INFO, PCSIR_LAB_REPORT } from "@/lib/site-config";

export default function FAQSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Where can I buy 100% pure raw wild multi-flower honey in Pakistan?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `You can order 100% pure, PCSIR lab-tested raw wild multi-flower honey directly from Jungle Gold at ${SITE_URL} or via WhatsApp at ${BRAND_INFO.phone}. We deliver across 120+ cities in Pakistan via Leopards Courier with Cash on Delivery (COD) and bank transfer options.`,
        },
      },
      {
        "@type": "Question",
        name: "What is the price of Jungle Gold pure raw honey in Pakistan?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Jungle Gold Wild Forest Multi-Flower Honey is available in four jar sizes: 125g for PKR 350, 250g for PKR 700, 500g for PKR 1,400, and 1kg for PKR 2,800. Delivery charges are calculated live at checkout based on destination city and Leopards Courier service tier (Economy or Express), plus a 1% COD fee (minimum Rs. 50) for Cash on Delivery orders.",
        },
      },
      {
        "@type": "Question",
        name: "Is Jungle Gold honey PCSIR lab certified?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `Yes. Jungle Gold honey is independently tested by ${PCSIR_LAB_REPORT.labName} (Sr. No. ${PCSIR_LAB_REPORT.srNo}, Report No. ${PCSIR_LAB_REPORT.reportNo}, Sample Ref ${PCSIR_LAB_REPORT.refCode}). Official test results confirm: ${PCSIR_LAB_REPORT.results.purityStatus}, Moisture Content ${PCSIR_LAB_REPORT.results.moistureContentPercent}%, and Sucrose Content ${PCSIR_LAB_REPORT.results.sucroseContentPercent}% (${PCSIR_LAB_REPORT.results.observationsNote}).`,
        },
      },
      {
        "@type": "Question",
        name: "How to test if raw honey is 100% pure at home?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Three common home indicators: (1) Thumb test — pure raw honey stays in a dense drop without spreading immediately. (2) Cold water test — raw honey sinks to the bottom before dispersing. (3) Natural crystallization — unheated raw honey naturally forms glucose crystals in cooler weather, whereas heat-pasteurized syrup stays permanently thin. For scientific certainty, Jungle Gold publishes its official PCSIR Lahore chemical lab report on-site.",
        },
      },
      {
        "@type": "Question",
        name: "Does Jungle Gold deliver honey to Lahore, Karachi, Islamabad, and other cities?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Jungle Gold dispatches from Gujrat, Punjab via Leopards Courier to 120+ cities across Pakistan including Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Sialkot, Gujranwala, Hyderabad, and Quetta with Cash on Delivery (COD) and online bank transfer.",
        },
      },
      {
        "@type": "Question",
        name: "Why is my Jungle Gold honey crystallizing — is it fake?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Natural crystallization is a strong indicator of unheated, unprocessed honey. Raw honey contains natural glucose that crystallizes over time depending on floral origin and temperature. To reliquefy safely without harming enzymes, place the sealed glass jar in warm water (max 40°C) for 15–20 minutes and never microwave.",
        },
      },
      {
        "@type": "Question",
        name: "What is the Rs. 50,000 purity guarantee?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Jungle Gold backs every jar with a Rs. 50,000 purity guarantee. If an accredited independent laboratory (such as PCSIR) proves adulteration or added sugar syrup in a sealed Jungle Gold jar, we refund the full order value and pay Rs. 50,000 compensation.",
        },
      },
      {
        "@type": "Question",
        name: "Can I order Jungle Gold honey via WhatsApp?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `Yes. You can message us directly on WhatsApp at ${BRAND_INFO.phone} with your name, city, delivery address, and jar size, or place your order directly on ${SITE_URL} with instant Leopards Courier delivery calculation.`,
        },
      },
      {
        "@type": "Question",
        name: "Who is behind Jungle Gold honey Pakistan?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Jungle Gold is backed by the 30-year heritage of Razzaq Pansar Store, established in 1995 in Gujrat, Punjab, Pakistan — specializing in authentic herbal and natural wellness products.",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
