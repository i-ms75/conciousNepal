/* HowItWorks — 4-step process breakdown */

const STEPS = [
    {
        step: "01",
        title: "Promises Collected",
        description:
            "We systematically collect manifesto promises made by every MP during the general election from publicly available documents and records.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="12" y1="18" x2="12" y2="12" />
                <line x1="9" y1="15" x2="15" y2="15" />
            </svg>
        ),
    },
    {
        step: "02",
        title: "Projects Tracked",
        description:
            "Development projects and government initiatives in each constituency are tracked using publicly available government data and verified records.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
        ),
    },
    {
        step: "03",
        title: "Progress Verified",
        description:
            "Each promise is cross-referenced against completed or ongoing projects, with status verified through official records and public data sources.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
        ),
    },
    {
        step: "04",
        title: "Citizens Monitor",
        description:
            "Citizens can explore MP scorecards, compare constituency performance, and make informed decisions about their elected representatives.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
        ),
    },
];

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="relative py-20 md:py-28">
            {/* Subtle background divider */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-slate-800/20 to-transparent" />

            <div className="relative mx-auto max-w-7xl px-6">
                {/* Section header */}
                <div className="mx-auto max-w-2xl text-center">
                    <p className="mb-2 text-sm font-semibold tracking-widest text-amber-400 uppercase">
                        Process
                    </p>
                    <h2 className="text-3xl font-bold text-white md:text-4xl">
                        How the Platform Works
                    </h2>
                    <p className="mt-4 text-slate-400">
                        A transparent, data-driven approach to tracking the performance of
                        Nepal&apos;s elected representatives — from promise to delivery.
                    </p>
                </div>

                {/* Steps */}
                <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {STEPS.map((item, idx) => (
                        <div key={item.step} className="relative">
                            {/* Connector line (hidden on last item and on mobile) */}
                            {idx < STEPS.length - 1 && (
                                <div className="absolute top-10 left-full hidden h-px w-8 bg-gradient-to-r from-slate-700 to-transparent lg:block" />
                            )}

                            <div className="flex flex-col items-start rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
                                {/* Step number + icon */}
                                <div className="mb-4 flex items-center gap-3">
                                    <span className="text-xs font-bold text-slate-600">
                                        {item.step}
                                    </span>
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400">
                                        {item.icon}
                                    </div>
                                </div>
                                <h3 className="mb-2 text-lg font-semibold text-white">
                                    {item.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-slate-400">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
