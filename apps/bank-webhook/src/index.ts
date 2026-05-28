import { prisma } from "@repo/orm/client";
import express from "express";

const app = express();
app.use(express.json());
app.post('/bank-webhook',async (req,res)=>{
    try {
        const token = typeof req.body?.token === "string" ? req.body.token : "";
        const userId = Number(req.body?.user_identifier);
        const amount = Number(req.body?.amount);

        if (!token || !Number.isFinite(userId) || !Number.isFinite(amount)) {
            return res.status(400).json({ message: "Invalid payload" });
        }

        const isProcessing = await prisma.onRampTransaction.findFirst({
            where: {
                token,
                status: "Processing",
                amount,
                userId,
            },
        });

        if (!isProcessing) {
            return res.status(409).json({ message: "Transaction is Not processing" });
        }

        await prisma.$transaction([
            prisma.balance.upsert({
                where: { userId },
                update: {
                    amount: {
                        increment: amount,
                    },
                },
                create: {
                    userId,
                    amount,
                    locked: 0,
                },
            }),
            prisma.onRampTransaction.updateMany({
                where: {
                    token,
                },
                data: {
                    status: "Success",
                },
            }),
        ]);

        return res.json({ message: "captured" });
    } catch (err) {
        console.error("bank-webhook error:", err);
        try {
            if (typeof req.body?.token === "string") {
                await prisma.onRampTransaction.updateMany({
                    where: {
                        token: req.body.token,
                    },
                    data: {
                        status: "Failure",
                    },
                });
            }
        } catch (updateErr) {
            console.error("bank-webhook failure update error:", updateErr);
        }
        return res.status(500).json({ message: "Payment Failed" });
    }

});


app.listen(3003,()=>{
    console.log("Bank Webhook is listening on port 3003");
});