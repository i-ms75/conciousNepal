/* KeyFeatures — Platform feature highlights */

const FEATURES = [
    {
        title: "Manifesto Promise Tracking",
        description:
            "Every election promise from every MP is logged, categorized, and tracked through its lifecycle — from commitment to completion.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
        ),
    },
    {
        title: "Development Project Monitoring",
        description:
            "Track government-funded projects at the constituency level — from road construction and school upgrades to health facility improvements.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
                <polyline points="17 2 12 7 7 2" />
            </svg>
        ),
    },
    {
        title: "Transparency Reports",
        description:
            "Automatically generated reports give citizens a clear, unbiased snapshot of how their elected representatives are performing.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
        ),
    },
    {
        title: "Public Data Visualization",
        description:
            "Interactive visual dashboards let you explore MP performance data, compare constituencies, and see trends over time at a glance.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
        ),
    },
    {
        title: "Constituency Insights",
        description:
            "Drill into any of Nepal's 165 constituencies to see local development progress, active projects, and how the area's MP is delivering.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
            </svg>
        ),
    },
];

const KeyFeatures = () => {
    return (
        <section id="features" className="relative py-20 md:py-28">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-teal-500/[0.03] to-transparent" />

            <div className="relative mx-auto max-w-7xl px-6">
                {/* Section header */}
                <div className="mx-auto max-w-2xl text-center">
                    <p className="mb-2 text-sm font-semibold tracking-widest text-teal-400 uppercase">
                        Features
                    </p>
                    <h2 className="text-3xl font-bold text-white md:text-4xl">
                        Everything You Need to Stay Informed
                    </h2>
                    <p className="mt-4 text-slate-400">
                        Conscious Nepal provides a comprehensive suite of tools for
                        civic transparency — built for every citizen of Nepal.
                    </p>
                </div>

                {/* Features grid */}
                <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {FEATURES.map((feature) => (
                        <div
                            key={feature.title}
                            className="group rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition-all hover:border-teal-500/20 hover:bg-slate-900/70"
                        >
                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-teal-500/10 text-teal-400 transition-colors group-hover:bg-teal-500/20">
                                {feature.icon}
                            </div>
                            <h3 className="mb-2 text-base font-semibold text-white">
                                {feature.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-slate-400">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default KeyFeatures;
