"use client";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  const stats = [
    { 
      labelTop: "Over", 
      number: 3, 
      suffix: "+", 
      labelBottom: "Years of Experience" 
    },
    { labelTop: "Fulfilled", number: 1000, suffix: "+", labelBottom: "Orders" },
    {
      labelTop: "More Than",
      number: 300,
      suffix: "+",
      labelBottom: "Satisfied Clients",
    },
    {
      labelTop: "Serving Over",
      number: 50,
      suffix: "+",
      labelBottom: "Cities",
    },
  ];

  return (
    <section
      ref={ref}
      className="flex flex-col items-center text-center py-16 bg-gradient-to-r from-gray-100 to-gray-300 text-gray-800"
    >
      <h2 className="text-2xl md:text-3xl font-bold  mb-12">
        DRIVEN BY QUALITY,&nbsp; DRIVEN BY TRUST
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center justify-center p-6 rounded-xl`}
          >
            <p className=" font-medium mb-2">{stat.labelTop}</p>
            <h3 className="text-[#6FC1C4] text-4xl md:text-5xl font-bold">
              {inView && (
                <CountUp end={stat.number} duration={4} suffix={stat.suffix} />
              )}
            </h3>
            <p className=" font-medium mt-2">{stat.labelBottom}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
