"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import {
  ChevronRight,
  Search,
  RefreshCw,
  AlertCircle,
  ImageIcon,
  ChevronLeft,
  MoreHorizontal,
} from "lucide-react";
import { motion } from "framer-motion";
import { fetchBlogs } from "@/services/api";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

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

// Inline Pagination Component
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className = "",
}: PaginationProps) {
  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, "...");
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push("...", totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  if (totalPages <= 1) return null;

  const visiblePages = getVisiblePages();

  return (
    <nav
      className={`flex items-center justify-center space-x-2 ${className}`}
      aria-label="Pagination"
    >
      {/* Previous Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`flex items-center justify-center w-10 h-10 rounded-lg border transition-all duration-200 hover:bg-gray-800 hover:border-gray-600 ${
          currentPage === 1
            ? "border-gray-700 text-gray-500 cursor-not-allowed"
            : "border-gray-600 text-white hover:text-[#B30000]"
        }`}
        aria-label="Previous page"
      >
        <ChevronLeft size={18} />
      </button>

      {/* Page Numbers */}
      {visiblePages.map((page, index) => {
        if (page === "...") {
          return (
            <span
              key={`ellipsis-${index}`}
              className="flex items-center justify-center w-10 h-10 text-gray-400"
              aria-hidden="true"
            >
              <MoreHorizontal size={18} />
            </span>
          );
        }

        const pageNumber = page as number;
        const isActive = pageNumber === currentPage;

        return (
          <button
            key={pageNumber}
            onClick={() => onPageChange(pageNumber)}
            className={`flex items-center justify-center w-10 h-10 rounded-lg border font-medium transition-all duration-200 hover:scale-105 active:scale-95 ${
              isActive
                ? "bg-[#B30000] border-[#B30000] text-white shadow-lg shadow-[#B30000]/25"
                : "border-gray-600 text-white hover:bg-gray-800 hover:border-gray-500 hover:text-[#B30000]"
            }`}
            aria-label={`Page ${pageNumber}`}
            aria-current={isActive ? "page" : undefined}
          >
            {pageNumber}
          </button>
        );
      })}

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`flex items-center justify-center w-10 h-10 rounded-lg border transition-all duration-200 hover:bg-gray-800 hover:border-gray-600 ${
          currentPage === totalPages
            ? "border-gray-700 text-gray-500 cursor-not-allowed"
            : "border-gray-600 text-white hover:text-[#B30000]"
        }`}
        aria-label="Next page"
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}

// Inline Pagination Info Component
interface PaginationInfoProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  className?: string;
}

function PaginationInfo({
  currentPage,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  totalPages,
  totalItems,
  itemsPerPage,
  className = "",
}: PaginationInfoProps) {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className={`text-sm text-gray-400 text-center ${className}`}>
      Showing <span className="font-medium text-white">{startItem}</span> to{" "}
      <span className="font-medium text-white">{endItem}</span> of{" "}
      <span className="font-medium text-[#B30000]">{totalItems}</span> blogs
    </div>
  );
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

// Enhanced Image Component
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
    // Fallback colored div with better styling
    const colors = [
      "from-red-500 to-red-600",
      "from-blue-500 to-blue-600",
      "from-green-500 to-green-600",
      "from-yellow-500 to-yellow-600",
      "from-purple-500 to-purple-600",
      "from-pink-500 to-pink-600",
      "from-indigo-500 to-indigo-600",
      "from-teal-500 to-teal-600",
    ];
    const gradientClass = colors[blog.id % colors.length];

    return (
      <div
        className={`${className} bg-gradient-to-br ${gradientClass} flex items-center justify-center text-white font-bold relative overflow-hidden`}
      >
        <div className="text-center z-10">
          <ImageIcon className="w-8 h-8 mx-auto mb-1 opacity-80" />
          <p className="text-xs opacity-90">Blog #{blog.id}</p>
        </div>
        <div className="absolute inset-0 bg-black/10"></div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 bg-gray-800 animate-pulse flex items-center justify-center z-10">
          <ImageIcon className="w-8 h-8 text-gray-600" />
        </div>
      )}
      <Image
        src={imageSource || "/placeholder.svg"}
        alt={blog.title}
        fill
        className="object-cover transition-all duration-300 hover:scale-105"
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setImageError(true);
          setIsLoading(false);
        }}
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );
};

const Blogs = () => {
  // const [allBlogs, setAllBlogs] = useState<Blog[]>([]);
  const [featuredBlogs, setFeaturedBlogs] = useState<Blog[]>([]);
  const [recentBlogs, setRecentBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalBlogs, setTotalBlogs] = useState(0);
  const blogsPerPage = 10;

  const loadBlogs = async (page = 1) => {
    try {
      setIsLoading(true);
      setError(null);

      console.log("Loading blogs for page:", page);
      const data = await fetchBlogs(page, blogsPerPage);
      console.log("Paginated blog data:", data);

      if (!data.blogs || data.blogs.length === 0) {
        if (page === 1) {
          setError("No blogs available");
        }
        return;
      }

      // Sort blogs by creation date (most recent first)
      const sortedBlogs = [...data.blogs].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

      // setAllBlogs(sortedBlogs);
      setTotalBlogs(data.total);
      setTotalPages(data.totalPages);
      setCurrentPage(data.currentPage);

      // Split current page blogs into featured (3) and recent (7)
      const featured = sortedBlogs.slice(0, 3);
      const recent = sortedBlogs.slice(3, 10);

      setFeaturedBlogs(featured);
      setRecentBlogs(recent);

      console.log("Featured blogs (most recent):", featured);
      console.log("Recent blogs:", recent);
      console.log("Pagination info:", {
        total: data.total,
        totalPages: data.totalPages,
        currentPage: data.currentPage,
      });
    } catch (error) {
      console.error("Error loading blogs:", error);
      setError("Failed to load blogs");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadBlogs(currentPage);
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getExcerpt = (content: string, maxLength = 100) => {
    const plainText = content.replace(/<[^>]*>/g, "");
    return plainText.length > maxLength
      ? plainText.substring(0, maxLength) + "..."
      : plainText;
  };

  // Filter blogs based on search query
  const filteredFeatured = featuredBlogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRecent = recentBlogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="bg-[#121116] text-white py-16 px-4 font-body">
      {/* Header */}
      <motion.div
        className="container mx-auto text-center space-y-6 mb-20"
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
        <motion.div className="relative max-w-md mx-auto" variants={fadeInUp}>
          <Input
            type="text"
            placeholder="Search blogs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="peer w-full border-2 border-[#B30000] text-white pl-10 placeholder:text-white focus:outline-none focus:ring-2 focus:ring-[#B30000] bg-transparent"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white" />
        </motion.div>

        {/* Pagination Info */}
        {!isLoading && !error && totalBlogs > 0 && (
          <motion.div variants={fadeInUp}>
            <PaginationInfo
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalBlogs}
              itemsPerPage={blogsPerPage}
              className="mb-4"
            />
          </motion.div>
        )}
      </motion.div>

      {/* Content */}
      <div className="container mx-auto">
        {isLoading ? (
          <div className="text-center py-12">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4" />
            <p>Loading blogs...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-red-400 mb-2">
              Error Loading Blogs
            </h3>
            <p className="text-gray-400 mb-4">{error}</p>
            <button
              onClick={() => loadBlogs(currentPage)}
              className="bg-[#B30000] px-6 py-3 rounded-md hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            <motion.div
              className="flex flex-col lg:flex-row gap-12 lg:gap-16"
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              {/* LEFT SIDE: Featured Posts (3 most recent) */}
              <motion.div className="flex-1 lg:flex-[1.2]" variants={fadeInUp}>
                <div className="mb-8">
                  <h3 className="text-2xl font-display font-bold text-[#B30000] mb-2">
                    Featured Stories
                  </h3>
                  <p className="text-sm text-gray-400">
                    Latest updates from our team
                  </p>
                </div>

                {filteredFeatured.length > 0 ? (
                  <div className="space-y-12">
                    {filteredFeatured.map((blog, index) => (
                      <motion.article
                        key={blog.id}
                        className="group hover:transform hover:scale-[1.02] transition-all duration-300"
                        variants={fadeInUp}
                      >
                        <Link href={`/blogs/${blog.id}`}>
                          <div className="relative mb-6">
                            <BlogImage
                              blog={blog}
                              className="w-full h-[320px] rounded-xl shadow-lg"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                            <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                                Read Article
                              </span>
                            </div>
                          </div>
                        </Link>

                        <div className="space-y-4">
                          <div className="flex items-center gap-4 text-sm">
                            <span className="bg-[#B30000] text-white px-4 py-2 rounded-full font-medium">
                              {blog.author?.username || "Admin"}
                            </span>
                            <span className="text-[#B30000] font-medium">
                              {getRelativeTime(blog.createdAt)}
                            </span>
                          </div>

                          <Link href={`/blogs/${blog.id}`}>
                            <h2 className="text-2xl md:text-3xl font-display font-bold hover:text-[#B30000] transition-colors line-clamp-2 leading-tight">
                              {blog.title}
                            </h2>
                          </Link>

                          <p className="text-gray-300 leading-relaxed text-lg line-clamp-3">
                            {getExcerpt(blog.content, 180)}
                          </p>

                          <Link
                            href={`/blogs/${blog.id}`}
                            className="inline-flex items-center text-[#B30000] hover:text-red-400 transition-colors font-semibold text-lg group-hover:translate-x-1 transition-transform duration-300"
                          >
                            Continue Reading{" "}
                            <ChevronRight size={20} className="ml-2" />
                          </Link>
                        </div>

                        {/* Separator line except for last item */}
                        {index < filteredFeatured.length - 1 && (
                          <div className="mt-12 border-b border-gray-800"></div>
                        )}
                      </motion.article>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 bg-gray-900/20 rounded-xl">
                    <p className="text-gray-500">No featured posts found</p>
                  </div>
                )}
              </motion.div>

              {/* RIGHT SIDE: Recent Posts (7 posts) */}
              <motion.div className="flex-1 lg:flex-[0.8]" variants={fadeInUp}>
                <div className="mb-8">
                  <h3 className="text-2xl font-display font-bold text-[#B30000] mb-2">
                    Recent Updates
                  </h3>
                  <p className="text-sm text-gray-400">
                    Quick reads and announcements
                  </p>
                </div>

                {filteredRecent.length > 0 ? (
                  <div className="space-y-6">
                    {filteredRecent.map((blog) => (
                      <motion.article
                        key={blog.id}
                        className="flex gap-5 p-5 rounded-xl hover:bg-gray-900/30 transition-all duration-300 group border border-transparent hover:border-gray-800"
                        variants={fadeInUp}
                      >
                        <Link
                          href={`/blogs/${blog.id}`}
                          className="flex-shrink-0"
                        >
                          <BlogImage
                            blog={blog}
                            className="w-[140px] h-[140px] rounded-lg shadow-md"
                          />
                        </Link>

                        <div className="flex-1 min-w-0 space-y-3">
                          <div className="flex items-center gap-3 text-xs">
                            <span className="bg-[#B30000] px-3 py-1.5 rounded-full text-white font-medium">
                              {blog.author?.username || "Admin"}
                            </span>
                            <span className="text-gray-400 font-medium">
                              {formatDate(blog.createdAt)}
                            </span>
                          </div>

                          <Link href={`/blogs/${blog.id}`}>
                            <h3 className="font-bold text-lg hover:text-[#B30000] transition-colors line-clamp-2 group-hover:text-[#B30000] leading-tight">
                              {blog.title}
                            </h3>
                          </Link>

                          <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed">
                            {getExcerpt(blog.content, 120)}
                          </p>

                          <Link
                            href={`/blogs/${blog.id}`}
                            className="inline-flex items-center text-[#B30000] hover:text-red-400 transition-colors text-sm font-medium group-hover:translate-x-1 transition-transform duration-300"
                          >
                            Read More{" "}
                            <ChevronRight size={14} className="ml-1" />
                          </Link>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 bg-gray-900/20 rounded-xl">
                    <p className="text-gray-500">No recent posts found</p>
                  </div>
                )}
              </motion.div>
            </motion.div>

            {/* Pagination */}
            {totalPages > 1 && (
              <motion.div
                className="mt-16 flex flex-col items-center space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />

                <div className="text-center">
                  <p className="text-sm text-gray-400">
                    Page{" "}
                    <span className="font-medium text-white">
                      {currentPage}
                    </span>{" "}
                    of{" "}
                    <span className="font-medium text-[#B30000]">
                      {totalPages}
                    </span>
                  </p>
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default Blogs;
