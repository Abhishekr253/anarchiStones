import React, { useState } from "react";
import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaBars,
  FaTimes,
  FaChevronDown,
  FaDownload,
  FaPinterest,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import anarchi from "../assets/anarchi1.png";
import { useNavigate, useLocation } from "react-router-dom";
import brochure from "../assets/brochure.pdf";

function Navbar({ contactRef, footerRef }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [mobileCollectionOpen, setMobileCollectionOpen] = useState(false); // ⭐ NEW
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToRef = (ref) => {
    if (location.pathname !== "/") {
      navigate("/", { replace: false });
      setTimeout(() => scrollNow(ref), 300);
    } else {
      scrollNow(ref);
    }
  };

  const scrollNow = (ref) => {
    if (ref?.current) {
      const offset = 80; // adjust for navbar height
      const y =
        ref.current.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const textColorByPath = {
    "/": "text-white",
    "/rr-cladding-stones": "text-black",
    "/stone-claddings": "text-black",
    "/athangudi-tiles": "text-black",
  };
  const navTextColor = textColorByPath[location.pathname] || "text-white";
  const whatsappNumber = "919809158108"; // replace with your number in international format
  const whatsappMessage =
    "Hello! I would like to know more about your products.";

  return (
    <div className="fixed top-0 left-0 w-full z-50">
      {/* Top Contact Bar */}
      <div className="hidden md:flex justify-between items-center p-2 bg-black bg-opacity-50 text-white">
        <div className="flex text-2xl space-x-4 ms-12">
          <a
            href={`https://www.facebook.com/share/1D9A4Aok5W/`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook className="hover:text-blue-500 cursor-pointer" />
          </a>{" "}
          <a
            href={`https://www.instagram.com/anarchistones.in?igsh=MWNmbnc1NzBlOTNnMA==`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram className="hover:text-pink-400 cursor-pointer" />
          </a>{" "}
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              whatsappMessage
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp className="hover:text-green-500 cursor-pointer" />
          </a>
          <a
            href={`https://pin.it/1cdjUs668`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaPinterest className="hover:text-red-500 cursor-pointer" />
          </a>
        </div>
        <p className="text-sm md:text-base me-12">
          For more queries reach out here: +91-9809158108
        </p>
      </div>

      {/* Main Navbar */}
      <div className="flex justify-between shadow-md items-center px-4 py-3 text-white">
        <div className="flex-shrink-0 ms-6">
          <img src={anarchi} alt="Logo" className="h-10 w-auto" />
        </div>

        {/* Desktop Center Navigation */}
        <div
          className={`hidden md:flex absolute left-1/2 transform -translate-x-1/2 space-x-8 font-medium text-lg transition-colors duration-300 ${navTextColor}`}
        >
          <a href="/" className="hover:text-gray-200 transition">
            Home
          </a>

          {/* Desktop Dropdown */}
          <div className="relative">
            <button
              onClick={() => setCollectionOpen(!collectionOpen)}
              className="flex items-center space-x-1 hover:text-gray-200 transition"
            >
              <span>Collection</span>
              <FaChevronDown
                className={`text-sm mt-1 transition-transform duration-300 ${
                  collectionOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {collectionOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="absolute left-0 bg-white text-gray-800 rounded-md shadow-lg mt-2 py-2 w-56 z-50"
                >
                  <a
                    href="rr-cladding-stones"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    RR Cladding
                  </a>
                  <a
                    href="stone-claddings"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Stone Claddings
                  </a>
                  <a
                    href="athangudi-tiles"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Athangudi Tiles
                  </a>
                  {/* <a href="clay-products" className="block px-4 py-2 hover:bg-gray-100">Clay Products</a> */}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => scrollToRef(contactRef)}
            className="hover:text-gray-200 transition"
          >
            Contact Us
          </button>
        </div>

        <div className="hidden md:block">
          <a
            href={brochure}
            download="Anarchi_Stones_Brochure.pdf"
            className="flex items-center gap-2 bg-blue-400 text-white px-4 py-2 rounded hover:bg-gray-200"
          >
            <FaDownload />
            Get Brochure
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-3xl focus:outline-none text-black"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* ⭐ MOBILE MENU STARTS HERE ⭐ */}
      <div
        className={`md:hidden fixed inset-x-0 top-[60px] backdrop-blur-md bg-black/70 text-white overflow-hidden transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pt-6 pb-20 space-y-6 text-center text-lg">
          <a
            href="/"
            className="block hover:text-gray-200"
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </a>

          {/* ⭐ MOBILE COLLECTION DROPDOWN ⭐ */}
          <div>
            <button
              onClick={() => setMobileCollectionOpen(!mobileCollectionOpen)}
              className="w-full flex justify-center items-center space-x-2 hover:text-gray-300"
            >
              <span>Collection</span>
              <FaChevronDown
                className={`transition-transform duration-300 ${
                  mobileCollectionOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`transition-all overflow-hidden duration-300 ${
                mobileCollectionOpen ? "max-h-[500px] mt-2" : "max-h-0"
              }`}
            >
              <div className="bg-white text-gray-800 rounded-md py-2">
                <a
                  href="rr-cladding-stones"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  RR Cladding
                </a>
                <a
                  href="stone-claddings"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Stone Claddings
                </a>
                <a
                  href="athangudi-tiles"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Athangudi Tiles
                </a>
                {/* <a href="clay-products" className="block px-4 py-2 hover:bg-gray-100">Clay Products</a> */}
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <button
            onClick={() => scrollToRef(contactRef)}
            className="block w-full hover:text-gray-200"
          >
            Contact Us
          </button>

          <a
            href={brochure}
            download="Anarchi_Stones_Brochure.pdf"
            className="w-full flex justify-center items-center gap-2 bg-blue-400 text-white py-3 rounded hover:bg-gray-200 font-medium"
          >
            <FaDownload />
            Get Brochure
          </a>

          {/* Footer */}
          <div className="pt-10 border-t border-gray-600">
            <div className="flex justify-center space-x-6 text-2xl mb-4">
              <a
                href={`https://www.facebook.com/share/1D9A4Aok5W/`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebook className="hover:text-blue-500 cursor-pointer" />
              </a>
              <a
                href={`https://www.instagram.com/anarchistones.in?igsh=MWNmbnc1NzBlOTNnMA==`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram className="hover:text-pink-400 cursor-pointer" />
              </a>
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  whatsappMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="hover:text-green-500 cursor-pointer" />
              </a>
              <a
                href={`https://pin.it/1cdjUs668`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaPinterest className="hover:text-red-500 cursor-pointer" />
              </a>
            </div>
            <p className="text-sm">© Copyright 2025</p>
          </div>
        </div>
      </div>

      <div className="h-[60px] md:h-[100px]"></div>
    </div>
  );
}

export default Navbar;
