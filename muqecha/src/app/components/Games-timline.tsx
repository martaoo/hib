"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp, Calendar, Clock } from "lucide-react";

interface Game {
  id: string;
  title: string;
  date: string;
  status: "released" | "upcoming" | "future";
  description: string;
}

export default function GameTimeline() {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  // Get current date for progress calculation
  const currentDate = new Date();

  const games: Game[] = [
    {
      id: "lomi",
      title: "Lomi",
      date: "Jan 24, 2025",
      status: "upcoming",
      description:
        "Our first major release. A unique adventure through a vibrant world of color and sound.",
    },
    {
      id: "kushneta",
      title: "Kushneta",
      date: "Jul, 2025",
      status: "future",
      description:
        "The sequel expands on the universe with new characters and an epic storyline.",
    },
    {
      id: "darign",
      title: "Darign Shenkore",
      date: "Coming Soon...",
      status: "future",
      description:
        "Our most ambitious project yet. Currently in early development.",
    },
  ];

  // Calculate timeline progress
  const calculateProgress = () => {
    const startDate = new Date("2025-01-24");
    const endDate = new Date("2025-07-01");

    if (currentDate < startDate) return 0;
    if (currentDate > endDate) return 100;

    const totalDuration = endDate.getTime() - startDate.getTime();
    const elapsedDuration = currentDate.getTime() - startDate.getTime();

    return Math.min(100, Math.max(0, (elapsedDuration / totalDuration) * 100));
  };

  const toggleGameDetails = (gameId: string) => {
    if (selectedGame === gameId) {
      setSelectedGame(null);
    } else {
      setSelectedGame(gameId);
    }
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="w-full bg-[#121116] px-4 py-16 md:py-24">
      <motion.div
        className="mx-auto max-w-6xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="relative">
          {/* The timeline line */}
          <div className="absolute left-0 top-3 h-[2px] w-full bg-red-600/50"></div>

          {/* Progress indicator */}
          <motion.div
            className="absolute left-0 top-3 h-[2px] bg-red-600"
            initial={{ width: "0%" }}
            animate={{ width: `${calculateProgress()}%` }}
            transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          />

          {/* Game releases */}
          <div className="relative flex justify-between">
            {games.map((game, index) => (
              <motion.div
                key={game.id}
                className="relative flex flex-col items-center"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                {/* Circle marker */}
                <motion.div
                  className={`z-10 h-6 w-6 cursor-pointer rounded-full bg-red-600 ring-2 ring-red-600 transition-all duration-300 hover:ring-4 hover:ring-red-500/50 ${
                    selectedGame === game.id ? "scale-125" : ""
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleGameDetails(game.id)}
                  animate={
                    game.status === "upcoming"
                      ? { scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }
                      : {}
                  }
                  transition={
                    game.status === "upcoming"
                      ? {
                          repeat: Number.POSITIVE_INFINITY,
                          duration: 2,
                          ease: "easeInOut",
                        }
                      : {}
                  }
                />

                {/* Game title and date */}
                <motion.div
                  className="mt-4 flex flex-col items-center text-center font-display"
                  whileHover={{ y: -2 }}
                >
                  <h3 className="text-xl font-medium text-white sm:text-2xl md:text-3xl font-display">
                    {game.title}
                  </h3>
                  <div className="flex items-center gap-1 mt-1">
                    <Calendar className="h-3 w-3 text-red-600" />
                    <p className="text-sm text-red-600 sm:text-base md:text-lg font-display">
                      {game.date}
                    </p>
                  </div>

                  <motion.button
                    className="mt-2 flex items-center gap-1 text-xs text-gray-400 hover:text-white"
                    onClick={() => toggleGameDetails(game.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {selectedGame === game.id ? (
                      <>
                        Hide details <ChevronUp className="h-3 w-3" />
                      </>
                    ) : (
                      <>
                        View details <ChevronDown className="h-3 w-3" />
                      </>
                    )}
                  </motion.button>
                </motion.div>

                {/* Game details */}
                {selectedGame === game.id && (
                  <motion.div
                    className="absolute top-full mt-4 w-64 rounded-lg bg-gray-900/80 p-4 backdrop-blur-sm"
                    initial={{ opacity: 0, y: 10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: 10, height: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ zIndex: 20 }}
                  >
                    <h4 className="mb-2 text-lg font-semibold text-white font-display">
                      {game.title}
                    </h4>
                    <p className="mb-3 text-sm text-gray-300 font-body">
                      {game.description}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-red-500">
                      <Clock className="h-3 w-3" />
                      <span>
                        {game.status === "released"
                          ? "Released"
                          : game.status === "upcoming"
                          ? "Coming soon"
                          : "In development"}
                      </span>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
