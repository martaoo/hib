// components/Footer.jsx (updated social media section)
import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#B30000] text-white p-8 ">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Column 1: Logo and Description */}
        <div>
          <Link href="/">
            <Image
              src="/Asset12.png"
              alt="Logo"
              width={200}
              height={200}
              className="object-contain mb-4  "
            />
          </Link>
          <p className="text-sm font-body">
            &quot;Grind spices together to fuse <br /> them into something
            better&quot;
          </p>
        </div>

        {/* Column 2: About Us */}
        <div>
          <h3 className="text-lg font-bold mb-4 font-display">About us</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/about" className="hover:text-gray-300 font-body">
                Muqecha
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-gray-300 font-body">
                About us
              </Link>
            </li>
            <li>
              <Link href="/games" className="hover:text-gray-300 font-body">
                Games
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gray-300 font-body">
                Contact us
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Us */}
        <div>
          <h3 className="text-lg font-bold mb-4 font-display">Contact us</h3>
          <p className="text-sm font-body">Address: Mexico, Addis Ababa</p>
          <p className="text-sm mt-2 font-body">
            Email:{" "}
            <a
              href="mailto:yohanes.fikru@gmail.com"
              className="hover:text-gray-300 font-body"
            >
              yohanes.fikru@gmail.com
            </a>
          </p>
          <p className="text-sm mt-2 font-body">Phone: +251938040352</p>
        </div>

        {/* Column 4: Social Media Icons (using react-icons) */}
        <div className="flex justify-center md:justify-start space-x-4">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-gray-300"
          >
            <FaFacebookF size={30} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-gray-300"
          >
            <FaInstagram size={30} />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-gray-300"
          >
            <FaTwitter size={30} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-gray-300"
          >
            <FaLinkedinIn size={30} />
          </a>
        </div>
      </div>

      {/* Copyright Notice */}
      <div className="text-center mt-4 text-sm border-t border-white pt-4 font-display">
        Copyright © 2025 MUQECHA STUDIOS ALL RIGHTS RESERVED
      </div>
    </footer>
  );
};

export default Footer;
