import { Button } from "./button";

interface AppbarProps {
    user?: {
        name?: string | null;
    },
    onSignin: () => void,
    onSignup?: () => void,
    onSignout: () => void
}

export const Appbar = ({
    user,
    onSignin,
    onSignup,
    onSignout
}: AppbarProps) => {
    return <div className="flex justify-between items-center border-b py-2 px-4">
        <div className="text-lg transition-transform duration-300 hover:scale-105 font-semibold cursor-pointer">
            PayTM
        </div>
        <div className="flex items-center gap-2">
            {!user && onSignup ? (
                <Button className="rounded border border-slate-300 bg-white p-2 text-slate-700 hover:bg-slate-50 cursor-pointer" onClick={onSignup}>
                    Sign up
                </Button>
            ) : null}
            <Button className={user? "bg-red-500 rounded p-2 text-white hover:bg-red-600 cursor-pointer" : "bg-blue-500 rounded p-2 text-white hover:bg-blue-600 cursor-pointer"} onClick={user ? onSignout : onSignin}>{user ? "Logout" : "Login"} </Button>
        </div>
    </div>
}
