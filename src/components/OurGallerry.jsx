"use client";

import Image from "next/image";
import { SITE } from "@/lib/siteConfig";


export const metadata = {
  title: " Our Gallery",
  description:"Explore Our Spa Facilities",
};


const galleryImages = [
  "/gallary/1.png",
  "/gallary/2.png",
  "/gallary/3.png",
  "/gallary/4.png",
  "/gallary/5.png",
  "/gallary/6.png",
  "/gallary/7.png",
  "/gallary/8.png",
  "/gallary/1.png"
];

export default function GallerySection() {
  return (
    <section className="bg-gradient-to-b from-orange-50 to-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mb-16 text-center">
          <span
            className="inline-block rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em]"
            style={{
              backgroundColor: `${SITE.brand}15`,
              color: SITE.brand,
            }}
          >
            {metadata.title}
          </span>

          <h2 className="mt-6 text-4xl font-bold text-[#3B1300] md:text-5xl">
          {metadata.description}
          </h2>

          <div
            className="mx-auto mt-5 h-1 w-24 rounded-full"
            style={{ backgroundColor: SITE.brand }}
          />

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Discover our luxury spa ambience, premium therapy rooms,
            wellness treatments, and relaxing spaces designed to
            rejuvenate your mind and body.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-[30px] bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative h-[300px] overflow-hidden">
                <Image
                  src={image}
                  alt={`Spa Town Gallery ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div
                  className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,.6), transparent)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}