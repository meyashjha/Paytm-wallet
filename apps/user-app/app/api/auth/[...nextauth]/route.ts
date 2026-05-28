import NextAuth from "next-auth"
import { authOptions } from "../../../lib/auth"

const handler =  NextAuth(authOptions) ;

export { handler as GET, handler as POST };

// the above is same as 
// export const GET = handler
// export const POST = handler