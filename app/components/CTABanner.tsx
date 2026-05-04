"use client";

import Image from "next/image";

const bgImage  = "https://www.figma.com/api/mcp/asset/effe8c8f-1bb6-4981-a26b-40598da700cd";

interface Props {
  onOpenModal: () => void;
}

export default function CTABanner({ onOpenModal }: Props) {
  return (
    <div className=" px-4 md:px-25 pb-12 md:pb-16">
      <div className="relative bg-[#005e0b] rounded-[28px] md:rounded-[40px] h-80 md:h-114.25 overflow-hidden flex items-center justify-center">
        {/* Background image overlay */}
        <div className="absolute inset-0">
          <Image
            src={bgImage}
            alt=""
            fill
            className="object-cover mix-blend-multiply opacity-60"
          />
        </div>

        {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-8 md:gap-8.5 px-6 text-center ">
          <p className="text-white text-[18px] md:text-[24px] leading-[1.62] md:w-[30vw]">
            We are Powering EV Mobility for today, tomorrow, and the future
          </p>
          <button
            onClick={onOpenModal}
            className="bg-[#00a95a] hover:bg-[#009950] transition-colors text-white text-[14px] md:text-[16px] rounded-full flex items-center justify-center gap-4.5 cursor-pointer capitalize p-2"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Join the movement
            <span className="relative w-5.75 h-5.75 shrink-0">
              <Image src={"/landing/right-arrow.svg"} alt="" fill className="object-contain" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
