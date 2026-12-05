import { WORK_STEPS } from "@/lib/constants";

export default function WorkProcess() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block bg-[#F4E8D8] text-[#8F3822] text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
              Site Visit Workflow
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#2B2F36] tracking-tight">
              Four Clear Stages From Call to Handover
            </h2>
          </div>
          <p className="text-gray-600 text-sm md:text-base max-w-md">
            Every balcony net or invisible grill job starts with an on-site measurement and finishes with a joint tension check.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORK_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-[#FAFAFA] rounded-2xl p-6 border border-gray-200/80 hover:border-[#B5472D]/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#F4E8D8] text-[#8F3822] font-heading font-extrabold text-base">
                    {item.step}
                  </span>
                  <span className="h-1 flex-1 ml-3 rounded-full bg-gray-200" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-bold text-[#2B2F36] text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
