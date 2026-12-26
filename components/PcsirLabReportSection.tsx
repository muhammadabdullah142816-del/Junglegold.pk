"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FlaskConical,
  ShieldCheck,
  CheckCircle2,
  FileCheck2,
  ZoomIn,
  X,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { PCSIR_LAB_REPORT } from "@/lib/site-config";

interface PcsirLabReportSectionProps {
  standalonePage?: boolean;
}

export default function PcsirLabReportSection({
  standalonePage = false,
}: PcsirLabReportSectionProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const metadataRows = [
    { label: "Certificate Sr. No.", value: PCSIR_LAB_REPORT.srNo },
    { label: "PCSIR Report Ref", value: PCSIR_LAB_REPORT.reportNo },
    { label: "Sample Ref / Code #", value: PCSIR_LAB_REPORT.refCode },
    { label: "ILO Log # & Date", value: PCSIR_LAB_REPORT.iloLog },
    { label: "Customer Name", value: PCSIR_LAB_REPORT.customerName },
    { label: "Testing Dates", value: PCSIR_LAB_REPORT.testingPeriod },
    { label: "Document / Revision", value: PCSIR_LAB_REPORT.docNumber },
    { label: "Method / Specs", value: PCSIR_LAB_REPORT.methodUsed },
  ];

  const analyticalRows = [
    {
      parameter: "Purity & Composition Evaluation",
      result: PCSIR_LAB_REPORT.results.purityStatus,
      benchmark: "100% Pure, Zero Sugar Syrup / Adulteration",
      status: "Confirmed Pure",
    },
    {
      parameter: "Moisture Content (%)",
      result: `${PCSIR_LAB_REPORT.results.moistureContentPercent}%`,
      benchmark: "Low moisture (Codex / HBRI standard < 20%)",
      status: "Passed",
    },
    {
      parameter: "Sucrose Content (%)",
      result: `${PCSIR_LAB_REPORT.results.sucroseContentPercent}%`,
      benchmark: "Natural floral sucrose (Standard limit <= 5%)",
      status: "Passed",
    },
    {
      parameter: "Final Laboratory Certification",
      result: PCSIR_LAB_REPORT.results.conclusion,
      benchmark: PCSIR_LAB_REPORT.results.observationsNote,
      status: "Certified",
    },
  ];

  return (
    <>
      <section
        id="lab-report"
        aria-labelledby="pcsir-lab-heading"
        className="py-20 px-4 sm:px-6 lg:px-8 relative border-t border-gold/15 bg-forest-950/40"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/25 mb-4">
              <FlaskConical size={14} /> Official Laboratory Verification
            </span>

            {standalonePage ? (
              <h1
                id="pcsir-lab-heading"
                className="font-serif text-3xl sm:text-5xl font-bold text-cream mb-4"
              >
                PCSIR Lab Test Report — Jungle Gold Pure Wild Multi-Flower Honey
              </h1>
            ) : (
              <h2
                id="pcsir-lab-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-cream mb-4"
              >
                Verified PCSIR Lab Test Report
              </h2>
            )}

            <p className="text-cream/75 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed speakable">
              Independently verified by{" "}
              <strong className="text-gold">{PCSIR_LAB_REPORT.labName}</strong> (
              {PCSIR_LAB_REPORT.ministry}). Tested{" "}
              <strong className="text-cream">{PCSIR_LAB_REPORT.testingPeriod}</strong>{" "}
              ({PCSIR_LAB_REPORT.refCode}) — confirming{" "}
              <strong className="text-gold">17.2% moisture</strong>,{" "}
              <strong className="text-gold">2.4% sucrose</strong>, and authentic pure
              wild multi-flower honey.
            </p>
          </div>

          {/* Main Grid: Crawlable Tables + Scanned Certificate */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left 7 Cols: Semantic HTML Data Tables */}
            <div className="lg:col-span-7 space-y-6">
              {/* Table 1: Analytical Results */}
              <div className="glass-card-dark rounded-2xl p-5 sm:p-6 border border-gold/30 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  {standalonePage ? (
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-cream flex items-center gap-2">
                      <FileCheck2 size={20} className="text-gold" />
                      <span>Analytical Chemical Results</span>
                    </h2>
                  ) : (
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-cream flex items-center gap-2">
                      <FileCheck2 size={20} className="text-gold" />
                      <span>Analytical Chemical Results</span>
                    </h3>
                  )}
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/35">
                    {PCSIR_LAB_REPORT.srNo}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-gold/25 text-gold uppercase text-[11px] tracking-wider">
                        <th scope="col" className="py-3 pr-3">
                          Test Parameter
                        </th>
                        <th scope="col" className="py-3 px-3">
                          PCSIR Measured Result
                        </th>
                        <th scope="col" className="py-3 px-3 hidden sm:table-cell">
                          Quality Benchmark
                        </th>
                        <th scope="col" className="py-3 pl-3 text-right">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {analyticalRows.map((row) => (
                        <tr key={row.parameter} className="hover:bg-gold/5 transition-colors">
                          <th
                            scope="row"
                            className="py-3.5 pr-3 font-semibold text-cream text-left"
                          >
                            {row.parameter}
                          </th>
                          <td className="py-3.5 px-3 font-bold text-gold">
                            {row.result}
                          </td>
                          <td className="py-3.5 px-3 text-cream/60 text-xs hidden sm:table-cell">
                            {row.benchmark}
                          </td>
                          <td className="py-3.5 pl-3 text-right whitespace-nowrap">
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-950/60 text-emerald-300 border border-emerald-700/40">
                              <CheckCircle2 size={11} /> {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="text-[11px] text-cream/55 mt-3">
                  * {PCSIR_LAB_REPORT.results.observationsNote} &bull; Issue Date:{" "}
                  {PCSIR_LAB_REPORT.issueDate}
                </p>
              </div>

              {/* Table 2: Official Certificate Metadata */}
              <div className="glass-card rounded-2xl p-5 sm:p-6 border border-gold/20">
                {standalonePage ? (
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-cream mb-3">
                    Official Certificate Details
                  </h2>
                ) : (
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-cream mb-3">
                    Official Certificate Details
                  </h3>
                )}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <tbody className="divide-y divide-white/10">
                      {metadataRows.map((item) => (
                        <tr key={item.label}>
                          <th
                            scope="row"
                            className="py-2.5 pr-4 text-cream/60 font-medium w-40 sm:w-48 align-top"
                          >
                            {item.label}
                          </th>
                          <td className="py-2.5 text-cream font-medium">
                            {item.value}
                          </td>
                        </tr>
                      ))}
                      <tr>
                        <th
                          scope="row"
                          className="py-2.5 pr-4 text-cream/60 font-medium align-top"
                        >
                          Testing Authority
                        </th>
                        <td className="py-2.5 text-cream/85 text-xs sm:text-sm">
                          {PCSIR_LAB_REPORT.labName}, {PCSIR_LAB_REPORT.labAddress}
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          className="py-2.5 pr-4 text-cream/60 font-medium align-top"
                        >
                          Authorized Signatories
                        </th>
                        <td className="py-2.5 text-cream/75 text-xs">
                          {PCSIR_LAB_REPORT.signatories.join(" • ")}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Scanned Official Report Preview + Guarantee CTA */}
            <div className="lg:col-span-5 space-y-5">
              <div className="glass-card rounded-2xl p-4 sm:p-5 border border-gold/30">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold">
                    Original Signed Certificate
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs text-cream/80 hover:text-gold transition-colors cursor-pointer"
                  >
                    <ZoomIn size={14} /> View Full Size
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="relative w-full aspect-[3/4] rounded-xl overflow-hidden border border-gold/25 bg-white group cursor-zoom-in block"
                  aria-label="Enlarge original PCSIR Lahore honey test report"
                >
                  <Image
                    src={PCSIR_LAB_REPORT.certificateImage}
                    alt={`PCSIR Laboratories Complex Lahore test report ${PCSIR_LAB_REPORT.reportNo} confirming authentic pure multi-flower honey for Jungle Gold`}
                    fill
                    className="object-contain p-1 group-hover:scale-[1.02] transition-transform duration-300"
                    sizes="(max-width: 1024px) 100vw, 420px"
                  />
                </button>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <a
                    href={PCSIR_LAB_REPORT.certificateImage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-gold hover:underline font-medium"
                  >
                    <ExternalLink size={13} /> Open Certificate Image
                  </a>
                  {!standalonePage && (
                    <Link
                      href="/lab-reports"
                      className="inline-flex items-center gap-1 text-cream/80 hover:text-gold transition-colors font-medium"
                    >
                      <span>Dedicated Report Page</span>
                      <ArrowRight size={13} />
                    </Link>
                  )}
                </div>
              </div>

              <div className="glass-card-dark rounded-2xl p-5 border border-gold/25">
                <div className="flex items-start gap-3">
                  <ShieldCheck size={22} className="text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    {standalonePage ? (
                      <h3 className="font-serif font-bold text-cream text-base mb-1">
                        Backed by Rs. 50,000 Purity Guarantee
                      </h3>
                    ) : (
                      <h4 className="font-serif font-bold text-cream text-base mb-1">
                        Backed by Rs. 50,000 Purity Guarantee
                      </h4>
                    )}
                    <p className="text-cream/65 text-xs leading-relaxed mb-3">
                      If an accredited lab proves adulteration in any sealed Jungle
                      Gold jar, we refund 100% of your order and pay Rs. 50,000.
                    </p>
                    <Link
                      href="/#products"
                      className="min-h-[48px] inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-yellow-500 text-stone-950 font-black px-5 py-3 rounded-full text-xs hover:scale-105 transition-transform"
                    >
                      <span>Order Lab-Certified Honey</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for full certificate inspection */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full max-h-[90vh] bg-white rounded-2xl p-2 shadow-2xl overflow-auto"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close certificate preview"
              className="sticky top-2 float-right z-10 bg-stone-900/90 text-white hover:bg-stone-950 p-2 rounded-full shadow-md cursor-pointer"
            >
              <X size={18} />
            </button>
            <Image
              src={PCSIR_LAB_REPORT.certificateImage}
              alt={`Official PCSIR Lahore Certificate ${PCSIR_LAB_REPORT.srNo}`}
              width={1000}
              height={1330}
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>
      )}
    </>
  );
}
