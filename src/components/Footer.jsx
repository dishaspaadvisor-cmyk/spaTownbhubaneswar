"use client";

import Link from "next/link";
import {
  FaFacebookF,
  FaWhatsapp,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaPinterestP,
  FaEnvelope,
  FaInstagram,
  FaClock,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#EFE6D6] text-black">
      {/* Top Accent Border */}
      <div className="h-1 w-full bg-[#3B1300]" />

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div>
            <h3 className="mb-6 text-3xl font-bold text-[#3B1300]">
              Spa Town
            </h3>

            <p className="leading-8 text-black">
              Premium spa and wellness experience Laxmisagar Square, Bhubaneswar.
              Enjoy luxury massage therapies, peaceful ambience, professional
              care, and complete relaxation.
            </p>

            {/* Social Media */}
            <div className="mt-8 flex gap-4">
              <a
                href="https://www.pinterest.com/spaTowng/"
                target="_blank"
                rel="noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 bg-[#EFE6D6] "
              >
                <FaPinterestP />
              </a>


             <a
                href="https://www.instagram.com/spaTown.Bhubaneswar/"
                target="_blank"
                rel="noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 bg-[#EFE6D6]"
              >
                <FaInstagram />
              </a>

              {/* <a
                href="https://www.facebook.com/profile.php?id=61588027945170"
                target="_blank"
                rel="noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300  hover:from-pink-500 bg-[#1877F2] hover:text-white"
              >
                <FaFacebookF />
              </a> */}

              <a
                href="https://wa.me/919152855205"
                target="_blank"
                rel="noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 bg-[#EFE6D6] "
              >
                <FaWhatsapp />
              </a>

              <a
                href="https://www.youtube.com/@SpaTownBhubaneswar"
                target="_blank"
                rel="noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 bg-[#EFE6D6]"
              >
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-6 text-2xl font-semibold text-[#3B1300]">
              Quick Links
            </h4>

            <ul className="space-y-4 text-black">
              <li>
                <Link href="/" className="transition hover:text-[#3B1300]">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/about" className="transition hover:text-[#3B1300]">
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/services"
                  className="transition hover:text-[#3B1300]"
                >
                  Services
                </Link>
              </li>

              <li>
                <Link
                  href="/gallery"
                  className="transition hover:text-[#3B1300]"
                >
                  Gallery
                </Link>
              </li>

              <li>
                <Link
                  href="/offers"
                  className="transition hover:text-[#3B1300]"
                >
                  Offers
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-[#3B1300]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-6 text-2xl font-semibold text-[#3B1300]">
              Our Services
            </h4>

             <ul className="space-y-4 text-black">
              <li>
                <Link
                  href="/services"
                  className="transition hover:text-[#3B1300]"
                >
                  Jacuzzi Massage
                </Link>
             </li>
              <li>
                <Link
                  href="/services"
                  className="transition hover:text-[#3B1300]"
                >
                  Four Hand Massage 
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition hover:text-[#3B1300]"
                >
                  Thai Massage
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition hover:text-[#3B1300]"
                >
                  Deep Tissue Massage 
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition hover:text-[#3B1300]"
                >
                  Hot Oil Massage 
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition hover:text-[#3B1300]"
                >
                  Swedish Massage 
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-6 text-2xl font-semibold text-[#3B1300]">
              Contact Info
            </h4>

            <div className="space-y-5 text-black">
              <div className="flex gap-4">
                <FaMapMarkerAlt className="mt-1 text-[#3B1300]" />
                <p>
                 Shop No.101, 1st Floor, Krishna Buildmart, Above Kotak Bank, Cuttack Road, Laxmisagar Square, Bhubaneswar - 751006 Odisha
                </p>
              </div>

              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-[#3B1300]" />
                <a
                  href="tel:+919152655385"
                  className="transition hover:text-[#3B1300]"
                >
                  +91 9152655385
                </a>
              </div>

              <div className="flex items-center gap-1">
                <FaEnvelope className="text-[#3B1300]" />
                <a
                  href="mailto:spatown.bhuvneshwar@gmail.com"
                  className="transition hover:text-[#3B1300]"
                >
                 spatown.bhuvneshwar@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FaClock className="text-[#3B1300]" />
                <span>Monday - Sunday: 10:00 AM - 10:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-zinc-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-black md:flex-row">
          <p>
            © {new Date().getFullYear()} Spa Town. All Rights Reserved.
          </p>

          <div className="flex gap-6">
            <Link href="/privacy-policy" className="transition text-black hover:text-[#3B1300]">
                Privacy Policy
              </Link>

              <Link href="/terms" className="transition text-black hover:text-[#3B1300]">
                Terms & Conditions
              </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}