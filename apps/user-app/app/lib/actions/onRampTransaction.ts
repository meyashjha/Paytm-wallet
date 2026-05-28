"use server"
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { authOptions } from "../auth";
import { prisma } from "@repo/orm/client";

export async function createOnRampTransaction(amount: number, provider: string) {

    const session = await getServerSession(authOptions);
    const token = crypto.randomUUID();
    if (!session) {
        throw new Error("Unauthorized");
    }
    const userId = Number(session?.user?.id);

    if (!userId) {
        throw new Error("User Not Found");
    }

    if (!Number.isInteger(amount) || amount <= 0) {
        return {
            ok: false,
            message: "Enter a valid amount before adding money.",
        };
    }

    const transaction = await prisma.onRampTransaction.create({
        data: {
            token,
            amount,
            status: "Processing",
            provider,
            startTime: new Date(),
            userId,
        },
    });

    const bankUrl = process.env.NEXTAUTH_BANK_URL;
    if (!bankUrl) {
        throw new Error("NEXTAUTH_BANK_URL is not set");
    }

    const webhookUrl = new URL("/bank-webhook", bankUrl).toString();
    let webhookError: string | null = null;

    try {
        const response = await fetch(webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                token,
                user_identifier: userId,
                amount,
            }),
        });

        if (!response.ok) {
            const errorBody = await response.text().catch(() => "");
            webhookError = `Bank webhook failed: ${response.status} ${response.statusText}`;
            if (errorBody) {
                webhookError += ` - ${errorBody}`;
            }
        }
    } catch (err) {
        webhookError = err instanceof Error ? err.message : "Bank webhook failed";
    }

    if (webhookError) {
        try {
            await prisma.onRampTransaction.update({
                where: { token },
                data: { status: "Failure" },
            });
        } catch (updateErr) {
            console.error("Failed to mark transaction as Failure", updateErr);
        }

        revalidatePath("/dashboard");
        revalidatePath("/transactions");
        revalidatePath("/transfer");

        return {
            ok: false,
            message: webhookError,
            transaction,
        };
    }

    revalidatePath("/dashboard");
    revalidatePath("/transactions");
    revalidatePath("/transfer");

    return {
        ok: true,
        message: "Money added successfully.",
        transaction
    };
}
