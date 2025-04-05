import Link from "next/link";
import Image from "next/image";

const HomeSection = () => {
  return (
    <div>
      <main>
        <section className="flex flex-col md:flex-row items-center justify-between bg-gray-900 text-white pl-0">
          {/* Left Side: Text and Button */}
          <div className="md:w-1/2 space-y-6 -mt-12 flex flex-col items-center">
            <h1 className="text-30px md:text-6xl font-bold">Muqecha</h1>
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
          <div className="md:w-1/2 -mt-4 p-0 md:mt-0 flex justify-center">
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
  );
};
export default HomeSection;
