"use client"
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { Select } from "@repo/ui/Select";
import { useState } from "react";
import { createOnRampTransaction } from "../app/lib/actions/onRampTransaction";

const SUPPORTED_BANKS = [{
    name: "HDFC Bank",
    redirectUrl: "https://netbanking.hdfcbank.com"
}, {
    name: "Axis Bank",
    redirectUrl: "https://www.axisbank.com/"
}, {
    name: "ICICI Bank",
    redirectUrl: "https://www.icicibank.com/"
},
{
    name: "State Bank of India",
    redirectUrl: "https://onlinesbi.sbi.bank.in/"
}];

type TransactionFeedback = {
    type: "success" | "error";
    message: string;
} | null;

export const AddMoney = () => {
    const [amount, setAmount] = useState("");
    const [provider, setProvider] = useState(SUPPORTED_BANKS[0]?.name || "");
    const [redirectUrl, setRedirectUrl] = useState(SUPPORTED_BANKS[0]?.redirectUrl);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [feedback, setFeedback] = useState<TransactionFeedback>(null);

    const amountInPaise = Math.round(Number(amount) * 100);
    const isAmountValid = Number.isFinite(amountInPaise) && amountInPaise > 0;
    
    return <Card title="Add Money" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <form className="w-full space-y-4" onSubmit={async (event) => {
        event.preventDefault();
        setFeedback(null);

        if (!isAmountValid) {
            setFeedback({
                type: "error",
                message: "Enter an amount greater than 0.",
            });
            return;
        }

        setIsSubmitting(true);
        try {
            const result = await createOnRampTransaction(amountInPaise, provider);
            setFeedback({
                type: result.ok ? "success" : "error",
                message: result.message,
            });

            if (result.ok) {
                setAmount("");
                if (redirectUrl) {
                    window.open(redirectUrl, "_blank", "noopener,noreferrer");
                }
            }
        } catch (error) {
            setFeedback({
                type: "error",
                message: error instanceof Error ? error.message : "Transaction failed. Please try again.",
            });
        } finally {
            setIsSubmitting(false);
        }
    }}>
        <div className="space-y-2">
            <label htmlFor="amount" className="block text-sm font-medium text-slate-800">
                Amount
            </label>
            <input
                id="amount"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder="500"
                aria-invalid={feedback?.type === "error" && !isAmountValid ? "true" : undefined}
                className="block min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-950 shadow-inner transition focus:border-[#6a51a6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6a51a6]/30"
            />
            <p className="text-xs text-slate-500">Enter the amount in INR.</p>
        </div>
        <div className="space-y-2 text-left">
            <label className="block text-sm font-medium text-slate-800">
                Bank
            </label>
        <Select onSelect={(value) => {
            setRedirectUrl(SUPPORTED_BANKS.find(x => x.name === value)?.redirectUrl || "")
            setProvider(SUPPORTED_BANKS.find(x => x.name === value)?.name || "");
        }} options={SUPPORTED_BANKS.map(x => ({
            key: x.name,
            value: x.name
        }))} />
        </div>

        {feedback ? (
            <div
                role="status"
                className={`rounded-2xl border p-4 text-sm shadow-sm ${
                    feedback.type === "success"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                        : "border-rose-200 bg-rose-50 text-rose-900"
                }`}
            >
                <div className="font-semibold">
                    {feedback.type === "success" ? "Transaction completed" : "Transaction failed"}
                </div>
                <div className="mt-1 text-xs opacity-80">{feedback.message}</div>
            </div>
        ) : null}

        <div className="flex justify-center pt-2">
            <Button
                type="submit"
                disabled={isSubmitting}
                className="min-h-11 w-full rounded-xl bg-[#166534] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14532d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
            {isSubmitting ? "Processing..." : "Add Money"}
            </Button>
        </div>
    </form>
</Card>
}
