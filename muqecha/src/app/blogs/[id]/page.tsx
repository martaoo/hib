"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Calendar,
  Clock,
  User,
  ArrowLeft,
  ImageIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { fetchBlogById } from "@/services/api";

interface Blog {
  id: number;
  title: string;
  content: string;
  image?: string;
  adminId: number;
  createdAt: string;
  updatedAt: string;
  author?: {
    id: number;
    username: string;
    email: string;
  };
}

// Utility function for relative time formatting
const getRelativeTime = (dateString: string): string => {
  const now = new Date();
  const date = new Date(dateString);
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return "Just now";
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes === 1 ? "" : "s"} ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours === 1 ? "" : "s"} ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return `${diffInDays} day${diffInDays === 1 ? "" : "s"} ago`;
  }

  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) {
    return `${diffInWeeks} week${diffInWeeks === 1 ? "" : "s"} ago`;
  }

  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return `${diffInMonths} month${diffInMonths === 1 ? "" : "s"} ago`;
  }

  const diffInYears = Math.floor(diffInDays / 365);
  return `${diffInYears} year${diffInYears === 1 ? "" : "s"} ago`;
};

// Blog Image Component
const BlogImage = ({
  blog,
  className = "",
}: {
  blog: Blog;
  className?: string;
}) => {
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const getImageSource = () => {
    if (imageError || !blog.image) {
      return null;
    }

    if (blog.image.startsWith("http")) {
      return blog.image;
    } else if (blog.image.startsWith("/")) {
      return blog.image;
    } else {
      return `/images/${blog.image}`;
    }
  };

  const imageSource = getImageSource();

  if (!imageSource) {
    const colors = [
      "from-red-500 to-red-600",
      "from-blue-500 to-blue-600",
      "from-green-500 to-green-600",
      "from-yellow-500 to-yellow-600",
      "from-purple-500 to-purple-600",
      "from-pink-500 to-pink-600",
    ];
    const gradientClass = colors[blog.id % colors.length];

    return (
      <div
        className={`${className} bg-gradient-to-br ${gradientClass} flex items-center justify-center text-white font-bold relative overflow-hidden`}
      >
        <div className="text-center z-10">
          <ImageIcon className="w-16 h-16 mx-auto mb-2 opacity-80" />
          <p className="text-lg opacity-90">Blog #{blog.id}</p>
        </div>
        <div className="absolute inset-0 bg-black/10"></div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 bg-gray-800 animate-pulse flex items-center justify-center z-10">
          <ImageIcon className="w-16 h-16 text-gray-600" />
        </div>
      )}
      <Image
        src={imageSource || "/placeholder.svg"}
        alt={blog.title}
        fill
        className="object-cover"
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setImageError(true);
          setIsLoading(false);
        }}
        sizes="100vw"
      />
    </div>
  );
};

export default function BlogDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadBlog = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const blogId = Number.parseInt(id as string);
        const data = await fetchBlogById(blogId);
        setBlog(data);
      } catch (error) {
        console.error("Failed to load blog:", error);
        setError("Failed to load the blog post. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      loadBlog();
    }
  }, [id]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="bg-[#121116] text-white min-h-screen py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="h-8 bg-gray-800 w-1/3 rounded animate-pulse mb-4" />
          <div className="h-12 bg-gray-800 w-2/3 rounded animate-pulse mb-8" />
          <div className="h-64 bg-gray-800 rounded animate-pulse mb-8" />
          <div className="space-y-4">
            <div className="h-4 bg-gray-800 rounded animate-pulse" />
            <div className="h-4 bg-gray-800 rounded animate-pulse" />
            <div className="h-4 bg-gray-800 rounded animate-pulse w-4/5" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-[#121116] text-white min-h-screen py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-bold text-[#B30000] mb-4">Error</h2>
          <p className="mb-6">{error}</p>
          <div className="space-x-4">
            <button
              onClick={() => router.back()}
              className="bg-gray-700 px-6 py-2 rounded-md hover:bg-gray-600 transition"
            >
              Go Back
            </button>
            <Link
              href="/blogs"
              className="bg-[#B30000] px-6 py-2 rounded-md hover:bg-red-700 transition inline-block"
            >
              All Blogs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return null;
  }

  return (
    <section className="bg-[#121116] text-white min-h-screen py-16 px-4 font-body">
      <div className="container mx-auto max-w-4xl">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-[#B30000] hover:text-red-400 transition-colors font-medium"
          >
            <ArrowLeft size={20} />
            Back to Blogs
          </button>
        </motion.div>

        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-1 text-sm font-medium mb-8"
        >
          <Link href="/" className="hover:text-[#B30000]">
            Home
          </Link>
          <ChevronRight size={16} strokeWidth={2} />
          <Link href="/blogs" className="hover:text-[#B30000]">
            News
          </Link>
          <ChevronRight size={16} strokeWidth={2} />
          <span className="text-[#B30000] font-semibold truncate max-w-[200px]">
            {blog.title}
          </span>
        </motion.div>

        {/* Blog Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight">
            {blog.title}
          </h1>

          {/* Blog Meta */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300 mb-8">
            <div className="flex items-center gap-2">
              <User size={16} />
              <span className="font-medium">
                {blog.author?.username || "Admin"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>{formatDate(blog.createdAt)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span className="text-[#B30000] font-medium">
                {getRelativeTime(blog.createdAt)}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Featured Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-12 rounded-xl overflow-hidden shadow-2xl shadow-black/30"
        >
          <BlogImage blog={blog} className="w-full h-[400px] md:h-[500px]" />
        </motion.div>

        {/* Blog Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="prose prose-lg prose-invert max-w-none mb-12"
        >
          <div
            className="text-lg leading-relaxed"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </motion.div>

        {/* Back to Blogs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center border-t border-gray-800 pt-12"
        >
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 bg-[#B30000] px-8 py-4 rounded-lg hover:bg-red-700 transition font-medium text-lg"
          >
            <ArrowLeft size={20} />
            Back to All News
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
