"use server"
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { authOptions } from "../auth";
import { Prisma, prisma } from "@repo/orm/client";

type P2PTransferResult = {
    ok: boolean;
    message: string;
};

export async function p2pTransfer(to: string, amount: number) {
    const session = await getServerSession(authOptions);
    const from = session?.user?.id;
    if (!from) {
        return {
            ok: false,
            message: "Error while sending"
        } satisfies P2PTransferResult;
    }
    if (!Number.isInteger(amount) || amount <= 0) {
        return {
            ok: false,
            message: "Enter a valid amount"
        } satisfies P2PTransferResult;
    }
    const toUser = await prisma.user.findFirst({
        where: {
            email: to
        }
    });

    if (!toUser) {
        return {
            ok: false,
            message: "User not found"
        } satisfies P2PTransferResult;
    }
    if (toUser.id === Number(from)) {
        return {
            ok: false,
            message: "You cannot transfer money to yourself"
        } satisfies P2PTransferResult;
    }

    try {
        await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
            await tx.$queryRaw`SELECT * FROM "Balance" WHERE "userId" = ${Number(from)} FOR UPDATE`;
            const fromBalance = await tx.balance.findUnique({
                where: { userId: Number(from) },
            });
            if (!fromBalance || fromBalance.amount < amount) {
                throw new Error("Insufficient funds");
            }

            await tx.balance.update({
                where: { userId: Number(from) },
                data: { amount: { decrement: amount } },
            });

            await tx.balance.upsert({
                where: { userId: toUser.id },
                update: { amount: { increment: amount } },
                create: {
                    userId: toUser.id,
                    amount,
                    locked: 0,
                },
            });

            await tx.p2pTransfer.create({
                data: {
                    fromUserId: Number(from),
                    toUserId: toUser.id,
                    amount: amount,
                    timestamp: new Date(),
                }
            })
        });
    } catch (error) {
        return {
            ok: false,
            message: error instanceof Error ? error.message : "Transfer failed"
        } satisfies P2PTransferResult;
    }

    revalidatePath("/dashboard");

    return {
        ok: true,
        message: "Transfer successful"
    } satisfies P2PTransferResult;
}
