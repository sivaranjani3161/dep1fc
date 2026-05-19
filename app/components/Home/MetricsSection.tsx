import metricsData from "@/app/data/metrics.json";

export default function MetricsSection() {
  const metrics = metricsData.metrics.slice(0, 3);

  return (
    <section className="w-full bg-white border-y border-slate-100 py-4 sm:py-5">
      <div className="max-w-[900px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {metrics.map((m, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center text-center
                bg-white rounded-2xl
                py-4 px-2 sm:py-5 sm:px-4
                min-h-[90px] sm:min-h-[100px]
                shadow-[0_2px_12px_rgba(0,184,198,0.12)]
                border border-[#00B8C6]/25
                hover:shadow-[0_4px_20px_rgba(0,184,198,0.22)]
                hover:border-[#00B8C6]/50
                transition-all duration-200"
            >
              <div className="flex items-baseline justify-center gap-0.5">
                <span className="text-[22px] sm:text-[26px] lg:text-[32px] font-extrabold text-[#00B8C6] leading-none">
                  {m.value}
                </span>
                <span className="text-[15px] sm:text-[18px] lg:text-[22px] font-bold text-[#00B8C6] leading-none">
                  {m.suffix}
                </span>
              </div>

              <p className="mt-[6px] text-[11px] sm:text-[11px] lg:text-[12px] text-slate-500 font-medium leading-tight tracking-wide">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}