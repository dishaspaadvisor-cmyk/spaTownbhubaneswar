"use client";

import Image from "next/image";
import { SITE } from "@/lib/siteConfig";

export const metadata = {
  title: "About Spa Town",
  description: "Best Spa in Bhubaneswar",
};

export default function AboutHeroSection() {
  return (
    <section className="relative h-[450px] overflow-hidden sm:h-[500px] md:h-[600px]">
      {/* Background Image */}
      <Image
  src="/hero/22.png"
  alt="About Spa Town Bhubaneswar"
  fill
  priority
  sizes="100vw"
  className="object-cover object-top"
/>

      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6">
        <div className="max-w-4xl text-center text-white">
          

          {/* Heading */}
          <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl md:mt-8 md:text-6xl">
           {metadata.description}
          </h1>

          {/* Orange Line */}
          <div
            className="mx-auto mt-6 h-1 w-16 rounded-full sm:mt-8 sm:w-24"
            style={{ backgroundColor: SITE.brand }}
          />

          {/* Buttons */}
           <div className="mt-8 flex flex-row justify-center gap-3 sm:gap-5">
                    <a
                      href={`tel:${SITE.phoneCall}`}
                      className="flex h-12 flex-1 items-center justify-center rounded-full px-4 text-sm font-semibold text-white transition duration-300 hover:scale-105 sm:h-14 sm:flex-none sm:min-w-[180px] sm:px-8 sm:text-base"
                      style={{
                        backgroundColor: SITE.brand,
                      }}
                    >
                      📞 Call Now
                    </a>

                    <a
                      href={`https://wa.me/${SITE.phoneWhatsApp.replace(
                        "+",
                        ""
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 flex-1 items-center justify-center rounded-full bg-[#25D366] px-4 text-sm font-semibold text-white transition duration-300 hover:scale-105 sm:h-14 sm:flex-none sm:min-w-[180px] sm:px-8 sm:text-base"
                    >
                      WhatsApp
                    </a>
                  </div>
        </div>
      </div>
    </section>
  );
}