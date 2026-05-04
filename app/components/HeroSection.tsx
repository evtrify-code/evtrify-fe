"use client";

import Image from "next/image";

const features = [
  "Find Charging Stations",
  "Get Verified EV Technician",
  "See EV Service Workshops",
  "Buy & Sell EVs",
];

interface Props {
  onOpenModal: () => void;
}

export default function HeroSection({ onOpenModal }: Props) {
  return (
    /* Section is tall enough to accommodate the banner that hangs below */
    <section className="bg-[#fcfcfc] relative pb-24 md:pb-48">
      <div className="max-w-360 mx-auto px-4 md:px-25 pt-12 md:pt-16 relative">

        {/* Left content — z-30 so it always renders above the green banner */}
        <div className="relative z-30 max-w-145">
          <h1 className="text-[#363636] text-[38px] sm:text-[48px] md:text-[64px] font-semibold leading-[1.3] mb-8">
            The Smart Way To Find{" "}
            <span className="text-[#00a95a]">EV Services</span>
          </h1>

          <ul className="flex flex-col gap-3 mb-10">
            {features.map((label) => (
              <li key={label} className="flex items-center gap-3">
                <div className="relative shrink-0 w-5 h-5">
                  <Image src="/landing/checkmark.svg" alt="" fill className="object-contain" />
                </div>
                <span className="text-[#363636] text-lg md:text-[24px]">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* EV tank — on desktop: absolute, right-aligned, tall enough to extend past the green banner */}
        <div className="
          relative z-20
          mt-6
          w-full h-72 sm:h-96
          md:absolute md:right-0 md:-bottom-35
          md:w-[55%] md:h-[calc(100%+200px)]
          md:mt-0 
        ">
          <Image
            src="/landing/ev-tank.svg"
            alt="EV Tank"
            fill
            className="object-contain object-bottom md:object-bottom-right"
            priority
          />
        </div>

        {/* Green CTA banner — on desktop: absolute, bottom of content area, extends below section */}
        <div
          className="
            relative z-10
            mt-6
             md:left-0 
            w-full
            rounded-[28px] md:rounded-[37px]
            px-6 py-8 md:px-26.5 md:py-0 md:h-90
            flex md:items-center
          "
          style={{
            background: "radial-gradient(ellipse at 20% 30%, #00a95a 0%, #00763f 50%, #005d31 75%, #004324 100%)",
          }}
        >
          <div className="flex flex-col gap-6 md:gap-10.75 md:max-w-102.5">
            <p className="text-white text-[18px] md:text-[26px] font-light leading-[1.62]">
              Nigeria&apos;s first all-in-one ecosystem for the EV revolution
            </p>
            <button
              onClick={onOpenModal}
              className="bg-[#00a95a] hover:bg-[#009950] transition-colors text-white font-semibold text-base md:text-[18px] h-13 md:h-15.5 w-full md:w-69.25 rounded-full cursor-pointer"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Get Early Access
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
