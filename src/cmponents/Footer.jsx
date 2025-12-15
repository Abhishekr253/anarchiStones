import {
  Mail,
  Phone,
  ChevronRight,
  Facebook,
  Instagram,
} from "lucide-react";
import anarchi from "../assets/anarchi1.png";
import { forwardRef } from "react";
import { FaWhatsapp } from "react-icons/fa";

const Footer = forwardRef((props, footerRef) => {
  const whatsappNumber = "919809158108";
  const whatsappMessage =
    "Hello! I would like to know more about your products.";

  return (
    <footer
      ref={footerRef}
      className="bg-white text-black py-12 px-6 md:px-16 lg:px-24"
    >
      <div className="flex flex-col md:flex-row md:justify-between gap-10">
        {/* Logo Section */}
        <div className="flex-shrink-0 md:w-1/4 flex flex-col items-start">
          <img src={anarchi} alt="Anarchi Stones Logo" className="w-36 mb-4" />
          <p className="text-black leading-relaxed">
            Crafting timeless spaces with premium natural stones for over 20
            years. We blend tradition, technology, and trust to deliver quality
            stone solutions for every project – residential or commercial.
          </p>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-6">
            <a
              href="https://www.facebook.com/share/1D9A4Aok5W/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400"
            >
              <Facebook size={22} />
            </a>
            <a
              href="https://www.instagram.com/anarchistones.in?igsh=MWNmbnc1NzBlOTNnMA=="
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400"
            >
              <Instagram size={22} />
            </a>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                whatsappMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp
                size={22}
                className="hover:text-green-500 cursor-pointer"
              />
            </a>
          </div>
        </div>

        {/* Details Section */}
        <div className="flex-1 grid grid-cols-1  sm:grid-cols-2 gap-8 text-black">
          {/* Quick Links */}
          <div className="ms-20">
            <h3 className="text-lg font-semibold mb-4 text-black">QUICK LINKS</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 hover:text-gray-400 cursor-pointer">
                <ChevronRight size={16} /> Contact
              </li>
              <li className="flex items-center gap-2 hover:text-gray-400 cursor-pointer">
                <ChevronRight size={16} /> Privacy Policy
              </li>
              <li className="flex items-center gap-2 hover:text-gray-400 cursor-pointer">
                <ChevronRight size={16} /> Terms of Service
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-black">CONTACT US</h3>
            <div className="space-y-4">
              <div>
                <p className="font-medium flex items-center gap-2">
                  <Mail size={18} /> Drop a mail
                </p>
                <p className="ml-6 text-sm">anarchistones@gmail.com</p>
              </div>

              <div>
                <p className="font-medium flex items-center gap-2">
                  <Phone size={18} /> Call us
                </p>
                <p className="ml-6 text-sm">+91 9809158108</p>
                <p className="ml-6 text-sm">+91 9447609809</p>
              </div>
            </div>
          </div>

          {/* Locations */}
          <div className="sm:col-span-2">
            <h3 className="text-lg font-semibold mb-4 text-black">LOCATIONS</h3>
            <div className="bg-gray-200 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center gap-4">
              <img src={anarchi} alt="Anarchi" className="w-40 rounded-md" />
              <div>
                <h4 className="font-semibold text-xl mb-1">Erattakulam, Palakkad</h4>
                <p className="text-black text-sm leading-relaxed mb-2">
                  First floor, Zeena Tower, Erattakulam, Alathur, Kerala 678546
                </p>
                <p className="text-sm mb-2">+91 9809158108</p>
                <a
                  href="https://maps.app.goo.gl/qTPXdyTL8HKcqq2n9?g_st=aw"
                  className="underline hover:text-gray-400 text-sm"
                >
                  View in map
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
