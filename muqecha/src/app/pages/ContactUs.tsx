"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { ChevronRight, PhoneCall, MapPinned } from "lucide-react";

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
                <span className="text-[#B30000] "> Contact Us</span>
              </p>
              <h2 className="text-3xl text-[#B30000] md:text-3xl lg:text-4xl font-bold text-center md:text-left">
                Reach Out to Muqecha Studios
              </h2>
              <p className="font-semibold text-sm text-center px-4 md:px-0">
                Have a question, idea, or collaboration in mind? Drop us a
                message — we’d love to hear from you!
              </p>
            </div>
          </div>
          <div className="flex justify-center mt-20 w-full px-4">
            <div className="w-full max-w-5xl aspect-video rounded-lg shadow-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d7880.757333904172!2d38.754078!3d9.029179!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zOcKwMDEnNDUuMCJOIDM4wrA0NScxNC43IkU!5e0!3m2!1sen!2set!4v1746139405520!5m2!1sen!2set"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-16 mt-10">
            <div className="flex flex-col items-center md:items-start pr-0 md:pr-16 border-b-2 md:border-b-0 md:border-r-2 border-[#B30000] pb-8 md:pb-0">
              <p className="text-center md:text-left text-lg font-semibold">
                Follow Us
              </p>
              <div className="flex justify-center md:justify-start space-x-4 mt-4">
                <Link
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-gray-300"
                >
                  <FaFacebookF size={15} />
                </Link>
                <Link
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-gray-300"
                >
                  <FaInstagram size={15} />
                </Link>
                <Link
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-gray-300"
                >
                  <FaTwitter size={15} />
                </Link>
                <Link
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-gray-300"
                >
                  <FaLinkedinIn size={15} />
                </Link>
              </div>
            </div>

            <div className="flex flex-row items-center justify-center space-x-4 px-0 md:px-16">
              <PhoneCall strokeWidth={1.25} />
              <p className="text-center md:text-left">+251938040352</p>
            </div>

            <div className="flex flex-row items-center justify-center space-x-4 pl-0 md:pl-16 border-t-2 md:border-t-0 md:border-l-2 border-[#B30000] pt-8 md:pt-0">
              <MapPinned strokeWidth={1.25} />
              <p className="text-center md:text-left">Mexico, Addis Ababa</p>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex flex-col items-center justify-center mt-10  px-4 md:px-0">
              <h1 className="text-3xl text-[#B30000] md:text-3xl lg:text-4xl font-bold py-10">
                Say hello
              </h1>
              <p>
                Whether it’s feedback, partnership, or just saying hi — we’re
                all ears. Let’s connect!
              </p>
            </div>
            <div className="min-h-screen bg-[#121116] flex items-center justify-center">
              <form className="w-full max-w-3xl bg-[#B30000]/20 p-6 rounded-lg shadow-lg ">
                <div className="mt-4 text-white ">
                  <div className="flex flex-col md:flex-row md:space-x-6 space-y-6 md:space-y-0">
                    <div className="flex flex-col flex-1">
                      <label
                        htmlFor="first-name"
                        className="text-sm text-white font-semibold text-gray-700"
                      >
                        First Name
                      </label>
                      <input
                        type="text"
                        id="first-name"
                        className="border-2 border-white-500 rounded-md px-4 py-2 mt-2 focus:ring-2 focus:ring-red-300 outline-none"
                        placeholder="First Name"
                      />
                    </div>
                    <div className="flex flex-col flex-1">
                      <label
                        htmlFor="last-name"
                        className="text-sm text-white font-semibold text-gray-700"
                      >
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="last-name"
                        className="border-2 border-white rounded-md px-4 py-2 mt-2 focus:ring-2 focus:ring-red-300 outline-none"
                        placeholder="Last Name"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col mt-6">
                    <label
                      htmlFor="email"
                      className="text-sm text-white font-semibold text-gray-700"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="border-2 border-white rounded-md px-4 py-2 mt-2 focus:ring-2 focus:ring-red-300 outline-none w-full"
                      placeholder="Email"
                    />
                  </div>

                  <div className="flex flex-col mt-6">
                    <label
                      htmlFor="message"
                      className="text-sm text-white font-semibold text-gray-700"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      className="border-2 border-white rounded-md px-4 py-2 mt-2 focus:ring-2 focus:ring-red-300 outline-none w-full h-32 resize-none"
                      placeholder="Write your message here"
                    />
                  </div>

                  <div className="mt-6 flex justify-end">
                    <Button
                      type="submit"
                      className="bg-[#B30000] text-white font-bold py-3 px-8 rounded-md hover:bg-red-600 transition duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-red-500"
                    >
                      Get in Touch
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    </section>
  );
};

export default ContactUs;
