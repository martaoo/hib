"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Gamepad2 } from "lucide-react";
import { useEffect, useState } from "react";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

// Type definition for game data
interface Game {
  id: string;
  year: string;
  title: string;
  image: string;
  description: string;
  status: "In Development" | "Latest Release" | "Available Now" | "Coming Soon";
  slug: string;
  releaseDate: string; // For proper sorting
  featured?: boolean;
}

interface GameTimelineProps {
  limit?: number;
  showFeaturedOnly?: boolean;
}

const GameTimeline = ({
  limit = 3,
  showFeaturedOnly = false,
}: GameTimelineProps) => {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Simulate API call - replace with actual API endpoint
  const fetchGames = async () => {
    try {
      setLoading(true);

      // This would be your actual API call
      // const response = await fetch('/api/games')
      // const data = await response.json()

      // Mock data for demonstration
      const mockGames: Game[] = [
        {
          id: "1",
          year: "2025",
          title: "Darign Shenkore",
          image: "/darign-shenkore.png",
          description:
            "An adventure game exploring ancient Ethiopian mythology.",
          status: "In Development",
          slug: "darign-shenkore",
          releaseDate: "2026-06-01",
          featured: true,
        },
        {
          id: "2",
          year: "2025",
          title: "Kushneta",
          image: "/kushneta.jpg",
          description:
            "An endless runner game inspired by Ethiopian spice markets.",
          status: "Latest Release",
          slug: "kushneta",
          releaseDate: "2025-03-15",
          featured: true,
        },
        {
          id: "3",
          year: "2025",
          title: "Lomi",
          image: "/lomi-image.png",
          description:
            "A 3rd person shooter survival game set during the Ethiopian holiday of Timket.",
          status: "Available Now",
          slug: "detail",
          releaseDate: "2025-01-10",
          featured: true,
        },
        // Additional games that won't show due to limit
      ];

      // Filter and sort games
      let filteredGames = showFeaturedOnly
        ? mockGames.filter((game) => game.featured)
        : mockGames;

      // Sort by release date (newest first)
      filteredGames = filteredGames
        .sort(
          (a, b) =>
            new Date(b.releaseDate).getTime() -
            new Date(a.releaseDate).getTime()
        )
        .slice(0, limit);

      setGames(filteredGames);
    } catch (err) {
      setError("Failed to load games");
      console.error("Error fetching games:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGames();
  }, [limit, showFeaturedOnly]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#B30000]"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center text-red-500">
          <p>{error}</p>
          <Button
            onClick={fetchGames}
            className="mt-4 bg-[#B30000] hover:bg-[#B30000]/80"
          >
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  if (games.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center text-gray-400">
          <p>No games available at the moment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[#B30000]/30 hidden md:block"></div>

        {/* Games */}
        {games.map((game, index) => (
          <motion.div
            key={game.id}
            className={`flex flex-col md:flex-row items-center mb-16 ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            {/* Year marker */}
            <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-[#B30000] text-white items-center justify-center font-bold z-10 text-sm">
              {game.year}
            </div>

            {/* Game content */}
            <div className="md:w-1/2 p-4 flex justify-center">
              <div className="relative group">
                <Image
                  src={game.image || "/placeholder.svg?height=300&width=300"}
                  alt={game.title}
                  width={300}
                  height={300}
                  className="rounded-lg shadow-lg object-cover transition-all duration-300 group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6 rounded-lg">
                  <Button className="bg-[#B30000] hover:bg-[#B30000]/80">
                    <Gamepad2 className="mr-2 h-4 w-4" />
                    {game.status === "In Development" ||
                    game.status === "Coming Soon"
                      ? "Wishlist"
                      : "Play Now"}
                  </Button>
                </div>

                {/* Status badge */}
                <div
                  className={`absolute top-2 right-2 px-2 py-1 rounded-md text-xs font-bold ${
                    game.status === "In Development"
                      ? "bg-blue-500"
                      : game.status === "Latest Release"
                      ? "bg-[#B30000]"
                      : game.status === "Available Now"
                      ? "bg-green-500"
                      : "bg-orange-500"
                  } text-white`}
                >
                  {game.status}
                </div>
              </div>
            </div>

            <div className="md:w-1/2 p-12">
              <div className="md:hidden text-[#B30000] font-bold mb-2">
                {game.year}
              </div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-2xl font-bold">{game.title}</h3>
                <span className="text-sm text-gray-400">({game.year})</span>
              </div>
              <p className="text-gray-400 mb-4">{game.description}</p>
              <a href={`/games/${game.slug}`}>
                <Button
                  variant="outline"
                  className="border-[#B30000] text-white hover:bg-white hover:text-[#B30000]"
                >
                  Learn More
                </Button>
              </a>
            </div>
          </motion.div>
        ))}

        {/* Show more games link if there are more */}
        {games.length === limit && (
          <motion.div
            className="flex justify-center mt-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          ></motion.div>
        )}
      </div>
    </div>
  );
};

export default GameTimeline;
