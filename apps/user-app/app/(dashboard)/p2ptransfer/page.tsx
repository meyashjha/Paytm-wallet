import { SendMoneyCard } from "../../../components/SendMoneyCard";


export default function P2PTransferPage() {
  return (
    <div className="w-full px-4 py-6 md:px-8">
        <div className="mb-8">
          <div className="text-4xl text-[#6a51a6] font-bold">
            P2P Transfer
          </div>
          <p className="mt-2 max-w-2xl text-sm text-slate-500">
            Send money to another PayTM Clone user by email. Your dashboard balance updates after a successful transfer.
          </p>
        </div>
        <div className="mx-auto max-w-xl">
          <SendMoneyCard/>
        </div>
    </div>
  );
}
