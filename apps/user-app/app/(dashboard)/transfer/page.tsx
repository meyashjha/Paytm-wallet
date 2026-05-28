import { AddMoney } from "../../../components/AddMoneyCard";
import { getServerSession } from "next-auth";
import { authOptions } from "../../lib/auth";
import { redirect } from "next/navigation";

export default async function TransferPage() {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
        redirect("/signin");
    }

    return <div className="w-full px-4 py-6 md:px-8">
        <div className="mb-8">
            <div className="text-4xl text-[#6a51a6] font-bold">
                Transfer
            </div>
            <p className="mt-2 max-w-2xl text-sm text-slate-500">
                Add money from your bank. Your balance updates on the dashboard and the full history lives on the transactions page.
            </p>
        </div>
        <div className="mx-auto max-w-xl">
                <AddMoney />
        </div>
    </div>
}
