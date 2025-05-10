import Image from "next/image";
import { ChevronRight } from "lucide-react";
const Games = () => {
  return (
    <main className="bg-[#121116]">
      <div className="container mx-auto text-center space-y-6  py-10">
        <p className="flex items-center text-white justify-center gap-1 text-sm ">
          Home <ChevronRight size={16} strokeWidth={2} />
          <span className="text-[#B30000]">Games</span>
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-[#B30000]">
          We Develop Games with Creative Gameplay and <br /> Immersive Stories
        </h1>
      </div>

      <div className="min-h-screen flex">
        <div className="flex flex-col md:flex-row w-full gap-4 p-10 ">
          <div className="flex flex-col gap-4 w-full md:w-1/2">
            <div className="relative w-full h-64 md:h-auto md:aspect-video">
              <Image
                src="/img1.png"
                alt="Game 1"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="relative w-full h-64 md:h-auto md:aspect-video">
              <Image
                src="/img2.png"
                alt="Game 2"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="relative w-full h-64 md:h-auto md:aspect-video">
              <Image
                src="/img4.png"
                alt="Game 3"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="px-10 md:w-1/2 flex flex-col text-white pb-16">
            <h1 className="text-3xl font-semibold mb-4">
              Lorem Ipsum is simply dummy <br /> text dummy text
            </h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin in
              sapien sed turpis volutpat tincidunt. Quisque et felis in libero
              gravida tincidunt. Sed lacinia euismod diam, nec volutpat nisl
              mattis vitae. Curabitur ac tortor nec magna pretium blandit sed
              eget velit.
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Quibusdam, sapiente cumque sunt a quos deserunt molestiae ad,
              nulla quod voluptatem eius, dolor quas. Rem, earum. Pariatur at
              consequatur vitae praesentium. Lorem ipsum dolor sit amet
              consectetur adipisicing elit. Quibusdam, sapiente cumque sunt a
              quos deserunt molestiae ad, nulla quod voluptatem eius, dolor
              quas. Rem, earum. Pariatur at consequatur vitae praesentium. Lorem
              ipsum dolor sit amet consectetur adipisicing elit. Quibusdam,
              sapiente cumque sunt a quos deserunt molestiae ad, nulla quod
              voluptatem eius, dolor quas. Rem, earum. Pariatur at consequatur
              vitae praesentium.
            </p>
            <p className="mb-50">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Quibusdam, sapiente cumque sunt a quos deserunt molestiae ad,
              nulla quod voluptatem eius, dolor quas. Rem, earum. Pariatur at
              consequatur vitae praesentium. Lorem ipsum dolor sit amet
              consectetur adipisicing elit. Quibusdam, sapiente cumque sunt a
              quos deserunt molestiae ad, nulla quod voluptatem eius, dolor
              quas. Rem, earum. Pariatur at consequatur vitae praesentium. Lorem
              ipsum dolor sit amet consectetur adipisicing elit. Quibusdam,
              sapiente cumque sunt a quos deserunt molestiae ad, nulla quod
              voluptatem eius, dolor quas. Rem, earum. Pariatur at consequatur
              vitae praesentium.
            </p>

            <div className="relative w-full h-64 md:h-auto md:aspect-video">
              <Image
                src="/img3.png"
                alt="Game 3"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="px-10">
        <video
          className="w-full rounded-2xl shadow-lg"
          controls
          autoPlay
          muted
          loop
        >
          <source
            src="https://www.w3schools.com/html/mov_bbb.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>

      <div>
        <h2 className="text-3xl md:text-4xl font-bold pt-20 md:pt-40 text-center text-[#B30000] py-10">
          Future Games
        </h2>
        <p className="text-center text-white">
          Lorem Ipsum is simply dummy text of the printing and typesetting{" "}
          <br /> industry.
        </p>
      </div>

      <div className="flex justify-center px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl mt-14">
          {[6, 7, 8, 9, 10, 11].map((num) => (
            <div
              key={num}
              className="rounded-2xl overflow-hidden w-full transform transition duration-300 hover:scale-105 shadow-lg"
              style={{ height: "200px" }}
            >
              <Image
                src={`/img${num}.png`}
                alt={`Game ${num}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Games;
