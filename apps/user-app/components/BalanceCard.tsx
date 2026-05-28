import { Card } from "@repo/ui/card";

const formatInr = (amountInPaise: number) => {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amountInPaise / 100);
};

export const BalanceCard = ({amount, locked}: {
    amount: number;
    locked: number;
}) => {
    return <Card title={"Balance"} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex justify-between border-b border-slate-300 pb-2">
            <div className="pt-2">
                Unlocked balance
            </div>
            <div className="font-mono tabular-nums">
                {formatInr(amount)}
            </div>
        </div>
        <div className="flex justify-between border-b border-slate-300 py-2">
            <div>
                Total Locked Balance
            </div>
            <div className="font-mono tabular-nums">
                {formatInr(locked)}
            </div>
        </div>
        <div className="flex justify-between border-b border-slate-300 py-2">
            <div>
                Total Balance
            </div>
            <div className="font-mono tabular-nums">
                {formatInr(locked + amount)}
            </div>
        </div>
    </Card>
}
