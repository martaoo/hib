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
    <footer className="bg-red-500 text-white p-8 ">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Column 1: Logo and Description */}
        <div>
          <Link href="/">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={100}
              height={40}
              className="object-contain mb-4"
            />
          </Link>
          <p className="text-sm">
            Lorem ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
          <p className="mt-2 text-sm">@Logo</p>
        </div>

        {/* Column 2: About Us */}
        <div>
          <h3 className="text-lg font-bold mb-4">About us</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/about" className="hover:text-gray-300">
                Muqecha
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-gray-300">
                About us
              </Link>
            </li>
            <li>
              <Link href="/games" className="hover:text-gray-300">
                Games
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gray-300">
                Contact us
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Us */}
        <div>
          <h3 className="text-lg font-bold mb-4">Contact us</h3>
          <p className="text-sm">Address: Mexico, Addis Ababa</p>
          <p className="text-sm mt-2">
            Email:{" "}
            <a
              href="mailto:yohanes.fikru@gmail.com"
              className="hover:text-gray-300"
            >
              yohanes.fikru@gmail.com
            </a>
          </p>
          <p className="text-sm mt-2">Phone: +251938040352</p>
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
      <div className="text-center mt-8 text-sm border-t border-white pt-4">
        Copyright © 2025 MUQECHA STUDIOS ALL RIGHTS RESERVED
      </div>
    </footer>
  );
};

export default Footer;
