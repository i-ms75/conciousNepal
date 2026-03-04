/* HeroSection — Bold headline with mission statement and CTAs */
const HeroSection = () => {
    return (
        <section className="relative overflow-hidden pt-28 pb-20 md:pt-40 md:pb-32">
            {/* Background gradient & pattern */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-amber-400/5" />
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
                        backgroundSize: "40px 40px",
                    }}
                />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 text-center">
                {/* Badge */}
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-sm text-teal-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                    Civic Transparency Platform for Nepal
                </div>

                {/* Headline */}
                <h1 className="mx-auto max-w-4xl text-4xl leading-tight font-extrabold tracking-tight text-white md:text-6xl md:leading-tight">
                    Where Promises{" "}
                    <span className="bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent">
                        Meet Progress
                    </span>
                </h1>

                {/* Subheadline */}
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 md:text-xl">
                    Conscious Nepal tracks the manifesto promises made by Members of
                    Parliament against their actual development work — empowering citizens
                    with the data they need to hold elected leaders accountable.
                </p>

                {/* CTAs */}
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <a
                        href="#dashboard"
                        className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-500/25 transition-all hover:bg-teal-600 hover:shadow-teal-500/40"
                    >
                        Explore MP Performance
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                    <a
                        href="#how-it-works"
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-7 py-3.5 text-sm font-semibold text-slate-300 transition-all hover:border-slate-600 hover:bg-slate-800"
                    >
                        Learn How It Works
                    </a>
                </div>

                {/* Stats bar */}
                <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
                    {[
                        { value: "275", label: "MPs Tracked" },
                        { value: "1,200+", label: "Promises Logged" },
                        { value: "77", label: "Districts Covered" },
                        { value: "100%", label: "Open Data" },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-4 backdrop-blur-sm"
                        >
                            <p className="text-2xl font-bold text-white">{stat.value}</p>
                            <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
