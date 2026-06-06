export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-4">
          <div className="text-slate-400 text-sm font-medium">Daily Brief</div>
          <div className="text-2xl font-display font-bold text-amber-primary">Sunshine Ahead</div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Expect high foot traffic today. Increase patio staffing and prep extra cold beverages.
          </p>
        </div>
        
        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-4">
          <div className="text-slate-400 text-sm font-medium">Customer Demand</div>
          <div className="text-2xl font-display font-bold text-sky-primary">+24% Increase</div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Compared to average Mondays. Peak demand expected between 12:00 PM and 2:30 PM.
          </p>
        </div>

        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-4">
          <div className="text-slate-400 text-sm font-medium">Inventory Risk</div>
          <div className="text-2xl font-display font-bold text-green-500">Low Waste</div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Inventory levels are optimal for the current forecast. No immediate adjustments needed.
          </p>
        </div>
      </div>

      <div className="p-8 bg-white/5 border border-white/10 rounded-2xl min-h-[400px] flex items-center justify-center text-slate-500">
        Forecast Chart Area (Coming Soon)
      </div>
    </div>
  )
}
