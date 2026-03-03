"use client"

import dynamic from "next/dynamic"

const DividerCanvas = dynamic(() => import("./divider-canvas"), {
  ssr: false,
  loading: () => <div className="w-full h-32 bg-background" />,
})

export default function SceneDivider({ variant = "chain" }: { variant?: "chain" | "gears" | "sparks" }) {
  return (
    <div className="relative w-full h-32 lg:h-40 overflow-hidden bg-charcoal">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background z-10 pointer-events-none" />
      <div className="absolute inset-0 dark:opacity-100 opacity-70">
        <DividerCanvas variant={variant} />
      </div>
    </div>
  )
}
