import { Card } from "@repo/ui/card"

const formatInr = (amountInPaise: number) => {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amountInPaise / 100);
};

export const OnRampTransactions = ({
    transactions,
    title = "Recent Transactions",
}: {
    transactions: {
        id: number,
        time: Date,
        amount: number,
        status: string,
        provider: string
    }[];
    title?: string;
}) => {
    if (!transactions.length) {
        return <Card title={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-center">
                <div className="text-sm font-semibold text-slate-800">No transactions yet</div>
                <div className="mt-1 text-xs text-slate-500">Add money and completed transactions will appear here.</div>
            </div>
        </Card>
    }
    return <Card title={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" >
        <div className="divide-y divide-slate-100 pt-2">
            {transactions.map((t) => <div key={t.id} className="flex items-center justify-between gap-4 py-4">
                <div>
                    <div className="text-sm font-medium text-slate-900">
                        {t.status === "Success" ? "Received INR" : "Add money request"}
                    </div>
                    <div className="text-xs text-slate-500">
                        {t.provider} • {t.time.toDateString()}
                    </div>
                </div>
                <div className="flex flex-col items-end justify-center gap-1">
                    <span className="font-mono text-sm font-semibold tabular-nums text-slate-950">
                        + {formatInr(t.amount)}
                    </span>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        t.status === "Success"
                            ? "bg-emerald-50 text-emerald-700"
                            : t.status === "Failure"
                                ? "bg-rose-50 text-rose-700"
                                : "bg-amber-50 text-amber-700"
                    }`}>
                        {t.status}
                    </span>
                </div>

            </div>)}
        </div>
    </Card>
}
