"use client";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import AppStoreButtons from "../components/AppStoreButtons";
import ServicesWeOffer from "../components/ServicesWeOffer";
import { motion } from "framer-motion";
import GameTimeline from "../components/Games-timline";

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

const HomeSection = () => {
  return (
    <section id="home" className="bg-[#121116] text-white">
      <div>
        <main>
          <motion.section
            className="flex flex-col md:flex-row items-center justify-between text-white pl-0"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Left Side */}
            <motion.div
              className="md:w-1/2 pt-8 space-y-6 flex flex-col items-center"
              variants={fadeInUp}
            >
              <h1 className="text-6xl md:text-5xl lg:text-6xl font-bold text-center md:text-left">
                Muqecha <span className="text-[#B30000]">Studios.</span>
              </h1>
              <p className="md:text-xl text-center">
                &quot;Grind spices together to fuse <br /> them into something
                better&quot;
              </p>
              <Link href="/about">
                <motion.div whileHover={{ scale: 1.05 }} variants={fadeInUp}>
                  <Button className="rounded-lg bg-[#B30000] hover:bg-transparent hover:border-2 border-[#C70039] transition duration-300 ease-in-out">
                    More Detail
                  </Button>
                </motion.div>
              </Link>
            </motion.div>

            {/* Right Side Image */}
            <motion.div
              className="md:w-1/2 p-0 md:mt-0 flex justify-center"
              variants={scaleIn}
            >
              <Image
                src="/hero-image.png"
                alt="Game Controller"
                width={500}
                height={500}
                className="object-contain"
              />
            </motion.div>
          </motion.section>
        </main>
      </div>

      {/* Currently Available Game */}
      <motion.section
        className="bg-[#121116] w-full py-12 md:py-20 text-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <motion.div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-[#B30000] text-center mb-8 md:mb-16"
            variants={fadeInUp}
          >
            Currently Available Game
          </motion.h2>

          <motion.div
            className="flex flex-col lg:flex-row gap-8 md:gap-12"
            variants={fadeIn}
          >
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
              <motion.div
                className="relative w-full max-w-md lg:max-w-none"
                whileHover={{ scale: 1.02 }}
                variants={fadeIn}
              >
                <Image
                  src="/lomi-image.png"
                  alt="Game"
                  width={600}
                  height={600}
                  className="object-contain rounded-lg shadow-lg w-full"
                />
              </motion.div>
            </div>
            <motion.div
              className="w-full lg:w-1/2 flex flex-col space-y-4 md:space-y-6"
              variants={fadeInUp}
            >
              <h2 className="font-bold text-lg md:text-xl">Game name: Lomi</h2>
              <h2 className="font-bold text-lg md:text-xl">
                Game genre: Action
              </h2>
              <div className="text-base md:text-lg lg:text-xl">
                <strong>Game synopsis:</strong> Lomi is a 3rd person shooter
                survival game about a girl named Hilaria in the Ethiopian
                holiday of <em>Timket</em>. She tries to survive bachelors
                pursuing to hitch her as it is the tradition in Timket. Will
                Hilaria finally find her freedom?
              </div>

              <motion.div className="pt-4 md:pt-6" whileHover={{ scale: 1.05 }}>
                <a href="#">
                  <Button className="rounded-lg bg-[#B30000] hover:bg-transparent hover:border-2 border-[#C70039] transition duration-300 ease-in-out">
                    More
                  </Button>
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Game Trailer Section */}
      <motion.section
        className="w-full max-w-7xl mx-auto px-4 md:px-6 py-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <motion.div className="flex flex-col items-center" variants={fadeInUp}>
          <h2 className="text-3xl md:text-4xl font-bold text-[#B30000] mb-10 text-center">
            Game Trailer
          </h2>
          <motion.div
            className="w-full max-w-5xl rounded-xl overflow-hidden shadow-lg"
            whileHover={{ scale: 1.01 }}
          >
            <iframe
              className="w-full aspect-video"
              src="https://www.youtube.com/embed/oCFDhJQgqa0"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </motion.div>

          <motion.div className="flex flex-col items-center justify-center p-4">
            <div className="mb-8 text-center">
              <h1 className="mb-2 text-3xl font-bold">Download Our App</h1>
              <p className="text-gray-400">Available on iOS and Android</p>
            </div>
            <AppStoreButtons />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Services */}
      <ServicesWeOffer />

      {/* Feature Games */}
      <motion.section
        className="mt-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <motion.h2
          className="text-center text-3xl md:text-4xl font-bold text-[#B30000] py-8"
          variants={fadeInUp}
        >
          Feature Games
        </motion.h2>
        <motion.h2
          className="max-w-2xl text-lg font-bold mx-auto text-white text-center"
          variants={fadeIn}
        >
          Check out some of our latest and most popular titles:
        </motion.h2>

        {/* <motion.div
          className="flex items-center justify-center my-10 px-4"
          variants={fadeInUp}
        >
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div key={i} whileHover={{ scale: 1.1 }}>
                <Image
                  src={`/img-${i}.png`}
                  alt={`Game ${i}`}
                  width={300}
                  height={300}
                  className="object-contain aspect-square object-cover rounded-lg"
                />
              </motion.div>
            ))}
          </div>
        </motion.div> */}
        <GameTimeline />
        <motion.div
          className="flex justify-center "
          whileHover={{ scale: 1.05 }}
        >
          <Link href="#">
            <Button className="rounded-lg bg-[#B30000] hover:bg-transparent hover:border-2 border-[#B30000] transition duration-300 ease-in-out">
              SEE ALL
            </Button>
          </Link>
        </motion.div>
      </motion.section>
    </section>
  );
};

export default HomeSection;
