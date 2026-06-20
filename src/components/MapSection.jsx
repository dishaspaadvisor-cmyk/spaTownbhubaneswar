"use client";

import { MapPin } from "lucide-react";
import { SITE } from "@/lib/siteConfig";

export default function MapSection() {
  return (
    <section className="bg-[#EFE6D6] py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-12 text-center">
          <span
            className="inline-flex rounded-full px-5 py-2 text-sm font-medium uppercase tracking-[0.2em]"
            style={{
              backgroundColor: `${SITE.brand}15`,
              color: SITE.brand,
            }}
          >
            Find Us
          </span>

          <h2 className="mt-5 text-4xl font-bold text-[#680424] md:text-5xl">
            Visit Spa Town Bhubaneswar
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Find us at Shop No.101, 1st Floor, Krishna Buildmart, Above Kotak Bank, Cuttack Road, Laxmisagar Square, Bhubaneswar - 751006 Odisha
          </p>
        </div>

        {/* Map Card */}
        <div
          className="overflow-hidden rounded-[32px] bg-white shadow-xl"
          style={{
            border: `1px solid ${SITE.brand}20`,
          }}
        >
          

          {/* Google Map */}
          <div className="h-[350px] md:h-[500px]">
  <iframe
    title="Spa Town Bhubaneswar Location"
    src=""
    width="100%"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  />
</div>
        </div>
      </div>
    </section>
  );
}