"use client"

import { Provider } from "react-redux"
import { appStore } from "@repo/store/appStore"
import { SessionProvider } from "next-auth/react";

export function ReduxProvider({ children }: {children: React.ReactNode;}) {
  return <SessionProvider><Provider store={appStore()}>{children}</Provider></SessionProvider>
}
