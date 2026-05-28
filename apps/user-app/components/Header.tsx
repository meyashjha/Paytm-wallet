"use client"
import { Appbar } from "@repo/ui/Appbar"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation";

const Header = () => {
    const session = useSession();
    const router = useRouter();
  return (
        <>
        <Appbar onSignin={() => router.push("/signin")} onSignup={() => router.push("/signup")} onSignout={async() => { await signOut(); router.push('/signin'); }} user={session.data?.user}></Appbar>
        </>
    )
}

export default Header;
