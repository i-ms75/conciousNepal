/* Navbar — Fixed top navigation bar */
const Navbar = () => {
    const navLinks = [
        { label: "Mission", href: "#trust" },
        { label: "How It Works", href: "#how-it-works" },
        { label: "Dashboard", href: "#dashboard" },
        { label: "Features", href: "#features" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                {/* Logo */}
                <a href="#" className="flex items-center gap-2 text-lg font-bold text-white">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/20 text-teal-400">
                        {/* Simple shield icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                    </span>
                    Conscious Nepal
                </a>

                {/* Desktop links */}
                <div className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm text-slate-400 transition-colors hover:text-teal-400"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#cta"
                        className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-600"
                    >
                        Get Involved
                    </a>
                </div>

                {/* Mobile menu button */}
                <button
                    className="text-slate-400 md:hidden"
                    aria-label="Open menu"
                    onClick={() => {
                        const el = document.getElementById("mobile-menu");
                        el?.classList.toggle("hidden");
                    }}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>

            {/* Mobile menu */}
            <div id="mobile-menu" className="hidden border-t border-slate-800 bg-slate-950 px-6 pb-4 md:hidden">
                {navLinks.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        className="block py-2 text-sm text-slate-400 transition-colors hover:text-teal-400"
                        onClick={() => {
                            document.getElementById("mobile-menu")?.classList.add("hidden");
                        }}
                    >
                        {link.label}
                    </a>
                ))}
                <a
                    href="#cta"
                    className="mt-2 block rounded-lg bg-teal-500 px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-teal-600"
                >
                    Get Involved
                </a>
            </div>
        </nav>
    );
};

export default Navbar;
