import { getServerSession } from "next-auth";

import { NextResponse } from "next/server";
import { authOptions } from '../../lib/auth';

export async function GET() {
    try{
         const session =  await getServerSession(authOptions);
        if (session?.user) {
         return NextResponse.json({ user : session?.user });
             }

    }catch(err){
        console.log("Error in getting session:", err);
    }

    return NextResponse.json({ message: "You are not logged in" }, { status: 401 });
}
