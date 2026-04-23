import { Loader2 } from 'lucide-react'

export default function DefaultLoading() {
  return (
    <div className="flex min-h-[400px] w-full flex-col items-center justify-center gap-6 animate-in fade-in duration-700">
      <div className="relative">
        <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[var(--lagoon)] to-[var(--palm)] opacity-20 blur-2xl animate-pulse" />
        <Loader2 className="h-12 w-12 animate-spin text-[var(--lagoon)] duration-[1500ms]" />
      </div>
      <div className="flex flex-col items-center gap-1">
        <span className="island-kicker text-[0.7rem] tracking-[0.2em] opacity-70">
          Please wait
        </span>
        <h3 className="display-title text-lg font-bold text-[var(--sea-ink)]">
          Preparing Excellence
        </h3>
      </div>
    </div>
  )
}
