export default function SummaryCard({ title, value, icon: Icon, color }) {
    return (
        <div className="flex min-w-0 items-center gap-4 rounded-xl border border-slate-700/60 p-4">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${color}`}>
                <Icon size={23} />
            </div>

            <div className="min-w-0">
                <p className="text-sm text-slate-400">{title}</p>
                <p className="mt-1 text-2xl font-semibold text-white">
                    {value}
                </p>
            </div>
        </div>
    );
}