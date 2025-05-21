"use client";
import Image from "next/image";
import { ChevronRight, Calendar, Clock } from "lucide-react";
import Link from "next/link";
import { montserrat, poppins, openSans } from "@/lib/fonts";

const Games = () => {
  const games = [
    {
      id: 1,
      title: "Lomi",
      description: "Our first major release. A unique adventure through a vibrant world of color and sound.",
      image: "/lomi.png",
      alt: "Game 1",
      link: "/games/detail1",
      date: "Jan 24, 2025",
      status: "coming soon"
    },
    {
      id: 2,
      title: "Kushneta",
      description: "The sequel expands on the universe with new characters and an epic storyline.",
      image: "/img2.png",
      alt: "Game 2",
      link: "/games/detail2",
      date: "Jul, 2025",
      status: "In development"
    },
    {
      id: 3,
      title: "Darign Shenkore",
      description: "Our most ambitious project yet. Currently in early development.",
      image: "/img4.png",
      alt: "Game 3",
      link: "/games/3",
      date: "Coming Soon ...",
      status: "In development"
    }
  ];

  return (
    <main className="bg-[#121116]">
      <div className="container mx-auto text-center px-4 space-y-4 py-6 md:space-y-6 md:py-10">
        <p className={`flex items-center text-white justify-center gap-1 text-xs md:text-sm ${poppins.className}`}>
          Home <ChevronRight size={14} strokeWidth={2} className="md:size-4" />
          <span className="text-[#B30000]">Games</span>
        </p>
        <h1 className={`text-2xl font-bold text-[#B30000] md:text-3xl lg:text-4xl ${montserrat.className}`}>
          Games with Purpose. Stories with Power.
        </h1>
        <p className={`text-[#b3b3b3] mb-6 leading-relaxed text-sm md:text-base md:mb-8 ${openSans.className}`}>
          Our games turn real-life challenges into powerful journeys where women take the lead<br className="hidden sm:block" />
          reclaiming strength through immersive storytelling and creative action.
        </p>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-10 md:gap-8">
          {games.map((game) => (
            <Link 
              href={game.link} 
              key={game.id} 
              className="group relative mx-auto w-full max-w-[400px]"
            >
              <p className={`text-[#B30000] text-xl font-bold mb-4 text-center md:text-2xl md:mb-7 ${montserrat.className}`}>
                {game.title}
              </p>
              <div className="relative w-full aspect-square overflow-hidden border-2 border-[#B30000] rounded-3xl transition-all duration-300 group-hover:border-white md:border-3 md:rounded-4xl">
                <Image
                  src={game.image}
                  alt={game.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                <div className="absolute bottom-0 left-0 right-0 h-0 bg-gradient-to-t from-black to-transparent flex items-end justify-center p-4 overflow-hidden transition-all duration-500 group-hover:h-2/3 md:p-6">
                  <h3 className={`text-white text-sm left-0 translate-y-10 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-80 md:text-base lg:text-xl lg:font-light ${poppins.className}`}>
                    {game.description}
                    <div className="flex items-center gap-1 justify-center mt-2">
                      <Clock className="h-4 w-4 text-red-600 md:h-5 md:w-5" />
                      <p className={`text-red-600 text-xs md:text-sm ${poppins.className}`}>
                        {game.status}
                      </p>
                    </div>
                  </h3>
                </div>
              </div>
              <div className="flex items-center gap-1 mt-2 justify-center md:mt-3">
                <Calendar className="h-4 w-4 text-red-600 md:h-5 md:w-5" />
                <p className={`text-red-600 text-xs md:text-sm ${poppins.className}`}>
                  {game.date}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Games;