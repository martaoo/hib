"use client";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { ChevronRight, PhoneCall, MapPinned } from "lucide-react";
import dynamic from "next/dynamic";

const LeafletMap = dynamic(() => import("../map/MapComponent"), { ssr: false });

const ContactUs = () => {
  return (
    <section className="bg-[#121116] text-white">
      <div>
        <main>
          <div className="flex flex-col md:flex-row items-center justify-center text-white pl-0">
            <div className="md:w-1/2 space-y-6 flex flex-col items-center space-y-6">
              <p className="flex items-center pt-16 ">
                Home{" "}
                <span>
                  <ChevronRight size={16} strokeWidth={2} />
                </span>
                <span className="text-red-500 "> Contact Us</span>
              </p>
              <h1 className="text-3xl text-red-500 md:text-3xl lg:text-4xl font-bold ">
                Reach Out to Muqecha Studios
              </h1>
              <p className="font-semibold text-sm text-center px-4 md:px-0">
                Have a question, idea, or collaboration in mind? Drop us a
                message — we’d love to hear from you!
              </p>
            </div>
          </div>
          <div className=" flex flex-col md:flex-row items-center justify-center mt-20 pl-0 w-full h-[400px]">
            <LeafletMap />
          </div>

          <div className="flex flex-row items-center justify-center space-x-30 mt-10">
            <div className="flex flex-col pr-16 border-r-2 border-red-500">
              <p>Follow Us</p>
              <div className="flex justify-center md:justify-start space-x-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-gray-300"
                >
                  <FaFacebookF size={15} />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-gray-300"
                >
                  <FaInstagram size={15} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-gray-300"
                >
                  <FaTwitter size={15} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-gray-300"
                >
                  <FaLinkedinIn size={15} />
                </a>
              </div>
            </div>
            <div className="flex flex-row px-16">
              <PhoneCall strokeWidth={1.25} />
              <p>+251938040352</p>
            </div>
            <div className="flex flex-row pl-16 border-l-2 border-red-500">
              <MapPinned strokeWidth={1.25} />
              <p>Mexico, Addis Ababa</p>
            </div>
          </div>
        </main>
      </div>
    </section>
  );
};

export default ContactUs;
