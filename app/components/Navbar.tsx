import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-white h-16 md:h-21.25 flex items-center px-4 md:px-24.75 sticky top-0 z-40 shadow-sm">
      <div className="flex items-center justify-between w-full max-w-360 mx-auto">
        {/* Logo */}
        <Link href="/" className="relative h-7 w-25 md:h-7.5 md:w-27.5">
          <Image
            src="/landing/home-logo.svg"
            alt="Evtrify"
            fill
            className="object-contain object-left"
            priority
          />
        </Link>

        {/* Nav link — centered on desktop */}
        <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2">
          <Link
            href="/"
            className="text-[#005e0b] text-base font-light"
          >
            Home
          </Link>
        </nav>
      </div>
    </header>
  );
}
