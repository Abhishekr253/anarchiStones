import React, { useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";


import rrcladding0 from "../assets/rrcladings/rrcladding.jpg";
import rrcladding2 from "../assets/rrcladings/rrcladding2.jpg";
import rrcladding3 from "../assets/rrcladings/rrcladding3.jpg";
import rrcladding4 from "../assets/rrcladings/rrcladding4.jpg";
import rrcladding5 from "../assets/rrcladings/rrcladding5.jpg";
import rrcladding6 from "../assets/rrcladings/rrclading6.jpg"; // corrected filename

const stones = [
  {
    image: rrcladding0,
    name: "CALIFORNIA GOLD",
    description:
      "California Gold RR Cladding: durable, textured, weather-resistant, low-maintenance siding, mimicking rustic wood with modern metal finish.",
  },
  {
    image: rrcladding2,
    name: "FOSSIL RR",
    description:
      "Fossil RR cladding is a durable, decorative exterior finish replicating natural fossil stone patterns.",
  },
  {
    image: rrcladding3,
    name: "MINT RR",
    description:
      "Mint RR cladding is a durable, lightweight roofing solution with corrosion resistance and aesthetic appeal.",
  },
  {
    image: rrcladding4,
    name: "MIX RR",
    description:
      "Mix RR cladding is a building façade system combining durability, aesthetics, and weather-resistant panels.",
  },
  {
    image: rrcladding5,
    name: "RR PREMIUM BLACK",
    description:
      "Premium Black RR Cladding offers sleek, durable, weather-resistant panels for modern architectural facades and interiors.",
  },
  {
    image: rrcladding6,
    name: "PREMIUM RUSTIC",
    description:
      "Premium Rustic RR Cladding offers natural stone texture, durable finish, and timeless elegance for architectural exteriors.",
  },
];

function RRCladdingStones() {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null); // NEW
  const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;

  const handleClick = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="py-16 px-6 md:px-12 bg-gray-50 mt-10 relative">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          RR Cladding Stones
        </h1>
        <p className="text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed">
          At <strong>Anarchi Stones</strong>, our RR Cladding Stones embody
          strength, elegance, and natural beauty. Click on any stone to view its
          name and description.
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

        {/* Back button at bottom-left of the section */}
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

const StoneCard = ({
  item,
  isTouch,
  expanded,
  hovered,
  onClick,
  onHover,
  onLeave,
}) => {
  return (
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
};

export default RRCladdingStones;
