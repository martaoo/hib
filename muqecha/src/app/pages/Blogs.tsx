"use client";

import type React from "react";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { ChevronRight, Search } from "lucide-react";
import { motion } from "framer-motion";
import { fetchBlogs } from "@/app/services/api";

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

interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  readTime: string;
  imageUrl: string;
  createdAt: string;
}

const Blogs = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [featuredBlogs, setFeaturedBlogs] = useState<Blog[]>([]);
  const [recentBlogs, setRecentBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        setIsLoading(true);
        const data = await fetchBlogs(1, 20);

        // Separate featured and recent blogs
        const featured = data.blogs.slice(0, 2);
        const recent = data.blogs.slice(2, 8);

        setBlogs(data.blogs);
        setFeaturedBlogs(featured);
        setRecentBlogs(recent);
      } catch (error) {
        console.error("Failed to load blogs:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadBlogs();
  }, []);

  // Filter blogs based on search query
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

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
            value={searchQuery}
            onChange={handleSearch}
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
          {isLoading ? (
            // Loading skeleton
            [1, 2].map((item) => (
              <motion.div key={item} className="space-y-5" variants={fadeInUp}>
                <div className="rounded-xl overflow-hidden bg-gray-800 h-64 animate-pulse" />
                <div className="h-6 bg-gray-800 rounded w-1/4 animate-pulse" />
                <div className="h-8 bg-gray-800 rounded w-3/4 animate-pulse" />
                <div className="h-20 bg-gray-800 rounded animate-pulse" />
              </motion.div>
            ))
          ) : featuredBlogs.length > 0 ? (
            featuredBlogs.map((blog) => (
              <motion.div
                key={blog.id}
                className="space-y-5"
                variants={fadeInUp}
              >
                <Link href={`/blogs/${blog.slug}`}>
                  <motion.div className="rounded-xl overflow-hidden group shadow-lg transition-transform duration-300 hover:scale-[1.02] relative">
                    <Image
                      src={blog.imageUrl || `/blog-1.png`}
                      alt={blog.title}
                      width={600}
                      height={300}
                      className="w-full object-cover group-hover:brightness-90 transition"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </motion.div>
                </Link>

                <div className="flex items-center gap-4 text-sm font-medium">
                  <span className="bg-[#B30000] text-white px-4 py-1 rounded font-body">
                    {blog.author}
                  </span>
                  <span className="text-gray-400">· {blog.readTime}</span>
                </div>

                <Link href={`/blogs/${blog.slug}`}>
                  <h2 className="text-2xl font-display font-bold hover:text-[#B30000] transition-colors">
                    {blog.title}
                  </h2>
                </Link>

                <p className="text-justify leading-relaxed font-body">
                  {blog.excerpt}
                </p>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12">
              <p>No blog posts found.</p>
            </div>
          )}
        </motion.div>

        {/* Right Mini Posts */}
        <motion.div
          className="flex-1 flex flex-col gap-y-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {isLoading ? (
            // Loading skeleton for mini posts
            Array(6)
              .fill(0)
              .map((_, index) => (
                <motion.div
                  key={index}
                  className="flex gap-4"
                  variants={fadeInUp}
                >
                  <div className="overflow-hidden rounded-xl w-1/3 md:w-[200px] bg-gray-800 h-32 animate-pulse" />
                  <div className="flex flex-col justify-center gap-2 flex-1">
                    <div className="h-6 bg-gray-800 rounded w-1/4 animate-pulse" />
                    <div className="h-8 bg-gray-800 rounded w-3/4 animate-pulse" />
                  </div>
                </motion.div>
              ))
          ) : recentBlogs.length > 0 ? (
            recentBlogs.map((blog) => (
              <motion.div
                key={blog.id}
                className="flex gap-4 group transition-transform duration-300 hover:scale-[1.015]"
                variants={fadeInUp}
              >
                <Link
                  href={`/blogs/${blog.slug}`}
                  className="overflow-hidden rounded-xl w-1/3 md:w-[200px]"
                >
                  <Image
                    src={blog.imageUrl || `/img-1.png`}
                    alt={blog.title}
                    width={200}
                    height={150}
                    className="object-cover w-full h-full transition duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-col justify-center gap-2">
                  <div className="flex items-center gap-3 text-sm font-body font-medium">
                    <span className="bg-[#B30000] px-3 py-0.5 text-white rounded">
                      {blog.author}
                    </span>
                    <span className="text-gray-400">· {blog.readTime}</span>
                  </div>
                  <Link href={`/blogs/${blog.slug}`}>
                    <h3 className="font-body text-sm md:text-base font-semibold leading-snug group-hover:text-[#B30000] transition-colors">
                      {blog.title}
                    </h3>
                  </Link>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12">
              <p>No recent posts found.</p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Blogs;
