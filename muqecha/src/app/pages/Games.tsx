import Image from 'next/image';
import { ChevronRight } from "lucide-react";
const Games = () => {
  return (
    <main className='bg-black'>
      <p className="flex items-center justify-center gap-1 text-sm text-white">
          Home <ChevronRight size={16} strokeWidth={2} />
          <span className="text-red-500 font-bold">Games</span>
        </p>
      <p className='text-2xl text-center font-bold pt-20 mb-20 text-white'>
        We Develop Games with Creative Gameplay and <br /> Immersive Stories
      </p>

      <div className="min-h-screen flex">
        <div className="flex flex-col md:flex-row w-full gap-4 px-10">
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

          <div className="p-6 md:w-1/2 flex flex-col text-white">
            <h1 className="text-3xl font-semibold mb-4">Lorem Ipsum is simply dummy <br /> text dummy text</h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin in sapien sed turpis volutpat tincidunt.
              Quisque et felis in libero gravida tincidunt. Sed lacinia euismod diam, nec volutpat nisl mattis vitae.
              Curabitur ac tortor nec magna pretium blandit sed eget velit.
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam, sapiente cumque sunt a quos deserunt 
              molestiae ad, nulla quod voluptatem eius, dolor quas. Rem, earum. Pariatur at consequatur vitae praesentium.
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam, sapiente cumque sunt a quos deserunt 
              molestiae ad, nulla quod voluptatem eius, dolor quas. Rem, earum. Pariatur at consequatur vitae praesentium.
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam, sapiente cumque sunt a quos deserunt 
              molestiae ad, nulla quod voluptatem eius, dolor quas. Rem, earum. Pariatur at consequatur vitae praesentium.
            </p>
            <p className='mb-14 md:mb-72'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam, sapiente cumque sunt a quos deserunt 
              molestiae ad, nulla quod voluptatem eius, dolor quas. Rem, earum. Pariatur at consequatur vitae praesentium.
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam, sapiente cumque sunt a quos deserunt 
              molestiae ad, nulla quod voluptatem eius, dolor quas. Rem, earum. Pariatur at consequatur vitae praesentium.
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam, sapiente cumque sunt a quos deserunt 
              molestiae ad, nulla quod voluptatem eius, dolor quas. Rem, earum. Pariatur at consequatur vitae praesentium.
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
          <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <div>
        <p className='text-4xl font-bold pt-20 md:pt-40 text-center text-[#FE0341]'>Future Games</p>
        <p className='text-center text-white'>
          Lorem Ipsum is simply dummy text of the printing and typesetting <br /> industry.
        </p>
      </div>

      <div className="flex justify-center px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl mt-14">
          {[6, 7, 8, 9, 10, 11].map((num) => (
            <div 
              key={num} 
              className="rounded-2xl overflow-hidden w-full transform transition duration-300 hover:scale-105 shadow-lg"
              style={{ height: '300px' }}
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