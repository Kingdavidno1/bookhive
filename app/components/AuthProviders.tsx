"use client"
import { SessionProvider } from "next-auth/react"

export const Providers = ({children}: any)=>{
  return(
    <div>
      <SessionProvider>
        {children}
      </SessionProvider>
    </div>
  )
}