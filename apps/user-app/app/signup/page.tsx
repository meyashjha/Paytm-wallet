import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../lib/auth";
import { SignupForm } from "./SignupForm";

export default async function SignupPage() {
  const session = await getServerSession(authOptions);

  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-[calc(100vh-57px)] bg-gradient-to-br from-slate-50 via-white to-[#f3f0ff] px-4 py-12">
      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[1fr_440px]">
        <section className="space-y-5">
          <div className="inline-flex rounded-full border border-[#6a51a6]/20 bg-white/80 px-3 py-1 text-xs font-semibold text-[#6a51a6] shadow-sm">
            PayTM Clone Wallet
          </div>
          <div className="space-y-3">
            <h1 className="max-w-xl text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">
              Create your wallet account in under a minute.
            </h1>
            <p className="max-w-xl text-base leading-7 text-slate-600">
              Sign up with your email and phone number, then add money, transfer funds,
              and track every transaction from one dashboard.
            </p>
          </div>
          <div className="grid max-w-xl gap-3 sm:grid-cols-3">
            {["Secure login", "Instant balance", "Clear history"].map((item) => (
              <div key={item} className="rounded-2xl border border-white bg-white/75 p-4 text-sm font-semibold text-slate-700 shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/70">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-950">Sign up</h2>
            <p className="mt-1 text-sm text-slate-500">
              Use real details here, because email and phone must be unique.
            </p>
          </div>
          <SignupForm />
        </section>
      </div>
    </main>
  );
}
