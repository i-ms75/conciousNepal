/* TrustSection — Why political accountability matters */

/* Reusable feature card */
const TrustCard = ({ icon, title, description }) => (
    <div className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-all hover:border-teal-500/30 hover:bg-slate-900/80">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 transition-colors group-hover:bg-teal-500/20">
            {icon}
        </div>
        <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
        <p className="text-sm leading-relaxed text-slate-400">{description}</p>
    </div>
);

const TRUST_ITEMS = [
    {
        title: "Democracy Needs Accountability",
        description:
            "Elected representatives make ambitious promises during elections. Without systematic tracking, citizens have no reliable way to measure whether those promises translate into real action.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
            </svg>
        ),
    },
    {
        title: "Data-Driven Civic Engagement",
        description:
            "When citizens have access to clear, verifiable data on MP performance, public discourse shifts from opinion to evidence — strengthening democracy from the ground up.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
        ),
    },
    {
        title: "Manifesto Tracking Matters",
        description:
            "An election manifesto is a contract between leaders and citizens. Tracking its fulfillment ensures that campaign rhetoric meets on-the-ground delivery in every constituency.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
            </svg>
        ),
    },
    {
        title: "Your Vote, Your Voice",
        description:
            "Every citizen deserves to know how their elected representative is performing. Informed voters build an informed nation — that is the foundation of good governance.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
    },
];

const TrustSection = () => {
    return (
        <section id="trust" className="py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-6">
                {/* Section header */}
                <div className="mx-auto max-w-2xl text-center">
                    <p className="mb-2 text-sm font-semibold tracking-widest text-teal-400 uppercase">
                        Our Mission
                    </p>
                    <h2 className="text-3xl font-bold text-white md:text-4xl">
                        Why Political Accountability Matters
                    </h2>
                    <p className="mt-4 text-slate-400">
                        Conscious Nepal exists to bridge the gap between election promises
                        and real development — giving every Nepali citizen the tools to track
                        their representatives.
                    </p>
                </div>

                {/* Cards grid */}
                <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {TRUST_ITEMS.map((item) => (
                        <TrustCard key={item.title} {...item} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustSection;
