import Image from "next/image";
import { Input } from "@/components/ui/input";
import { ChevronRight, Search } from "lucide-react";

const Blogs = () => {
  return (
    <section className="bg-[#121116] text-white py-10 px-4">
      {/* Header */}
      <div className="container mx-auto text-center space-y-6">
        <p className="flex items-center justify-center gap-1 text-sm">
          Home <ChevronRight size={16} strokeWidth={2} />
          <span className="text-[#B30000]">News</span>
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-[#B30000]">
          Latest From the Muqecha Chronicles
        </h2>
        <p className="text-sm md:text-base text-white max-w-2xl mx-auto">
          Stay in the loop with behind-the-scenes updates, dev diaries, design
          deep-dives, and all things Muqecha. From epic game drops to creative
          chaos in the studio — this is where the magic gets documented.
        </p>

        {/* Search */}
        <div className="relative max-w-md mx-auto mt-4">
          <Input
            type="text"
            placeholder="Search"
            className="peer w-full border-2 border-[#B30000] text-white pl-10 placeholder:text-white focus:border-none"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white peer-focus:hidden" />
        </div>
      </div>

      {/* Blog Section */}
      <div className="container mx-auto flex flex-col lg:flex-row gap-12 mt-16">
        {/* Left Blog Posts */}
        <div className="flex-1 space-y-10">
          {[1, 2].map((item) => (
            <div key={item} className="space-y-4">
              <Image
                src={`/blog-${item}.png`}
                alt={`news-${item}`}
                width={600}
                height={300}
                className="w-full rounded-lg object-cover"
              />
              <div className="flex items-center gap-4 text-sm">
                <span className="bg-[#B30000] text-white px-4 py-1 rounded">
                  Author
                </span>
                <span className="text-gray-400">· 5 min</span>
              </div>
              <h2 className="text-xl font-bold">News Header Goes Here</h2>
              <p className="text-white text-justify">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem
                voluptatibus, velit, cumque, accusantium nobis autem distinctio
                doloremque sed voluptatem atque.
              </p>
            </div>
          ))}
        </div>

        {/* Right Mini Posts */}
        <div className="flex-1 flex flex-col gap-y-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="flex gap-4">
              <Image
                src={`/img-${item}.png`}
                alt={`news-img-${item}`}
                width={200}
                height={150}
                className="rounded-xl object-cover w-1/3 md:w-[200px]"
              />
              <div className="flex flex-col space-y-1 justify-center">
                <div className="flex items-center gap-3 text-sm">
                  <span className="bg-[#B30000] px-3 py-0.5 text-white rounded">
                    Author
                  </span>
                  <span className="text-gray-400">· 5 min</span>
                </div>
                <h3 className="font-semibold text-white text-sm md:text-base leading-snug">
                  News Header goes here Lorem ipsum dolor sit amet.
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;
