"use client";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import AppStoreButtons from "../components/AppStoreButtons";
import ServicesWeOffer from "../components/ServicesWeOffer";
import { motion } from "framer-motion";
import GameTimeline from "../components/Games-timline";
import { montserrat, poppins, openSans } from "@/lib/fonts";
import { useEffect, useState } from "react";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// Floating animation for interactive elements
const float = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Number.POSITIVE_INFINITY,
      repeatType: "loop",
      ease: "easeInOut",
    },
  },
};

const pulse = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [0.7, 1, 0.7],
    transition: {
      duration: 3,
      repeat: Number.POSITIVE_INFINITY,
      repeatType: "loop",
      ease: "easeInOut",
    },
  },
};

const HomeSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    // Set initial window size
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    // Update window size on resize
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    // Track mouse position for parallax effect
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Calculate parallax effect based on mouse position
  const calculateParallax = (depth = 20) => {
    if (windowSize.width < 768) return { x: 0, y: 0 }; // Disable on mobile

    const x = (mousePosition.x - windowSize.width / 2) / depth;
    const y = (mousePosition.y - windowSize.height / 2) / depth;

    return { x, y };
  };

  return (
    <section
      id="home"
      className={`bg-[#121116] text-white ${openSans.className}`}
    >
      {/* Enhanced Hero Section with interactive elements */}
      <div className="container mx-auto px-4 py-16 md:py-24 overflow-hidden">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-12"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Left Side - Improved spacing and alignment */}
          <motion.div className="md:w-1/2 space-y-8 z-10" variants={fadeInUp}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1
                className={`text-5xl sm:text-6xl md:text-7xl font-bold ${montserrat.className}`}
              >
                Muqecha <span className="text-[#B30000]">Studios.</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className={`text-xl md:text-2xl ${poppins.className}`}>
                &quot;Grind spices together to fuse them into something
                better&quot;
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-4 pt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link href="/about">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button className="rounded-lg border-2 border-[#B30000] bg-[#B30000] hover:bg-black hover:text-white text-white px-6 py-5 sm:px-8 sm:py-6 text-base sm:text-lg">
                    Discover Our Story
                  </Button>
                </motion.div>
              </Link>
              <Link href="/games">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outline"
                    className="rounded-lg border-2 border-[#B30000] text-white hover:bg-white hover:text-[#B30000] px-6 py-5 sm:px-8 sm:py-6 text-base sm:text-lg"
                  >
                    Our Games
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Side - Enhanced Interactive Hero Image with Mobile Fixes */}
          <motion.div
            className="w-full md:w-1/2 relative"
            variants={scaleIn}
            style={{ perspective: 1000 }}
          >
            <motion.div
              className="relative w-full h-[320px] xs:h-[380px] sm:h-[420px] md:h-[500px] rounded-2xl overflow-hidden"
              style={{
                transformStyle:
                  windowSize.width >= 768 ? "preserve-3d" : "flat",
                transform:
                  windowSize.width >= 768
                    ? `rotateY(${
                        calculateParallax(100).x
                      }deg) rotateX(${-calculateParallax(100).y}deg)`
                    : "none",
              }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              {/* Main hero image with enhanced styling */}
              <Image
                src="/hero-image.png"
                alt="Game Controller"
                fill
                className="object-cover object-center z-10"
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />

              {/* Overlay gradient for depth - adjusted for mobile */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#121116]/40 via-[#121116]/10 to-transparent z-20 sm:from-[#121116]/60 sm:via-[#121116]/20 md:from-[#121116]/90 md:via-[#121116]/40"></div>

              {/* Interactive floating elements - hidden on mobile for better performance */}
              <motion.div
                className="absolute top-[20%] right-[15%] w-8 h-8 sm:w-12 sm:h-12 md:w-24 md:h-24 rounded-full bg-[#B30000]/30 blur-md z-0 hidden xs:block"
                variants={float}
                animate="animate"
              ></motion.div>

              <motion.div
                className="absolute bottom-[25%] left-[20%] w-10 h-10 sm:w-16 sm:h-16 md:w-32 md:h-32 rounded-full bg-[#B30000]/20 blur-md z-0 hidden xs:block"
                variants={float}
                animate="animate"
                style={{ animationDelay: "1s" }}
              ></motion.div>

              {/* Interactive game elements - visible on all screens but smaller on mobile */}
              <motion.div
                className="absolute top-[10%] left-[10%] z-30"
                style={{
                  x: windowSize.width >= 640 ? calculateParallax(10).x : 0,
                  y: windowSize.width >= 640 ? calculateParallax(10).y : 0,
                }}
              >
                <motion.div
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-1 sm:p-2 border border-white/20"
                  whileHover={{ scale: 1.1 }}
                  variants={pulse}
                  animate="animate"
                >
                  <svg
                    width={windowSize.width < 640 ? 24 : 40}
                    height={windowSize.width < 640 ? 24 : 40}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B30000"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="rounded"
                  >
                    <rect x="2" y="6" width="20" height="12" rx="6" />
                    <circle cx="8" cy="12" r="1" />
                    <circle cx="16" cy="12" r="1" />
                  </svg>
                </motion.div>
              </motion.div>

              <motion.div
                className="absolute bottom-[20%] right-[15%] z-30"
                style={{
                  x: windowSize.width >= 640 ? calculateParallax(-15).x : 0,
                  y: windowSize.width >= 640 ? calculateParallax(-15).y : 0,
                }}
              >
                <motion.div
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-1 sm:p-2 border border-white/20"
                  whileHover={{ scale: 1.1 }}
                  variants={pulse}
                  animate="animate"
                  style={{ animationDelay: "1.5s" }}
                >
                  <svg
                    width={windowSize.width < 640 ? 28 : 50}
                    height={windowSize.width < 640 ? 28 : 50}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B30000"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="rounded"
                  >
                    <rect x="2" y="6" width="20" height="12" rx="6" />
                    <circle cx="8" cy="12" r="1" />
                    <circle cx="16" cy="12" r="1" />
                  </svg>
                </motion.div>
              </motion.div>

              {/* Animated play button - always visible and properly sized for all screens */}
              <motion.div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <motion.div
                  className="w-10 h-10 xs:w-12 xs:h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-[#B30000] rounded-full flex items-center justify-center cursor-pointer shadow-lg"
                  variants={pulse}
                  animate="animate"
                  style={{ animationDelay: "0.5s" }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-3 h-3 xs:w-4 xs:h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white ml-0.5"
                  >
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                  </svg>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Currently Available Game */}
      <motion.section
        className="py-16 md:py-20 relative"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        {/* Background gradient for visual interest */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#121116] via-[#1A1A20] to-[#121116] pointer-events-none"></div>

        <div className="container mx-auto px-4 relative">
          <motion.div
            className="flex flex-col items-center mb-12 md:mb-16"
            variants={fadeInUp}
          >
            <div className="inline-block px-6 py-2 bg-[#B30000]/20 rounded-full mb-4">
              <span className="text-[#B30000] font-semibold">
                FEATURED RELEASE
              </span>
            </div>
            <h2
              className={`text-3xl sm:text-4xl md:text-4xl font-bold text-white mb-4 text-center ${montserrat.className}`}
            >
              Currently Available Game
            </h2>
            <div className="w-24 h-1 bg-[#B30000]"></div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center"
            variants={fadeIn}
          >
            {/* Game showcase - Left side (5 columns) */}
            <motion.div
              className="lg:col-span-5 relative"
              whileHover={{ scale: 1.02 }}
              variants={fadeIn}
            >
              <div className="relative aspect-[4/4] rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(179,0,0,0.3)]">
                <Image
                  src="/Lomi CloseUp smile.png"
                  alt="Lomi Game"
                  fill
                  className="object-cover "
                />
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="inline-block px-3 py-1 bg-[#B30000] rounded-md text-sm font-bold mb-2">
                    NEW RELEASE
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Game details - Right side (7 columns) */}
            <motion.div
              className="lg:col-span-7 flex flex-col space-y-6"
              variants={fadeInUp}
            >
              <div className="space-y-2">
                <h3
                  className={`text-3xl sm:text-4xl md:text-5xl font-bold ${montserrat.className}`}
                >
                  Lomi
                </h3>
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-2">
                  <span className="px-3 py-1 bg-[#1E1E24] rounded-full text-sm">
                    Action
                  </span>
                  <span className="px-3 py-1 bg-[#1E1E24] rounded-full text-sm">
                    Survival
                  </span>
                  <span className="px-3 py-1 bg-[#1E1E24] rounded-full text-sm">
                    3rd Person
                  </span>
                </div>
              </div>

              <p
                className={`text-base sm:text-lg text-gray-300 leading-relaxed ${poppins.className}`}
              >
                <strong>Game synopsis:</strong> Lomi is a 3rd person shooter
                survival game about a girl named Hilaria in the Ethiopian
                holiday of <em>Timket</em>. She tries to survive bachelors
                pursuing to hitch her as it is the tradition in Timket. Will
                Hilaria finally find her freedom?
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-4">
                <div className="space-y-2">
                  <h4 className="text-sm text-gray-400">PLATFORMS</h4>
                  <p className="text-lg">PC, Mobile, Console</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm text-gray-400">RELEASE DATE</h4>
                  <p className="text-lg">January 2025</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm text-gray-400">PLAYERS</h4>
                  <p className="text-lg">Single Player</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm text-gray-400">AGE RATING</h4>
                  <p className="text-lg">3+</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 sm:gap-4 pt-4">
                <Link href="/games/detail">
                  <Button className="rounded-lg bg-[#B30000] hover:bg-white hover:text-[#B30000] text-white px-4 sm:px-8 py-5 sm:py-6 text-base sm:text-lg">
                    Game Details
                  </Button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* App Download Section - Enhanced with better visual design and mobile responsiveness */}
      <motion.section
        className="py-16 md:py-20 relative overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        <div className="absolute inset-0 bg-[#121116] opacity-50"></div>
        <div className="absolute -left-20 top-0 w-64 h-64 rounded-full bg-[#B30000]/20 blur-3xl"></div>
        <div className="absolute -right-20 bottom-0 w-64 h-64 rounded-full bg-[#B30000]/20 blur-3xl"></div>

        <div className="container mx-auto px-4 relative">
          <motion.div
            className="max-w-2xl mx-auto text-center space-y-6 md:space-y-8"
            variants={fadeInUp}
          >
            <h2
              className={`text-3xl sm:text-4xl md:text-4xl font-bold ${montserrat.className}`}
            >
              Download Our App
            </h2>
            <p
              className={`text-base sm:text-xl text-gray-300 ${poppins.className}`}
            >
              Get exclusive access to game updates, special offers, and
              behind-the-scenes content
            </p>

            {/* Fixed AppStoreButtons component with proper mobile alignment */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <AppStoreButtons />
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Services Section */}
      <ServicesWeOffer />

      {/* Feature Games Section - Enhanced with better spacing */}
      <motion.section
        className="py-16 md:py-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4">
          <motion.div
            className="flex flex-col items-center mb-12 md:mb-16"
            variants={fadeInUp}
          >
            <div className="inline-block px-6 py-2 bg-[#B30000]/20 rounded-full mb-4">
              <span className="text-[#B30000] font-semibold">
                OUR PORTFOLIO
              </span>
            </div>
            <h2
              className={`text-3xl sm:text-4xl md:text-4xl font-bold text-white mb-4 text-center ${montserrat.className}`}
            >
              Featured Games
            </h2>
            <p
              className={`text-base sm:text-xl text-gray-300 max-w-2xl text-center ${poppins.className}`}
            >
              Check out some of our latest and most popular titles that showcase
              our creative vision and technical expertise
            </p>
            <div className="w-24 h-1 bg-[#B30000] mt-4"></div>
          </motion.div>

          <GameTimeline />

          <motion.div className="flex justify-center mt-12" variants={fadeInUp}>
            <Link href="/games">
              <Button className="rounded-lg bg-[#B30000] hover:border-2 hover:border-[#B30000] text-white px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg">
                View All Games
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* New Call-to-Action Section */}
      <motion.section
        className="py-16 md:py-20 bg-gradient-to-r from-[#121116] to-[#121116]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-[#1E1E24] rounded-2xl p-6 sm:p-8 md:p-12 shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
            <motion.div
              className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8"
              variants={fadeInUp}
            >
              <div className="md:w-2/3 space-y-4">
                <h2
                  className={`text-2xl sm:text-3xl md:text-4xl font-bold text-center md:text-left ${montserrat.className}`}
                >
                  Ready to collaborate?
                </h2>
                <p
                  className={`text-base sm:text-lg text-gray-300 text-center md:text-left ${poppins.className}`}
                >
                  Whether you&apos;re looking for game development services or
                  partnership opportunities, we&apos;d love to hear from you.
                </p>
              </div>
              <div className="md:w-1/3 flex justify-center md:justify-end w-full">
                <Link href="/contact" className="w-full md:w-auto">
                  <Button className="rounded-lg bg-[#B30000] hover:bg-[#8A0000] text-white px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg w-full">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </section>
  );
};

export default HomeSection;
