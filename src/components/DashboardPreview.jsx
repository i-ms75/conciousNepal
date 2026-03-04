/* DashboardPreview — Mock MP scorecard preview */

/* Progress bar component */
const ProgressBar = ({ percentage, color = "bg-teal-500" }) => (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
        <div
            className={`h-full rounded-full ${color} transition-all duration-700`}
            style={{ width: `${percentage}%` }}
        />
    </div>
);

/* A single promise row */
const PromiseRow = ({ label, status, statusColor }) => (
    <div className="flex items-center justify-between border-b border-slate-800 py-2.5 last:border-0">
        <span className="text-sm text-slate-300">{label}</span>
        <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColor}`}
        >
            {status}
        </span>
    </div>
);

const DashboardPreview = () => {
    /* Sample data for visual preview */
    const samplePromises = [
        {
            label: "Build 50km rural road network",
            status: "Completed",
            statusColor: "bg-emerald-500/20 text-emerald-400",
        },
        {
            label: "Establish community health post",
            status: "In Progress",
            statusColor: "bg-amber-500/20 text-amber-400",
        },
        {
            label: "Upgrade district school facilities",
            status: "In Progress",
            statusColor: "bg-amber-500/20 text-amber-400",
        },
        {
            label: "Irrigation project for 200 hectares",
            status: "Not Started",
            statusColor: "bg-slate-500/20 text-slate-400",
        },
        {
            label: "Youth skills training program",
            status: "Completed",
            statusColor: "bg-emerald-500/20 text-emerald-400",
        },
    ];

    return (
        <section id="dashboard" className="py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-6">
                {/* Section header */}
                <div className="mx-auto max-w-2xl text-center">
                    <p className="mb-2 text-sm font-semibold tracking-widest text-teal-400 uppercase">
                        Preview
                    </p>
                    <h2 className="text-3xl font-bold text-white md:text-4xl">
                        MP Performance Dashboard
                    </h2>
                    <p className="mt-4 text-slate-400">
                        Every MP gets a transparent scorecard — a data snapshot of promises
                        made, projects delivered, and progress towards their manifesto goals.
                    </p>
                </div>

                {/* Dashboard preview card */}
                <div className="mx-auto mt-14 max-w-2xl">
                    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-900/60 shadow-2xl shadow-black/30">
                        {/* Card header */}
                        <div className="border-b border-slate-800 bg-slate-900/80 px-6 py-5">
                            <div className="flex items-center gap-4">
                                {/* Avatar placeholder */}
                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-500/20 text-lg font-bold text-teal-400">
                                    MP
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs text-slate-500">
                                        Sample MP Scorecard
                                    </p>
                                    <h3 className="text-lg font-semibold text-white">
                                        Member of Parliament
                                    </h3>
                                    <p className="text-sm text-slate-400">
                                        Constituency Name, Province
                                    </p>
                                </div>

                                {/* Score badge */}
                                <div className="rounded-xl border border-teal-500/30 bg-teal-500/10 px-3 py-2 text-center">
                                    <p className="text-2xl font-bold text-teal-400">42%</p>
                                    <p className="text-[10px] text-teal-300/70 uppercase">
                                        Delivered
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Stats row */}
                        <div className="grid grid-cols-3 border-b border-slate-800">
                            {[
                                { label: "Promises Made", value: "12" },
                                { label: "Completed", value: "5" },
                                { label: "In Progress", value: "4" },
                            ].map((stat) => (
                                <div
                                    key={stat.label}
                                    className="border-r border-slate-800 px-6 py-4 text-center last:border-r-0"
                                >
                                    <p className="text-xl font-bold text-white">{stat.value}</p>
                                    <p className="text-xs text-slate-500">{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        {/* Progress bar */}
                        <div className="px-6 pt-5 pb-3">
                            <div className="mb-2 flex items-center justify-between text-xs">
                                <span className="text-slate-400">Overall Promise Delivery</span>
                                <span className="font-semibold text-teal-400">42%</span>
                            </div>
                            <ProgressBar percentage={42} />
                        </div>

                        {/* Promise list */}
                        <div className="px-6 pt-2 pb-5">
                            <p className="mb-2 text-xs font-medium text-slate-500 uppercase">
                                Recent Promises
                            </p>
                            {samplePromises.map((p) => (
                                <PromiseRow key={p.label} {...p} />
                            ))}
                        </div>
                    </div>

                    {/* Helper text */}
                    <p className="mt-4 text-center text-xs text-slate-600">
                        This is a sample preview. Actual data will reflect real MP
                        performance.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default DashboardPreview;
