import Image from "next/image";
import { Smartphone, Monitor } from "lucide-react";
export default function ServicesWeOffer() {
  return (
    <section className="relative w-full py-4 md:py-24 text-center text-white">
      {/* Dark overlay for background */}
      <div className="absolute inset-0 bg-[#121116] z-0"></div>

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
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#B30000]">
          Services We Offer
        </h2>

        <p className="max-w-2xl mx-auto my-20 text-gray-200">
          At <strong>MUQECHA STUDIOS</strong>, we’re passionate about delivering
          top-notch solutions tailored to your needs. Here’s what we bring to
          the table:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Mobile Game Development */}
          <div className="flex flex-col items-center hover:scale-110 transition duration-300 ease-in-out">
            <div className="bg-white rounded-full w-32 h-32 flex items-center justify-center mb-6 ">
              <Smartphone className="w-16 h-16 text-[#B30000] " />
            </div>
            <h3 className="text-xl font-semibold">Mobile Game Development</h3>
          </div>

          {/* PC Game Development */}
          <div className="flex flex-col items-center hover:scale-110 transition duration-300 ease-in-out">
            <div className="bg-white rounded-full w-32 h-32 flex items-center justify-center mb-6">
              <Monitor className="w-16 h-16 text-[#B30000]" />
            </div>
            <h3 className="text-xl font-semibold">PC Game Development</h3>
          </div>

          {/* PS4 Game Development */}
          <div className="flex flex-col items-center hover:scale-110 transition duration-300 ease-in-outhover:scale-110 transition duration-300 ease-in-out">
            <div className="bg-white rounded-full w-32 h-32 flex items-center justify-center mb-6">
              <div className="text-[#B30000] font-bold text-3xl">PS4</div>
            </div>
            <h3 className="text-xl font-semibold">PS4 Game Development</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
