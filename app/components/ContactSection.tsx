export default function ContactSection() {
  return (
    <section className="max-w-360 mx-auto w-full px-4 md:px-25 pb-12 md:pb-16">
      <div className="rounded-[20px] border border-[#d6d6d6] bg-white px-6 py-8 md:px-10 md:py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[22px] md:text-[24px] text-[#363636] leading-snug">
              Get in touch
            </p>

            <p className="mt-2 text-[14px] md:text-[16px] font-light text-[#363636]">
              For more info, contact{" "}
              <a
                href="mailto:info@evtrify.com"
                className="text-[#00a95a] transition-colors hover:text-[#006f3b]"
              >
                info@evtrify.com
              </a>
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:+2349043548507"
              className="rounded-full border border-[#00a95a] px-5 py-3 text-center text-[14px] text-[#006f3b] transition-colors hover:bg-[#f3fff8]"
            >
              Call 0904 354 8507
            </a>

            <a
              href="https://wa.me/2349043548507"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#00a95a] px-5 py-3 text-center text-[14px] text-white transition-colors hover:bg-[#009950]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
