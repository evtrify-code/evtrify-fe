import Image from "next/image";

const services = [
  {
    icon: "/landing/driver.svg",
    title: "For EV Drivers",
    description: "Find Charging Stations easily",
    highlighted: false,
  },
  {
    icon: "/landing/ev-charging.svg",
    title: "For Charging Stations",
    description: "Get Drivers to your chargers daily",
    highlighted: true,
  },
  {
    icon: "/landing/repair.svg",
    title: "For Technicians",
    description: "Provide services to EV owners regularly",
    highlighted: false,
  },
  {
    icon: "/landing/repair.svg",
    title: "For EV Service Workshops",
    description: "Get EV/Fleet owners coming in steadily",
    highlighted: false,
  },
  {
    icon: "/landing/fleet.svg",
    title: "For Fleet Owners",
    description: "Get any EV services for your fleet quickly",
    highlighted: false,
  },
  {
    icon: "/landing/driver.svg",
    title: "For Car Dealers",
    description: "Buy & Sell your EVs speedily",
    highlighted: false,
  },
];

export default function ServicesGrid() {
  return (
    <section className="max-w-360 mx-auto px-4 md:px-25 py-12 md:py-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {services.map((s) => (
          <div
            key={s.title}
            className={`
              rounded-[20px] h-50 flex flex-col justify-center px-8 gap-1
              ${s.highlighted
                ? "bg-[#006f3b]"
                : "bg-white border border-[#d6d6d6]"
              }
            `}
          >
            <div className="relative w-12 h-12 mb-1">
              <Image
                src={s.icon}
                alt={s.title}
                fill
                className="object-contain object-left"
              />
            </div>
            <p className={`text-[22px] leading-snug font-normal ${s.highlighted ? "text-white" : "text-[#363636]"}`}>
              {s.title}
            </p>
            <p className={`text-[14px] font-light ${s.highlighted ? "text-white" : "text-[#363636]"}`}>
              {s.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
