export interface PageBackgroundProps {
  /** Toggle the subtle geometric grid overlay. */
  showGrid?: boolean
}

/**
 * Fixed ambient backdrop providing restrained blue/purple radial glow
 * and a subtle grid pattern without interfering with foreground contrast.
 */
export function PageBackground({ showGrid = true }: PageBackgroundProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-canvas" />

      {showGrid ? (
        <div className="absolute inset-0 bg-subtle-grid opacity-55 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      ) : null}

      {/* Top electric-blue radial glow */}
      <div className="absolute -top-48 left-1/2 h-[34rem] w-[62rem] -translate-x-1/2 rounded-full bg-accent-blue/14 blur-[120px]" />

      {/* Mid-left indigo accent glow */}
      <div className="absolute top-[36%] -left-40 h-[26rem] w-[36rem] rounded-full bg-accent-indigo/10 blur-[110px]" />

      {/* Bottom-right violet accent glow */}
      <div className="absolute right-[-8rem] bottom-[-6rem] h-[28rem] w-[42rem] rounded-full bg-accent-violet/14 blur-[120px]" />
    </div>
  )
}
