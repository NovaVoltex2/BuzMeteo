import type { ReactNode } from "react"
import Link from "next/link"

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#080c18]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-white/5">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl">⛅</span>
            <span className="font-display font-bold text-lg">Buzmeteo</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 flex flex-col gap-1">
          <Link href="/dashboard" className="p-2 hover:bg-white/5 rounded-lg text-sm text-amber-primary font-medium">Dashboard</Link>
          <Link href="/business" className="p-2 hover:bg-white/5 rounded-lg text-sm text-slate-400">Business Profile</Link>
          <Link href="/forecast" className="p-2 hover:bg-white/5 rounded-lg text-sm text-slate-400">Forecast</Link>
          <Link href="/insights" className="p-2 hover:bg-white/5 rounded-lg text-sm text-slate-400">Insights</Link>
          <Link href="/recommendations" className="p-2 hover:bg-white/5 rounded-lg text-sm text-slate-400">Recommendations</Link>
        </nav>
        
        <div className="p-4 border-t border-white/5">
          <Link href="/settings" className="p-2 hover:bg-white/5 rounded-lg text-sm text-slate-400 block">Settings</Link>
        </div>
      </aside>

      <main className="flex-1 flex flex-col">
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8">
          <h1 className="text-lg font-bold">Dashboard</h1>
          <div className="flex items-center gap-4">
             <div className="w-8 h-8 rounded-full bg-amber-primary/10 border border-amber-primary/20 flex items-center justify-center text-xs font-bold text-amber-primary">UA</div>
          </div>
        </header>

        <div className="flex-1 p-8 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
