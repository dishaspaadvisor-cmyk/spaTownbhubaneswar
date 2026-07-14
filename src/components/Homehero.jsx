"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { SITE } from "@/lib/siteConfig";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const slides = [
  {
    image: "/hero/11.png",
    title: "Best Spa in Bhubaneswar",
    description:
      "Experience luxury wellness therapies, professional massage services, and complete relaxation at Spa Town Bhubaneswar.",
  },
  {
    image: "/hero/22.png",
    title: "Expert Staff Available",
    description:
      "Refresh your body, calm your mind, and restore your energy with our premium spa treatments and expert therapists.",
  },
];

export default function HeroSection() {
  return (
    <section className="relative h-[450px] overflow-hidden sm:h-[520px] md:h-[650px]">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        loop
        pagination={{ clickable: true }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-[450px] sm:h-[520px] md:h-[650px]">
              {/* Background Image */}
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority
                className="object-cover object-top"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/35" />

              {/* Content */}
              <div className="absolute inset-0 flex items-center justify-center px-5">
                <div className="mx-auto max-w-4xl text-center text-white">
                  {/* Heading */}
                  <h1 className="text-3xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
                    {slide.title}
                  </h1>

                  

                  {/* Brand Line */}
                  <div
                    className="mx-auto mt-6 h-1 w-24 rounded-full"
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
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}