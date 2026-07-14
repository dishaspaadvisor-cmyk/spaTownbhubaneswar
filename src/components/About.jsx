"use client";

import Image from "next/image";
import { SITE } from "@/lib/siteConfig";

export const metadata = {
  title:"About Spa Town",
  description: "Spa town Bhubaneswar-Relaxation & Wellness",
  
};

export default function AboutSection() {
  return (
    <section className="bg-gradient-to-b from-orange-50 to-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          
          {/* Left Content */}
          <div>
            <span
              className="inline-block rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em]"
              style={{
                backgroundColor: `${SITE.brand}15`,
                color: SITE.brand,
              }}
            >
              {metadata.title}
            </span>

            <h2 className="mt-4 text-4xl font-bold leading-tight text-[#3B1300] md:text-5xl">
              {metadata.description}
            </h2>

            <div
              className="mt-3 h-1 w-24 rounded-full"
              style={{ backgroundColor: SITE.brand }}
            />

            <p className="mt-6 text-lg leading-9 text-slate-600">
              Spa Town Bhubaneswar offers a luxurious wellness retreat designed
              to help you escape the stress of everyday life. Our experienced 
              therapists provide personalized massage therapies.
            </p>

            <p className="mt-4 text-lg leading-9 text-slate-600">
              Enjoy a premium wellness experience at Spa Town Bhubaneswar with elegant
              interiors, hygienic rooms, and professional spa services. Choose from Full 
              Body Massage, Deep Tissue Massage, Swedish Massage, and Hot Oil Therapy
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`https://wa.me/${SITE.phoneWhatsApp.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#25D366] px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1"
              >
                WhatsApp
              </a>

              <a
                href={`tel:${SITE.phoneCall}`}
                className="rounded-full px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1"
                style={{
                  backgroundColor: SITE.brand,
                }}
              >
                Call Now
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div
              className="absolute -left-6 -top-6 h-full w-full rounded-[32px]"
              style={{
                backgroundColor: `${SITE.brand}25`,
              }}
            />

            <div className="relative overflow-hidden rounded-[32px] bg-white ">
              <div className="relative h-[420px] md:h-[520px]">
                      <Image
                  src="/services/55.webp"
                  alt="About Spa Town Bhubaneswar"
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="mt-6 text-center">
              <h3
                className="text-2xl font-bold"
                style={{ color: SITE.brand }}
              >
                Spa Town Bhubaneswar
              </h3>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}