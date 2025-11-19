import React, { useState, useEffect } from "react";
import banner from "../assets/banner/banner1.jpg";
import bannerAthangudi from "../assets/banner/bannerAthangudi.jpg";
import banner3 from "../assets/banner/banner3.jpg";
import banner2 from "../assets/stoneCladding.jpg";
import At102 from "../assets/athangudi/At102.jpg";
import cladding from "../assets/banner/stoneCladding.jpeg"
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { useLocation } from "react-router-dom";

const slides = [
  {
    image: banner,
    title: "RR Cladding Stones",
    subtitle: "Elegant and Durable Wall Stones",
  },
  {
    image: bannerAthangudi,
    title: "Athangudi Tiles",
    subtitle: "Traditional Tiles for Modern Homes",
  },
  {
    image: banner2,
    title: "Stone Cladding",
    subtitle: "Precision In Every Piece ",
  },
];
const stoneSamples = [
  {
    image: banner3,
    name: "RR Cladding",
    path: "/rr-cladding-stones",
  },
  {
    image: banner2,
    name: "Stone Cladding",
    path: "/stone-claddings",
  },
  {
    image: At102,
    name: "Athangudi Tiles",
    path: "/athangudi-tiles",
  },
  // {
  //   src: "https://5.imimg.com/data5/SELLER/Default/2021/12/UD/DU/XF/97563704/facing-bricks-500x500.jpg?auto=format&fit=crop&w=800&q=80",
  //   name: "Clay Products",
  //   path: "/clay-products",
  // },
];

const whatsappNumber = "919809158108"; // replace with your number in international format
const whatsappMessage = "Hello! I would like to know more about your products.";

function Home({ contactRef }) {
  const [current, setCurrent] = useState(0);
  const location = useLocation();

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () =>
    setCurrent((current - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrent((current + 1) % slides.length);

  return (
    <div>
      {/* topsection */}
      <div className="relative w-full h-screen overflow-hidden">
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* Background Image with Continuous Zoom */}
            <div
              className="absolute inset-0 bg-center bg-cover animate-zoom"
              style={{ backgroundImage: `url(${slide.image})` }}
            ></div>

            {/* Text Overlay */}
            <div className="relative flex flex-col justify-center items-center h-full text-white text-center px-4">
              <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                {slide.title}
              </h1>
              <p className="text-lg md:text-2xl drop-shadow-md">
                {slide.subtitle}
              </p>
            </div>
          </div>
        ))}

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 md:p-4 rounded-full hover:bg-opacity-75 z-20"
        >
          &#10094;
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 md:p-4 rounded-full hover:bg-opacity-75 z-20"
        >
          &#10095;
        </button>

        {/* Dots / Indicators */}
        <div className="absolute bottom-8 w-full flex justify-center space-x-2 z-20">
          {slides.map((_, index) => (
            <span
              key={index}
              className={`h-3 w-3 rounded-full cursor-pointer ${
                index === current ? "bg-white" : "bg-gray-400"
              }`}
              onClick={() => setCurrent(index)}
            ></span>
          ))}
        </div>

        {/* Tailwind CSS animation */}
        <style>
          {`
          @keyframes zoom {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
          }
          .animate-zoom {
            animation: zoom 10s ease-in-out infinite;
          }
        `}
        </style>
      </div>

      {/* What we do */}
      <div className="relative py-16 px-4 md:px-16 bg-gray-50">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              "url('https://5.imimg.com/data5/SELLER/Default/2024/8/444880994/OO/HN/YH/3679097/whatsapp-image-2024-08-14-at-5-10-55-pm-1-500x500.jpeg?w=2210&quality=70')",
          }}
        ></div>

        {/* White Overlay */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(255,255,255,0.8)" }}
        ></div>

        {/* Content */}
        <div className="relative z-10">
          {/* Heading */}
          <div className="text-center mb-12">
            <p className="text-blue-600 font-semibold mb-2">WHAT WE DO</p>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
              Crafting Elegant Spaces with Dedication and Precision
            </h1>
          </div>

          {/* Paragraph */}
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-gray-700 text-lg md:text-xl">
              At Anarchi Stones, we specialize in premium natural stones,
              Athangudi tiles, and handcrafted clay products that bring
              elegance, durability, and uniqueness to any space. Our curated
              collection enhances both interiors and exteriors, blending
              traditional artistry with modern design. We take pride in our
              craftsmanship and are committed to ensuring complete customer
              satisfaction — from the quality of our work to the timely and
              reliable delivery of every order.
            </p>
          </div>

          {/* Image Grid */}
          <div className="flex justify-center">
            <div className="overflow-hidden rounded-lg">
              <img
                src="https://images.pexels.com/photos/4963437/pexels-photo-4963437.jpeg?cs=srgb&dl=pexels-ketut-subiyanto-4963437.jpg&fm=jpg?w=2210&quality=70"
                alt="Stone Sample"
                className="w-80 h-64 object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        {/*  featues */}

        <div className="relative z-10">
          {/* Heading */}
          <div className="text-center mb-8 mt-12">
            <p className="text-gray-600 font-semibold mb-2 text-xl">Featured</p>
            <h1 className="text-3xl md:text-4xl font-bold text-blue-800">
              CLADDING STONE COLLECTIONS
            </h1>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1  md:grid-cols-3 gap-6 items-center">
            {stoneSamples.map((stone, index) => (
              <Link
                key={index}
                to={stone.path}
                className="block overflow-hidden rounded-lg text-center group"
              >
                <img
                  src={stone.image}
                  alt={stone.name}
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <p className="mt-2 text-gray-800 font-medium">{stone.name}</p>
              </Link>
            ))}
          </div>
          <p className="text-center pt-10 text-xs"> Click the image to know the Cladding details.... </p>
        </div>
      </div>

      {/* our story */}

      <div id="our-story" className="py-16 px-4 md:px-16 bg-gray-50">
        {/* Story Content */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-blue-600 font-semibold mb-2 text-lg">OUR STORY</p>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Crafted by Nature. Delivered with Trust.
          </h3>
          <p className="text-gray-700 text-lg md:text-xl">
            Anarchi Stones began as a humble journey to bring the timeless
            beauty of natural stones and traditional Athangudi tiles into modern
            spaces. With years of dedication, we have curated a collection that
            blends heritage craftsmanship with contemporary design, ensuring
            every piece tells a story of elegance, durability, and authenticity.
          </p>
        </div>

        {/* Staggered Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:grid-rows-2">
          {/* Row 1 */}
          <img
            src="https://images.picxy.com/cache/2020/11/10/9f1a51c4feed2b95bbfeae72e4d81fe3.jpg?auto=format&fit=crop&w=400&q=80"
            alt="Small 1"
            className="w-full h-48 object-cover rounded-lg"
          />
          <img
            src="https://thesurfaceshop.com/wp-content/uploads/2023/09/How-to-Masonry-Stone-Veneer-Install.jpg?auto=format&fit=crop&w=800&q=80"
            alt="Big 1"
            className="w-full h-full object-cover rounded-lg row-span-2"
          />
          <img
            src="https://i.ytimg.com/vi/A5yxpDlObbM/maxresdefault.jpg?rs=AOn4CLBY_S1SYimOwhUj4wm4aiL5xqt4fQ&sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGH8gPygvMA8%3D?auto=format&fit=crop&w=400&q=80"
            alt="Small 3"
            className="w-full h-48 object-cover rounded-lg"
          />

          {/* Row 2 */}
          <img
            src="https://th-i.thgim.com/public/incoming/p0297j/article69850483.ece/alternates/FREE_1200/08mdu_Athangudi_tile.jpg?auto=format&fit=crop&w=400&q=80"
            alt="Small 4"
            className="w-full h-48 object-cover rounded-lg"
          />
          <img
            src="https://www.architecturalwovenwire.com/uploadfile/upload/images/architectural-cladding-mud-cladding.jpg?auto=format&fit=crop&w=400&q=80"
            alt="Small 2"
            className="w-full h-48 object-cover rounded-lg"
          />
        </div>
      </div>

      {/* start business  */}

      <section
        ref={contactRef}
        id="contact"
        className="relative w-full h-screen overflow-hidden"
      >
        {/* Background Image with Continuous Zoom */}
        <div
          className="absolute inset-0 bg-center bg-cover animate-zoom"
          style={{ backgroundImage: `url(${cladding})` }}
        ></div>

        {/* Overlay for dim effect */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative flex flex-col justify-center items-center h-full text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
            Start Your Business with Us
          </h1>
          <p className="text-lg md:text-2xl mb-6 drop-shadow-md">
            Connect directly with us on WhatsApp for inquiries and orders.
          </p>

          {/* WhatsApp Button */}
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              whatsappMessage
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded shadow-lg transition"
          >
            <FaWhatsapp className="w-5 h-5" />
            Chat on WhatsApp
          </a>
        </div>

        {/* Tailwind CSS animation */}
        <style>
          {`
        @keyframes zoom {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        .animate-zoom {
          animation: zoom 10s ease-in-out infinite;
        }
      `}
        </style>
      </section>
    </div>
  );
}

export default Home;
