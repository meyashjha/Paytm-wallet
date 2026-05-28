
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@repo/orm/client";
import { OnRampTransactions } from "../../../components/OnRampTransactions";
import { authOptions } from "../../lib/auth";

async function getOnRampTransactions(userId: number) {
    const txns = await prisma.onRampTransaction.findMany({
        where: {
            userId
        },
        orderBy: {
            startTime: "desc"
        }
    });
    return txns.map(t => ({
        id: t.id,
        time: t.startTime,
        amount: t.amount,
        status: t.status,
        provider: t.provider
    }))
}

export default function TransactionsPage() {
    return <Transactions />
}

async function Transactions() {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
        redirect("/signin");
    }

    const transactions = await getOnRampTransactions(Number(session.user.id));

    return <div className="w-full px-4 py-6 md:px-8">
        <div className="mb-8">
            <div className="text-4xl text-[#6a51a6] font-bold">
                Transactions
            </div>
            <p className="mt-2 max-w-2xl text-sm text-slate-500">
                Every add-money request, newest first.
            </p>
        </div>
        <div className="max-w-3xl">
            <OnRampTransactions title="Transaction History" transactions={transactions} />
        </div>
    </div>
}
