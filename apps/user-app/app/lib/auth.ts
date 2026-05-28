import type { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { prisma } from "@repo/orm/client"

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: "/signin",
  },
  providers: [
      CredentialsProvider({
    name: "Credentials",
    credentials: {
      email: { label: "Email", type: "text", placeholder: "yash@example.com", required: true },
      number:{label:"number",type:"number", placeholder:"91xxxxxxxx", required:false },
      password: { label: "Password", type: "password", required: true }
    },
    async authorize(credentials) {
      const user = await prisma.user.findFirst({
        where: {
            email: credentials?.email || "",
        },
        select: {
            id: true,
            name: true,
            email: true,
            number:true,
            password: true,
        }
      })
      if (user) {
        const isPasswordValid = await bcrypt.compare(credentials?.password || "", user.password);
        if (!isPasswordValid) {
            return null;
        }
        return { id: String(user.id), name: user.name, email: user.email };
      } else {
        // If you return null then an error will be displayed advising the user to check their details.
        return null
        // You can also Reject this callback with an Error thus the user will be sent to the error page with the error message as a query parameter
      }
    }
  })
],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = token.id;
      }
      return session;
    },
  },
}



