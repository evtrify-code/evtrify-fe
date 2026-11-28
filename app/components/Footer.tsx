import Link from "next/link";

export default function Footer() {
  return (
    <footer className="px-4 py-6 text-center">
      <nav aria-label="Footer" className="mb-3 flex flex-wrap justify-center gap-x-6 gap-y-2">
        <Link href="/privacy" className="text-green-card text-sm md:text-base underline underline-offset-4 hover:text-green-dark">
          Privacy Policy
        </Link>
        <Link href="/delete-account" className="text-green-card text-sm md:text-base underline underline-offset-4 hover:text-green-dark">
          Delete account
        </Link>
      </nav>
      <p className="text-[#363636] text-[14px] md:text-[18px] font-light leading-[1.42]">
        All Rights Reserved @ Evtrify. 2026
      </p>
    </footer>
  );
}
