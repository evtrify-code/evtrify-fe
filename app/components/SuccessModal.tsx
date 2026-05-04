"use client";

import { useEffect } from "react";
import Image from "next/image";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function SuccessModal({ isOpen, onClose }: Props) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      // Auto-dismiss after 4 seconds
      const t = setTimeout(onClose, 4000);
      return () => clearTimeout(t);
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(44, 44, 44, 0.82)" }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[20px] w-80 md:w-100 flex flex-col items-start px-8 py-8 gap-1 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-14.5 h-14.5 mb-2">
          <Image src={"landing/submit-checkmark.svg"} alt="Success" fill className="object-contain" />
        </div>
        <p className="text-black text-[24px] font-normal">
          Success
        </p>
        <p className="text-black text-[14px] font-light">
          Your information has been captured
        </p>
        <button
          onClick={onClose}
          className="mt-4 text-[#00a95a] text-sm hover:underline cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}
