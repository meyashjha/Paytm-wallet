import Link from "next/link";
import { getServerSession } from "next-auth";
import { prisma } from "@repo/orm/client";
import { BalanceCard } from "../../../components/BalanceCard";
import { authOptions } from "../../lib/auth";
import { redirect } from "next/navigation";

async function getBalance(userId: number) {
    const balance = await prisma.balance.findFirst({
        where: {
            userId
        }
    });
    return {
        amount: balance?.amount || 0,
        locked: balance?.locked || 0
    }
}

export default function DashboardPage() {
    return <Dashboard />
}

async function Dashboard() {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
        redirect("/signin");
    }

    const balance = await getBalance(Number(session.user.id));

    return <div className="w-full px-4 py-6 md:px-8">
        <div className="mb-8">
            <div className="text-4xl text-[#6a51a6] font-bold">
                Dashboard
            </div>
            <p className="mt-2 max-w-2xl text-sm text-slate-500">
                Your wallet summary at a glance. Add money from Transfer, then review every deposit in Transactions.
            </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,420px)_1fr]">
            <BalanceCard amount={balance.amount} locked={balance.locked} />
            <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-5 shadow-sm">
                <div className="text-sm font-semibold text-slate-900">Next moves</div>
                <div className="mt-2 text-sm text-slate-500">
                    On ramp money in wallet, see recent transactions.
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                    <Link className="rounded-xl bg-[#6a51a6] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#59438d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6a51a6]/40 focus-visible:ring-offset-2" href="/transfer">
                        Add money
                    </Link>
                    <Link className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2" href="/transactions">
                        View transactions
                    </Link>
                </div>
            </div>
        </div>
    </div>
}
