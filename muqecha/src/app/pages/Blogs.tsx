"use client";

import Image from "next/image";
import { Input } from "@/components/ui/input";
import { ChevronRight, Search } from "lucide-react";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

const Blogs = () => {
  return (
    <section className="bg-[#121116] text-white py-16 px-4 font-body">
      {/* Header */}
      <motion.div
        className="container mx-auto text-center space-y-6"
        initial="hidden"
        animate="visible"
        variants={stagger}
      >
        <motion.p
          className="flex items-center justify-center gap-1 text-sm font-medium"
          variants={fadeInUp}
        >
          Home <ChevronRight size={16} strokeWidth={2} />
          <span className="text-[#B30000] font-semibold">News</span>
        </motion.p>

        <motion.h2
          className="text-3xl md:text-4xl font-display font-bold text-[#B30000] relative inline-block"
          variants={fadeInUp}
        >
          <span className="relative z-10">
            Latest From the Muqecha Chronicles
          </span>
          <motion.span
            className="absolute left-0 bottom-0 w-full h-1 bg-[#B30000] z-0"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            style={{ transformOrigin: "left" }}
          />
        </motion.h2>

        <motion.p
          className="text-sm md:text-base font-medium max-w-2xl mx-auto"
          variants={fadeInUp}
        >
          Stay in the loop with behind-the-scenes updates, dev diaries, design
          deep-dives, and all things Muqecha. From epic game drops to creative
          chaos in the studio — this is where the magic gets documented.
        </motion.p>

        {/* Search */}
        <motion.div
          className="relative max-w-md mx-auto mt-4"
          variants={fadeInUp}
        >
          <Input
            type="text"
            placeholder="Search"
            className="peer w-full border-2 border-[#B30000] text-white pl-10 placeholder:text-white focus:outline-none focus:ring-2 focus:ring-[#B30000] bg-transparent"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white peer-focus:hidden" />
        </motion.div>
      </motion.div>

      {/* Blog Section */}
      <div className="container mx-auto flex flex-col lg:flex-row gap-12 mt-20">
        {/* Left Blog Posts */}
        <motion.div
          className="flex-1 space-y-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {[1, 2].map((item) => (
            <motion.div key={item} className="space-y-5" variants={fadeInUp}>
              <motion.div className="rounded-xl overflow-hidden group shadow-lg transition-transform duration-300 hover:scale-[1.02] relative">
                <Image
                  src={`/blog-${item}.png`}
                  alt={`news-${item}`}
                  width={600}
                  height={300}
                  className="w-full object-cover group-hover:brightness-90 transition"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>

              <div className="flex items-center gap-4 text-sm font-medium">
                <span className="bg-[#B30000] text-white px-4 py-1 rounded font-body">
                  Author
                </span>
                <span className="text-gray-400">· 5 min</span>
              </div>

              <h2 className="text-2xl font-display font-bold hover:text-[#B30000] transition-colors">
                News Header Goes Here
              </h2>

              <p className="text-justify leading-relaxed font-body">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem
                voluptatibus, velit, cumque, accusantium nobis autem distinctio
                doloremque sed voluptatem atque.
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Right Mini Posts */}
        <motion.div
          className="flex-1 flex flex-col gap-y-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <motion.div
              key={item}
              className="flex gap-4 group transition-transform duration-300 hover:scale-[1.015]"
              variants={fadeInUp}
            >
              <div className="overflow-hidden rounded-xl w-1/3 md:w-[200px]">
                <Image
                  src={`/img-${item}.png`}
                  alt={`news-img-${item}`}
                  width={200}
                  height={150}
                  className="object-cover w-full h-full transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center gap-2">
                <div className="flex items-center gap-3 text-sm font-body font-medium">
                  <span className="bg-[#B30000] px-3 py-0.5 text-white rounded">
                    Author
                  </span>
                  <span className="text-gray-400">· 5 min</span>
                </div>
                <h3 className="font-body text-sm md:text-base font-semibold leading-snug group-hover:text-[#B30000] transition-colors">
                  News Header goes here Lorem ipsum dolor sit amet.
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Blogs;
