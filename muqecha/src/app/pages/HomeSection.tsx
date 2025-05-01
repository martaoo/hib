"use client";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import AppStoreButtons from "../components/AppStoreButtons";
import ServicesWeOffer from "../components/ServicesWeOffer";

const HomeSection = () => {
  return (
    <section id="home" className="bg-[#121116] text-white">
      <div>
        <main>
          <section className="flex flex-col md:flex-row items-center justify-between text-white pl-0">
            {/* Left Side: Text and Button */}
            <div className="md:w-1/2 pt-8 space-y-6 flex flex-col items-center">
              <h1 className="text-6xl md:text-5xl lg:text-6xl  font-bold text-center md:text-left">
                Muqecha{" "}
                <span className="text-6xl text-[#B30000] ">Studios.</span>
              </h1>
              <p className="text-wrap md:text-xl text-center">
                &quot;Grind spices together to fuse <br /> them into something
                better&quot;
              </p>
              <Link href="/about">
                <Button className="rounded-lg bg-[#B30000] hover:scale-105 hover:bg-transparent hover:border-2 border-solid border-color-[#C70039] transition duration-300 ease-in-out">
                  More Detail
                </Button>
              </Link>
            </div>

            {/* Right Side: Game Controller Image */}
            <div className="md:w-1/2 p-0 md:mt-0 flex justify-center">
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
      <section className="bg-[#121116] w-full py-12 md:py-20  text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#B30000] text-center mb-8 md:mb-16">
            Currently Available Game
          </h2>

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
                  <Button className="rounded-lg bg-[#B30000] hover:scale-105 hover:bg-transparent hover:border-2 border-solid border-color-[#C70039] transition duration-300 ease-in-out">
                    More
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* the vidio section */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-6 py-10">
        <div className="flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#B30000] mb-10 text-center">
            Game Trailer
          </h2>

          <div className="w-full max-w-5xl rounded-xl overflow-hidden shadow-lg">
            {/* Video element with source link */}
            <iframe
              className="w-full aspect-video"
              src="https://www.youtube.com/embed/oCFDhJQgqa0"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          {/* Custom video controls - optional, can be used instead of native controls */}
          <div className="flex  flex-col items-center justify-center p-4">
            <div className="mb-8 text-center">
              <h1 className="mb-2 text-3xl font-bold">Download Our App</h1>
              <p className="text-gray-600">Available on iOS and Android</p>
            </div>
            <AppStoreButtons />
          </div>
        </div>
      </section>

      <div>
        <ServicesWeOffer />
      </div>

      {/* feature games section */}
      <section>
        <div className="flex flex-col justify-center mt-10">
          <h2 className="flex text-center justify-center text-3xl md:text-4xl font-bold text-[#B30000] py-8 space-y-16">
            Feature Games
          </h2>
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
                    width={300}
                    height={300}
                    className="object-contain aspect-square object-cover rounded-lg hover:scale-110 transition duration-300 ease-in-out"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Centered Button */}
          <div className="flex justify-center mb-10 mt-8 pt-0">
            <Link href="#">
              <Button className="rounded-lg bg-[#B30000] hover:scale-105 hover:bg-transparent hover:border-2 border-solid border-color-[#B30000] transition duration-300 ease-in-out">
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
