/* CallToAction — Encourage citizens to explore */
const CallToAction = () => {
    return (
        <section id="cta" className="py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-6">
                <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-teal-900/30 px-8 py-16 text-center md:px-16 md:py-20">
                    {/* Background decorations */}
                    <div className="pointer-events-none absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 opacity-20">
                        <div className="h-72 w-72 rounded-full bg-teal-500/30 blur-3xl" />
                    </div>
                    <div className="pointer-events-none absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 opacity-20">
                        <div className="h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
                    </div>

                    <div className="relative">
                        <h2 className="mx-auto max-w-2xl text-3xl font-bold text-white md:text-4xl">
                            Your Representatives Work for You.{" "}
                            <span className="bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent">
                                Hold Them Accountable.
                            </span>
                        </h2>
                        <p className="mx-auto mt-5 max-w-xl text-slate-400">
                            Explore MP scorecards, track manifesto promises, and stay informed
                            about the development progress in your constituency. Democracy
                            works best when citizens participate.
                        </p>

                        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <a
                                href="#dashboard"
                                className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-500/25 transition-all hover:bg-teal-600 hover:shadow-teal-500/40"
                            >
                                Explore MPs Now
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </a>
                            <a
                                href="#trust"
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-7 py-3.5 text-sm font-semibold text-slate-300 transition-all hover:border-slate-600 hover:bg-slate-800"
                            >
                                Learn About Our Mission
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;
