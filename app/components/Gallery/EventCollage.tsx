"use client";

import Image from "next/image";
import { useState } from "react";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

interface Props {
  images: string[];
}

export default function EventCollage({ images }: Props) {
  const [index, setIndex] = useState<number | null>(null);

  if (!images || images.length < 6) {
    return <div className="mt-10 text-center text-gray-400">Not enough images</div>;
  }

  const slides = images.map((img) => ({ src: img }));

  return (
    <>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-4 h-[320px] md:h-[380px]">
          <div className="relative w-full h-[60%] rounded-xl overflow-hidden">
            <Image src={images[0]} alt="Event image 1" onClick={() => setIndex(0)} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover cursor-pointer hover:opacity-90" />
          </div>
          <div className="grid grid-cols-2 gap-4 h-[40%]">
            <div className="relative h-full w-full rounded-xl overflow-hidden">
              <Image src={images[1]} alt="Event image 2" onClick={() => setIndex(1)} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover cursor-pointer hover:opacity-90" />
            </div>
            <div className="relative h-full w-full rounded-xl overflow-hidden">
              <Image src={images[2]} alt="Event image 3" onClick={() => setIndex(2)} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover cursor-pointer hover:opacity-90" />
            </div>
          </div>
        </div>

        {/* CENTER */}
        <div className="relative h-[320px] md:h-[380px] rounded-xl overflow-hidden">
          <Image src={images[3]} alt="Event image 4" onClick={() => setIndex(3)} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover w-full cursor-pointer hover:opacity-90" />
        </div>

        {/* RIGHT */}
        <div className="flex flex-col gap-4">
          <div className="relative w-full h-[160px] md:h-[180px] rounded-xl overflow-hidden">
            <Image src={images[4]} alt="Event image 5" onClick={() => setIndex(4)} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover cursor-pointer hover:opacity-90" />
          </div>
          <div className="relative w-full h-[160px] md:h-[180px] rounded-xl overflow-hidden">
            <Image src={images[5]} alt="Event image 6" onClick={() => setIndex(5)} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover cursor-pointer hover:opacity-90" />
          </div>
        </div>

      </div>

      {/* LIGHTBOX */}
      <Lightbox
        open={index !== null}
        close={() => setIndex(null)}
        slides={slides}
        index={index ?? 0}
      />
    </>
  );
}