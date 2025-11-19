import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

// Import stone cladding images
import jakartaBlack from "../assets/Stone cladding/jakartaBlack.jpg";
import jakartaMulti from "../assets/Stone cladding/jakartaMulti.jpg";
import kmultiwaterfall from "../assets/Stone cladding/kmultiwaterfall.jpg";
import kumbhlava from "../assets/Stone cladding/kumbhlava.jpg";
import mininatural from "../assets/Stone cladding/mininatural.jpg";
import mininaturalset from "../assets/Stone cladding/mininaturalset.jpg";
import premiumblackset from "../assets/Stone cladding/premiumblackset.jpg";
import premiumred from "../assets/Stone cladding/premiumred.jpg";
import premiumyellow from "../assets/Stone cladding/premiumyellow.jpg";
import redslate from "../assets/Stone cladding/redslate.jpg";

const stones = [
  {
    image: jakartaBlack,
    name: "Jakarta Black",
    description:
      "A bold, dark stone finish with natural textures ideal for modern architectural facades.",
  },
  {
    image: jakartaMulti,
    name: "Jakarta Multi",
    description:
      "Rich multicolored tones add depth and warmth to walls, blending perfectly with any décor.",
  },
  {
    image: kmultiwaterfall,
    name: "K Multi Waterfall",
    description:
      "Elegant flow patterns inspired by natural waterfalls — perfect for accent walls and columns.",
  },
  {
    image: kumbhlava,
    name: "Kumbhlava",
    description:
      "Earthy stone finish with rugged character, ideal for rustic and traditional designs.",
  },
  {
    image: mininaturalset,
    name: "Mini Natural Set",
    description:
      "Compact natural stone design offering detailed textures and subtle color variation.",
  },
  {
    image: premiumblackset,
    name: "Premium Black Set",
    description:
      "Sophisticated black cladding for contemporary interiors and statement exteriors.",
  },
  {
    image: premiumred,
    name: "Premium Red",
    description:
      "Vibrant red stone finish bringing warmth and a striking contrast to modern walls.",
  },
  {
    image: premiumyellow,
    name: "Premium Yellow",
    description:
      "Bright and lively yellow stone surface, adding a natural glow to exterior walls.",
  },
  {
    image: redslate,
    name: "Red Slate",
    description:
      "Classic slate with deep red undertones, perfect for timeless wall finishes.",
  },
  {
    image: mininatural,
    name: "Mini Natural",
    description:
      "Mini Natural Set stone cladding combines compact stone patterns with earthy textures, creating a balanced and sophisticated look for both interior and exterior walls.",
  },
];

function StoneCladding() {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;

  const handleClick = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="py-16 px-6 md:px-12 bg-gray-50 mt-10 relative">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Stone Claddings
        </h1>
        <p className="text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed">
          Enhance your interiors and exteriors with our wide range of natural
          and engineered stone claddings. Designed for beauty and longevity,
          these stones bring sophistication to any surface.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {stones.map((stone, idx) => (
            <StoneCard
              key={idx}
              item={stone}
              isTouch={isTouch}
              expanded={expandedIndex === idx}
              hovered={hoveredIndex === idx}
              onClick={() => handleClick(idx)}
              onHover={() => setHoveredIndex(idx)}
              onLeave={() => setHoveredIndex(null)}
            />
          ))}
        </div>

        <div className="absolute bottom-4 left-4">
          <Link
            to="/"
            className="flex items-center gap-1 text-black px-3 py-1.5 rounded-md shadow-md bg-gray-100 hover:bg-gray-900 transition-all text-sm cursor-pointer"
          >
            <ArrowLeft className="w-3 h-3" />
            Back
          </Link>
        </div>
      </div>
    </section>
  );
}

const StoneCard = ({ item, isTouch, expanded, hovered, onClick, onHover, onLeave }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="flex flex-col items-center"
  >
    <div
      className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-lg cursor-pointer"
      onClick={onClick}
      onMouseEnter={() => !isTouch && onHover()}
      onMouseLeave={() => !isTouch && onLeave()}
      onTouchStart={() => isTouch && onHover()}
    >
      <img
        src={item.image}
        alt={item.name}
        className={`w-full h-full object-cover transition-transform duration-700 ${
          hovered && "scale-110"
        }`}
      />
      <div
        className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
          hovered || expanded ? "opacity-100" : "opacity-0"
        }`}
      >
        <h3 className="text-white text-xl font-bold tracking-wide text-center px-2 text-[14px]">
          {item.name}
        </h3>
      </div>
    </div>

    <motion.div
      initial={false}
      animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      className="overflow-hidden text-center"
    >
      <p className="mt-3 text-gray-700 font-semibold text-sm md:text-base leading-relaxed px-2 text-left">
        {item.description}
      </p>
    </motion.div>
  </motion.div>
);

export default StoneCladding;
