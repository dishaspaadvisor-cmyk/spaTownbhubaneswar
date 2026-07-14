"use client";

import Image from "next/image";
import { SITE } from "@/lib/siteConfig"

export const metadata = {
  title: " Contact Us",
  description: "Book Spa Treatments & Appointments",
};
export default function ContactHeroSection() {
  return (
    <section className="relative h-[500px] overflow-hidden md:h-[600px]">
      <Image
  src="/hero/11.png"
  alt="About Spa Town Bhubaneswar"
  fill
  priority
  sizes="100vw"
  className="object-cover object-top"
/>



      <div className="absolute inset-0 flex items-center justify-center px-6">
        <div className="max-w-4xl text-center text-white">
          

          <h1 className="mt-8 text-4xl font-bold leading-tight md:text-6xl">
            {metadata.description}
          </h1>

          <div
            className="mx-auto mt-8 h-1 w-24 rounded-full"
            style={{ backgroundColor: SITE.brand }}
          />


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