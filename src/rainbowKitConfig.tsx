"use client"

import { getDefaultConfig } from "@rainbow-me/rainbowkit"
import { anvil, zksync} from "wagmi/chains"

export default getDefaultConfig({
    appName: "TS Sender App",
    chains: [anvil, zksync],
    projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID!,
    ssr: false,
})