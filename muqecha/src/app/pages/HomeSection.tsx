"use client";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Smartphone, Monitor } from "lucide-react";

const HomeSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <section id="home" className="bg-[#121116] text-white">
      <div>
        <main>
          <section className="flex flex-col md:flex-row items-center justify-between text-white pl-0">
            {/* Left Side: Text and Button */}
            <div className="md:w-1/2 space-y-6 flex flex-col items-center">
              <h1 className="text-5xl md:text-5xl lg:text-6xl font-bold">
                Muqecha
              </h1>

              <h2 className="text-5xl text-red-500 px-14">Studios</h2>
              <p className="text-wrap md:text-xl text-center">
                &quot;Grind spices together to fuse <br /> them into something
                better&quot;
              </p>
              <Link href="/about">
                <button className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition">
                  More Detail
                </button>
              </Link>
            </div>

            {/* Right Side: Game Controller Image */}
            <div className="md:w-1/2  p-0 md:mt-0 flex justify-center">
              <Image
                src="/hero-image.png"
                alt="Game Controller"
                width={500}
                height={500}
                className="object-contain"
              />
            </div>
          </section>
        </main>
      </div>

      {/* currently available games section */}
      <section className="bg-[#121116] w-full py-12 md:py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-red-500 text-center mb-8 md:mb-16">
            Currently Available Game
          </h1>

          <div className="flex flex-col lg:flex-row gap-8 md:gap-12">
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-md lg:max-w-none">
                <Image
                  src="/lomi-image.png"
                  alt="Game"
                  width={600}
                  height={600}
                  className="object-contain rounded-lg shadow-lg w-full"
                />
              </div>
            </div>
            <div className="w-full lg:w-1/2 flex flex-col space-y-4 md:space-y-6">
              <h2 className="font-bold text-lg md:text-xl">Game name: Lomi</h2>
              <h2 className="font-bold text-lg md:text-xl">
                Game genre: Action
              </h2>
              <div className="text-base md:text-lg lg:text-xl">
                <strong>Game synopsis:</strong> Lomi is a 3rd person shooter
                survival game about a girl named Hilaria in the Ethiopian
                holiday of <em>Timket</em>. She tries to survive bachelors
                pursuing to hitch her as it is the tradition in Timket. Will
                Hilaria finally find her freedom? Lomi looks to address the
                culture of cat-calling and the detrimental effects it has on the
                girls and women it primarily affects.
              </div>

              <div className="pt-4 md:pt-6 flex justify-start">
                <a href="#" className="inline-block">
                  <button className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-medium rounded transition-colors">
                    More
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* the vidio section */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-6 py-10">
        <div className="flex flex-col items-center">
          <h1 className="text-3xl md:text-4xl font-bold text-red-500 mb-8 text-center">
            Game Trailer
          </h1>

          <div className="w-full max-w-5xl rounded-xl overflow-hidden shadow-lg">
            {/* Video element with source link */}
            <video
              ref={videoRef}
              className="w-full aspect-video object-cover"
              controls
              preload="metadata"
              poster="/placeholder.svg?height=720&width=1280"
              playsInline
            >
              {/* Replace this URL with your actual video file URL */}
              <source
                src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                type="video/mp4"
              />
              <track
                kind="captions"
                src="/path/to/captions.vtt"
                srcLang="en"
                label="English"
              />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Custom video controls - optional, can be used instead of native controls */}
          <div className="flex items-center justify-center mt-4 space-x-4">
            <Link href="#">
              <Button className="px-6 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all duration-300 ease-in-out transform hover:scale-105">
                Click to Play Game
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* services we offer section */}

      <section className="relative w-full py-4 md:py-24 text-center text-white">
        {/* Dark overlay for background */}
        <div className="absolute inset-0 bg-black/70 z-0"></div>

        {/* Background image */}
        <div className="absolute inset-0 z-[-1]">
          <Image
            src="/services-bg.png?height=800&width=1600"
            alt="Background"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="container mx-auto px-4 relative z-10 ">
          <h2 className="text-2xl md:text-5xl font-bold mb-6 text-red-500">
            Services We Offer
          </h2>

          <p className="max-w-2xl mx-auto my-20 text-gray-200">
            At <strong>MUQECHA STUDIOS</strong>, we’re passionate about
            delivering top-notch solutions tailored to your needs. Here’s what
            we bring to the table:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Mobile Game Development */}
            <div className="flex flex-col items-center hover:scale-110 transition duration-300 ease-in-out">
              <div className="bg-white rounded-full w-32 h-32 flex items-center justify-center mb-6 ">
                <Smartphone className="w-16 h-16 text-red-500 " />
              </div>
              <h3 className="text-xl font-semibold">Mobile Game Development</h3>
            </div>

            {/* PC Game Development */}
            <div className="flex flex-col items-center hover:scale-110 transition duration-300 ease-in-out">
              <div className="bg-white rounded-full w-32 h-32 flex items-center justify-center mb-6">
                <Monitor className="w-16 h-16 text-red-500" />
              </div>
              <h3 className="text-xl font-semibold">PC Game Development</h3>
            </div>

            {/* PS4 Game Development */}
            <div className="flex flex-col items-center hover:scale-110 transition duration-300 ease-in-outhover:scale-110 transition duration-300 ease-in-out">
              <div className="bg-white rounded-full w-32 h-32 flex items-center justify-center mb-6">
                <div className="text-red-500 font-bold text-3xl">PS4</div>
              </div>
              <h3 className="text-xl font-semibold">PS4 Game Development</h3>
            </div>
          </div>
        </div>
      </section>

      {/* feature games section */}
      <section>
        <div className="flex flex-col justify-center mt-10">
          <h1 className="flex text-center justify-center text-4xl font-bold text-red-500 py-8 space-y-16">
            Feature Games
          </h1>
          <h2 className="max-w-2xl text-lg font-bold mx-auto text-white">
            Check out some of our latest and most popular titles:
          </h2>
          <div className="flex items-center justify-center my-10 px-16">
            <div className="grid grid-cols-3 gap-4 justify-center">
              {/* Image blocks */}
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i}>
                  <Image
                    src={`/img-${i}.png`}
                    alt="Game Controller"
                    width={200}
                    height={200}
                    className="object-contain aspect-square object-cover rounded-lg hover:scale-110 transition duration-300 ease-in-out"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Centered Button */}
          <div className="flex justify-center mb-10 mt-8 pt-0">
            <Link href="#">
              <Button className="rounded-lg bg-red-500 hover:scale-105 hover:bg-transparent hover:border-2 border-solid border-color-red-500 transition duration-300 ease-in-out">
                SEE ALL
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </section>
  );
};

export default HomeSection;
