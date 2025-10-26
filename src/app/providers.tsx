"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ConnectButton, RainbowKitProvider } from "@rainbow-me/rainbowkit"
import config from "@/rainbowKitConfig"
import { ReactNode } from "react"
import { WagmiProvider } from "wagmi"
import { useState } from "react"
import "@rainbow-me/rainbowkit/styles.css"

export function Providers(props: { children: ReactNode}) {
    const [queryClient] = useState(() => new QueryClient())
    return (
        <QueryClientProvider client={queryClient}>
            <WagmiProvider config={config}>
                <RainbowKitProvider>
                    <ConnectButton />
                    {props.children}
                </RainbowKitProvider>
            </WagmiProvider>
        </QueryClientProvider>
    )
}