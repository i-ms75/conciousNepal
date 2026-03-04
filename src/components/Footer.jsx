/* Footer — Site footer with links, contact, and open data statement */
const Footer = () => {
    const currentYear = new Date().getFullYear();

    const linkGroups = [
        {
            title: "Platform",
            links: [
                { label: "About", href: "#trust" },
                { label: "How It Works", href: "#how-it-works" },
                { label: "Features", href: "#features" },
                { label: "Dashboard", href: "#dashboard" },
            ],
        },
        {
            title: "Transparency",
            links: [
                { label: "Methodology", href: "#" },
                { label: "Data Sources", href: "#" },
                { label: "Open Data Policy", href: "#" },
            ],
        },
        {
            title: "Connect",
            links: [
                { label: "mkush575@gmail.com", href: "mailto:mkush575@gmail.com" },
                { label: "Contribute", href: "#" },
                { label: "Report an Issue", href: "#" },
            ],
        },
    ];

    return (
        <footer className="border-t border-slate-800 bg-slate-950">
            <div className="mx-auto max-w-7xl px-6 py-14">
                <div className="grid gap-10 md:grid-cols-4">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 text-lg font-bold text-white">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/20 text-teal-400">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                </svg>
                            </span>
                            Conscious Nepal
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-slate-500">
                            An open, non-partisan civic platform dedicated to tracking the
                            performance of Nepal&apos;s elected representatives against their
                            manifesto commitments.
                        </p>
                    </div>

                    {/* Link columns */}
                    {linkGroups.map((group) => (
                        <div key={group.title}>
                            <p className="mb-3 text-xs font-semibold tracking-widest text-slate-400 uppercase">
                                {group.title}
                            </p>
                            <ul className="space-y-2">
                                {group.links.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="text-sm text-slate-500 transition-colors hover:text-teal-400"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Open Data Statement */}
                <div className="mt-12 rounded-xl border border-slate-800 bg-slate-900/40 p-5">
                    <p className="text-xs font-semibold tracking-widest text-teal-400/70 uppercase">
                        Open Data Commitment
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                        Conscious Nepal is committed to open data principles. All
                        information presented on this platform is sourced from publicly
                        available government records, election commission documents, and
                        official project data. We believe transparency is a public right —
                        all data on this platform is freely accessible, verifiable, and open
                        for civic use.
                    </p>
                </div>

                {/* Bottom bar */}
                <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 md:flex-row">
                    <p className="text-xs text-slate-600">
                        © {currentYear} Conscious Nepal. Built for civic transparency.
                    </p>
                    <p className="text-xs text-slate-600">
                        Data sourced from various publicly available government records of
                        Nepal.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
