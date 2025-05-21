"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { montserrat, poppins, openSans } from '@/lib/fonts';
import AppStoreButtons from '../components/AppStoreButtons';

const GameDetail = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    '/lomi1.png',
    '/lomi2.png',
    '/lomi3.png',
    '/lomi4.png',
    '/lomi5.png',
    '/img1.png',
    '/img2.png',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const getVisibleImages = () => {
    const visible = [];
    for (let i = -2; i <= 2; i++) {
      const index = (currentIndex + i + images.length) % images.length;
      visible.push(images[index]);
    }
    return visible;
  };

  const visibleImages = getVisibleImages();

  return (
    <div className='bg-[#121116]'>
      <div className="w-full px-4 md:px-10 max-w-6xl mx-auto relative">
        
        <div className="mb-6 relative z-20 bg-gradient-to-br p-6">
          <div className="mb-10">
            <h1 className={`text-red-600 font-bold text-4xl md:text-5xl lg:text-8xl ${montserrat.className}`}>
              LOMI
            </h1>
          </div>

          
          <div className="mb-5 flex items-center">
            <span className={`text-gray-300 text-lg font-medium mr-2 ${poppins.className}`}>Genre:</span>
            <span className={`bg-amber-500/20 text-red-600 px-3 py-1 rounded-full text-sm font-semibold border border-amber-500/30 shadow ${poppins.className}`}>
              ACTION
            </span>
          </div>
        </div>

       
        <div className="relative h-96 overflow-hidden mb-10">
          <div className="flex justify-center items-center h-full transition-all duration-500">
            {visibleImages.map((img, i) => {
              const config = {
                center: {
                  zIndex: 'z-30',
                  translate: '',
                  scale: 'scale-110',
                  opacity: 'opacity-100',
                  width: 'w-64',
                  margin: ''
                },
                leftInner: {
                  zIndex: 'z-20',
                  translate: '-translate-x-6',
                  scale: 'scale-95',
                  opacity: 'opacity-90',
                  width: 'w-48',
                  margin: '-mr-8'
                },
                rightInner: {
                  zIndex: 'z-20',
                  translate: 'translate-x-6',
                  scale: 'scale-95',
                  opacity: 'opacity-90',
                  width: 'w-48',
                  margin: '-ml-8'
                },
                leftOuter: {
                  zIndex: 'z-10',
                  translate: '-translate-x-12 -translate-y-1',
                  scale: 'scale-85',
                  opacity: 'opacity-80',
                  width: 'w-48',
                  margin: '-mr-12'
                },
                rightOuter: {
                  zIndex: 'z-10',
                  translate: 'translate-x-12 translate-y-1',
                  scale: 'scale-85',
                  opacity: 'opacity-80',
                  width: 'w-48',
                  margin: '-ml-12'
                }
              };

              let style;
              if (i === 2) style = config.center;
              else if (i === 1) style = config.leftInner;
              else if (i === 3) style = config.rightInner;
              else if (i === 0) style = config.leftOuter;
              else style = config.rightOuter;

              return (
                <div
                  key={i}
                  className={`
                    relative h-64 transition-all duration-300
                    ${style.width}
                    ${style.translate}
                    ${style.scale}
                    ${style.opacity}
                    ${style.zIndex}
                    ${style.margin}
                  `}
                >
                  <Image
                    src={img}
                    alt={`Game screenshot ${i + 1}`}
                    fill
                    className="object-cover rounded-lg shadow-xl"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              );
            })}
          </div>
        </div>

       
        <div className={`text-gray-200 mb-7 max-w-3xl ${openSans.className}`}>
          <div className="flex items-start mb-2">
            <span className={`bg-blue-600/30 text-blue-300 px-2 py-1 rounded mr-2 text-sm font-bold ${poppins.className}`}>
              SYNOPSIS
            </span>
            <div className="border-t border-gray-600 flex-grow mt-3"></div>
          </div>
          <p className="text-base md:text-lg leading-relaxed">
            Lomi is a <span className="text-red-600">3rd person shooter survival game</span> about a girl named <span className="text-red-600 font-medium">Hilaria</span> in the Ethiopian holiday of <span className="text-red-600 italic">Timket</span>. She tries to survive bachelors pursuing to hitch her as it is the tradition in Timket. <span className="font-bold text-red-600">Will Hilaria finally find her freedom?</span>
          </p>
        </div>
        <span className={`text-gray-300 text-lg font-medium mr-2${poppins.className}`}>Trailer:</span>
        
        
        <div className="w-full max-w-4xl mx-auto relative z-10 border-2 border-[#B30000] rounded-xl mb-6">
          <div className="aspect-video w-full">
            <iframe
              className="w-full h-full rounded-2xl shadow-lg"
              src="https://www.youtube.com/embed/oCFDhJQgqa0?autoplay=1&mute=1&loop=1&playlist=oCFDhJQgqa0"
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
        <div className='flex justify-center'>
          <AppStoreButtons/>
        </div>
        
      </div>
    </div>
  );
};

export default GameDetail;