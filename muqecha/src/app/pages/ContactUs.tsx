"use client";
import { useState } from "react";
import type React from "react";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { ChevronRight, PhoneCall, MapPinned } from "lucide-react";
import { motion } from "framer-motion";
import { submitContactForm } from "@/services/api";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    success?: boolean;
    message?: string;
  }>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);
      setSubmitStatus({}); // Clear previous status

      console.log("Submitting form data:", formData);

      const result = await submitContactForm(formData);
      console.log("Form submission result:", result);

      setSubmitStatus({
        success: true,
        message: "Thank you for your message! We'll get back to you soon.",
      });

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitStatus({
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Failed to send your message. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);

      // Clear status after 5 seconds
      setTimeout(() => {
        setSubmitStatus({});
      }, 5000);
    }
  };

  return (
    <section className="bg-[#121116] text-white">
      <main>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-center"
        >
          <div className="md:w-1/2 space-y-6 flex flex-col items-center text-center md:text-left px-6">
            <p className="flex items-center pt-16 gap-1 text-sm font-medium font-body">
              Home{" "}
              <span>
                <ChevronRight size={16} strokeWidth={2} />
              </span>
              <span className="text-[#B30000] font-semibold">Contact Us</span>
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-[#B30000]">
              Reach Out to Muqecha Studios
            </h2>
            <p className="text-sm font-medium max-w-xl font-body">
              Have a question, idea, or collaboration in mind? Drop us a message
              — we&apos;d love to hear from you!
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="px-6"
        >
          <div className="flex justify-center mt-10">
            <form
              className="w-full max-w-3xl bg-[#B30000]/10 backdrop-blur-sm p-8 rounded-xl shadow-md border border-[#B30000]/30 font-body"
              onSubmit={handleSubmit}
            >
              {submitStatus.message && (
                <div
                  className={`mb-6 p-4 rounded-md ${
                    submitStatus.success
                      ? "bg-green-500/20 text-green-100"
                      : "bg-red-500/20 text-red-100"
                  }`}
                >
                  {submitStatus.message}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="text-sm font-semibold">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Abebe"
                    className="mt-2 w-full bg-transparent border-2 border-white rounded-md px-4 py-2 focus:ring-2 focus:ring-[#B30000] outline-none transition"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="text-sm font-semibold">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="kebede"
                    className="mt-2 w-full bg-transparent border-2 border-white rounded-md px-4 py-2 focus:ring-2 focus:ring-[#B30000] outline-none transition"
                    required
                  />
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="email" className="text-sm font-semibold">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@muqecha.com"
                  className="mt-2 w-full bg-transparent border-2 border-white rounded-md px-4 py-2 focus:ring-2 focus:ring-[#B30000] outline-none transition"
                  required
                />
              </div>

              <div className="mt-6">
                <label htmlFor="message" className="text-sm font-semibold">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here"
                  className="mt-2 w-full h-32 resize-none bg-transparent border-2 border-white rounded-md px-4 py-2 focus:ring-2 focus:ring-[#B30000] outline-none transition"
                  required
                />
              </div>

              <div className="mt-6 flex justify-end">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#B30000] text-white font-bold py-3 px-8 rounded-md hover:bg-red-600 transition duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-red-500 font-display disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Sending...
                    </span>
                  ) : (
                    "Get in Touch"
                  )}
                </Button>
              </div>
            </form>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center items-center mt-16 px-4"
        >
          <div className="text-center mt-6 mb-10">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-[#B30000] pb-4">
              Say Hello
            </h1>
            <p className="text-sm font-medium max-w-2xl mx-auto font-body">
              Whether it&apos;s feedback, partnership, or just saying hi —
              we&apos;re all ears. Let&apos;s connect!
            </p>
          </div>

          <div className="aspect-video rounded-2xl overflow-hidden shadow-lg shadow-[#B30000]/30 border border-[#B30000]/30">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d7880.757333904172!2d38.754078!3d9.029179!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zOcKwMDEnNDUuMCJOIDM4wrA0NScxNC43IkU!5e0!3m2!1sen!2set!4v1746139405520!5m2!1sen!2set"
              className="lg:w-200 h-full border-0 md:w-fill"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col bg-[#121116] md:flex-row items-center justify-center gap-10 py-16 text-center md:text-left px-6"
        >
          <div className="flex flex-col items-center md:items-start border-b-2 md:border-b-0 md:border-r-2 border-[#B30000] pb-6 md:pb-0 pr-0 md:pr-12">
            <p className="text-lg font-semibold font-body">Follow Us</p>
            <div className="flex space-x-4 mt-4">
              {[
                { url: "https://facebook.com", Icon: FaFacebookF },
                { url: "https://instagram.com", Icon: FaInstagram },
                { url: "https://twitter.com", Icon: FaTwitter },
                { url: "https://linkedin.com", Icon: FaLinkedinIn },
              ].map(({ url, Icon }, idx) => (
                <Link
                  key={idx}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full border border-white hover:bg-[#B30000] hover:border-[#B30000] transition duration-300"
                >
                  <Icon size={15} />
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 font-body">
            <PhoneCall strokeWidth={1.25} />
            <p className="font-medium">+251 938 040 352</p>
          </div>

          <div className="flex items-center gap-4 border-t-2 md:border-t-0 md:border-l-2 border-[#B30000] pt-6 md:pt-0 md:pl-12 font-body">
            <MapPinned strokeWidth={1.25} />
            <p className="font-medium">Mexico, Addis Ababa</p>
          </div>
        </motion.div>
      </main>
    </section>
  );
};

export default ContactUs;
