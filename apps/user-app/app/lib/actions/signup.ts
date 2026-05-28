"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@repo/orm/client";

type SignupResult = {
  ok: boolean;
  message: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isPrismaUniqueError = (error: unknown) => {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "P2002"
  );
};

export async function signupUser(formData: FormData): Promise<SignupResult> {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const number = String(formData.get("number") || "").replace(/\D/g, "");
  const password = String(formData.get("password") || "");

  if (!name || name.length < 2) {
    return { ok: false, message: "Name must be at least 2 characters." };
  }

  if (!EMAIL_PATTERN.test(email)) {
    return { ok: false, message: "Enter a valid email address." };
  }

  if (number.length < 10 || number.length > 15) {
    return { ok: false, message: "Enter a valid phone number." };
  }

  if (password.length < 8) {
    return { ok: false, message: "Password must be at least 8 characters." };
  }

  try {
    await prisma.user.create({
      data: {
        name,
        email,
        number,
        password: await bcrypt.hash(password, 11),
        Balance: {
          create: {
            amount: 0,
            locked: 0,
          },
        },
      },
    });

    return { ok: true, message: "Account created successfully." };
  } catch (error) {
    if (isPrismaUniqueError(error)) {
      return {
        ok: false,
        message: "An account with this email or phone number already exists.",
      };
    }

    console.error("Signup failed:", error);
    return {
      ok: false,
      message: "Could not create your account. Please try again.",
    };
  }
}
