"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import { IMAGE_QUALITY } from "@/app/lib/image-config";

interface Props {
  title: string;
  desc: string;
  image: string;
  tags: string[];
  slug: string;
}

export default function CourseCard({ title, desc, image, tags, slug }: Props) {
  const [hover, setHover] = useState(false);
  const router = useRouter();

  return (
    <div
      className={`
        group
        overflow-hidden
        w-[260px] sm:w-[300px] md:w-[384px] shrink-0
        transition-all duration-300 ease-out
        will-change-transform
        [transform:translateZ(0)]
        ${hover ? "-translate-y-[8px]" : ""}
      `}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="relative w-full h-[170px] sm:h-[240px] md:h-[282px] rounded-t-[12px] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 260px, (max-width: 768px) 300px, 384px"
          className="object-cover transition-transform duration-500 group-hover:scale-105 will-change-transform [transform:translateZ(0)]"
          loading="lazy"
          quality={IMAGE_QUALITY}
        />

        <div className="absolute top-[12px] left-0 flex flex-col gap-[6px] z-10">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="bg-white text-[#2E2E2E] text-[11px] px-[12px] py-[4px] rounded-r-full border-b-[3px] border-[#00B8C6] shadow-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        <Image
          src="/badge.png"
          alt="badge"
          width={22}
          height={22}
          className="absolute top-[10px] right-[10px]"
          style={{ width: "auto", height: "auto" }}
        />
      </div>

      <div
        className={`
          w-full min-h-[220px] md:min-h-[260px]
          border border-[#E6E6E6] border-t-0
          rounded-b-[12px]
          px-[16px] py-[18px]
          flex flex-col justify-between
          transition-all duration-300
          ${hover ? "bg-[#00B8C6]" : "bg-white"}
        `}
      >
        <div className="flex flex-col gap-[8px]">
          <h3
            className={`text-[18px] sm:text-[20px] md:text-[24px] font-semibold ${hover ? "text-white" : "text-[#2E2E2E]"}`}
          >
            {title}
          </h3>
          <p
            className={`text-[13px] sm:text-[14px] md:text-[16px] ${hover ? "text-white/90" : "text-[#464646]"}`}
          >
            {desc}
          </p>
        </div>

        <div className="mt-[10px]">
          <button
            type="button"
            onClick={() => router.push(`/courses/${slug}`)}
            className={`
              w-full h-[40px] flex items-center justify-between px-[16px]
              rounded-full text-[13px] font-semibold transition-all duration-300
              bg-[#00B8C6] text-white border border-transparent
              group-hover:bg-white group-hover:text-[#2E2E2E] group-hover:border-[#BABABA]
              ${hover ? "!bg-white !text-[#2E2E2E] !border-[#BABABA]" : ""}
              cursor-pointer
            `}
          >
            <span>View Course</span>
            <svg width="20" height="14" viewBox="0 0 28 18" fill="none">
              <path d="M2 9h18M16 5l6 4-6 4" strokeWidth="2" stroke="currentColor" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
