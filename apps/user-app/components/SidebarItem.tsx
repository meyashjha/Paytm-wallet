"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export const SidebarItem = ({ href, title, icon }: { href: string; title: string; icon: React.ReactNode }) => {
    const pathname = usePathname()
    const selected = pathname === href

    return <Link href={href} className={`flex min-h-11 items-center rounded-xl ${selected ? "text-[#6a51a6]" : "text-slate-500"} p-2 pl-8 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6a51a6]/30`}>
        <div className="pr-2">
            {icon}
        </div>
        <div className={`font-bold ${selected ? "text-[#6a51a6]" : "text-slate-500"}`}>
            {title}
        </div>
    </Link>
}
