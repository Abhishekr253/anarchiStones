import {
  Mail,
  Phone,
  ChevronRight,
  Facebook,
  Instagram,
  MessageCircle,
} from "lucide-react";
import anarchi from "../assets/anarchi1.png";
import { forwardRef } from "react";
import { FaWhatsapp } from "react-icons/fa";

const Footer = forwardRef((props, footerRef) => {
  const whatsappNumber = "919809158108"; // replace with your number in international format
  const whatsappMessage =
    "Hello! I would like to know more about your products.";
  return (
    <footer
      ref={footerRef}
      className="bg-[#0d2545] text-white py-12 px-6 md:px-16 lg:px-24"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Left Section */}
        <div>
          <img src={anarchi} alt="Bizotik Logo" className="w-40 mb-4" />
          <p className="text-gray-300 leading-relaxed">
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

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">QUICK LINKS</h3>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-center gap-2 hover:text-white">
              <ChevronRight size={16} /> Contact
            </li>
            <li className="flex items-center gap-2 hover:text-white">
              <ChevronRight size={16} /> Privacy Policy
            </li>
            <li className="flex items-center gap-2 hover:text-white">
              <ChevronRight size={16} /> Terms of Service
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">CONTACT US</h3>

          <div className="space-y-5 text-gray-300">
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

        {/* Location */}
        <div>
          <h3 className="text-lg font-semibold mb-4">LOCATIONS</h3>
          <div className="bg-[#122b53] p-5 rounded-2xl">
            <img src={anarchi} alt="Bizotik" className="w-24 mb-2" />
            <h4 className="font-semibold text-xl mb-2">
              Erattakulam, Palakkad
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed mb-3">
              First floor, Zeena tower, Erattakulam, Alathur, Kerala 678546
            </p>
            <p className="text-sm mb-3">+91 9809158108</p>
            <a
              href="https://maps.app.goo.gl/qTPXdyTL8HKcqq2n9?g_st=aw"
              className="underline hover:text-gray-400 text-sm"
            >
              View in map
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
