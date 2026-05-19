"use client";

import { GalleryItem } from "@/app/types/gallery";
import Image from "next/image";
import {
  GALLERY_SQUARE_SIZES,
  GALLERY_WIDE_SIZES,
  IMAGE_QUALITY,
} from "@/app/lib/image-config";

interface Props {
  item: GalleryItem;
  onClick: (id: string) => void;
  variant?: "square" | "wide";
}

export default function GalleryCard({ item, onClick, variant = "square" }: Props) {
  const backImage1 = item.backImage1 || item.image;
  const backImage2 = item.backImage2 || item.image;
  const cardSizes = variant === "wide" ? GALLERY_WIDE_SIZES : GALLERY_SQUARE_SIZES;

  return (
    <div
      onClick={() => onClick(item.id)}
      className="relative cursor-pointer w-full pb-[6px] h-[200px] sm:h-[220px] md:h-[240px]"
    >
      {/* BACK IMAGE 2 */}
      <div className="absolute inset-0 rounded-[16px] overflow-hidden rotate-[-2deg] translate-x-[4px] translate-y-[4px] opacity-60 z-0">
        <Image src={backImage2} alt="Gallery background layer 2" fill sizes={cardSizes} quality={IMAGE_QUALITY} className="object-cover" />
      </div>

      {/* BACK IMAGE 1 */}
      <div className="absolute inset-0 rounded-[16px] overflow-hidden rotate-[1deg] translate-x-[3px] translate-y-[3px] opacity-80 z-[1]">
        <Image src={backImage1} alt="Gallery background layer 1" fill sizes={cardSizes} quality={IMAGE_QUALITY} className="object-cover" />
      </div>

      {/* FRONT */}
      <div className="relative z-[2] rounded-[16px] overflow-hidden shadow-[0_4px_10px_rgba(0,0,0,0.12)] h-full">
        <Image src={item.image} alt={item.title} fill sizes={cardSizes} quality={IMAGE_QUALITY} className="object-cover" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-sm font-medium">{item.title}</h3>
          <p className="text-xs opacity-90">{item.subtitle}</p>
        </div>

        <div className="absolute bottom-4 right-4 w-7 h-7 flex items-center justify-center bg-[#00B8C6] rounded-full text-white">
          →
        </div>
      </div>
    </div>
  );
}