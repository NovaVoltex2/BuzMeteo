export default function InsightsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2">Business Insights</h1>
        <p className="text-slate-400">Analysis of how weather patterns affect your KPIs.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-6">
          <h3 className="text-lg font-bold text-white">Weather-Sales Correlation</h3>
          <div className="aspect-video bg-white/5 rounded-xl flex items-center justify-center text-slate-600 italic">
            Correlation Chart Area
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Your sales show a <span className="text-sky-400 font-bold">0.82 correlation</span> with temperature. 
            For every 5°C increase, we observe a roughly 12% boost in terrace bookings.
          </p>
        </div>

        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-6">
          <h3 className="text-lg font-bold text-white">Staffing Efficiency</h3>
          <div className="aspect-video bg-white/5 rounded-xl flex items-center justify-center text-slate-600 italic">
            Efficiency Chart Area
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Rainy weekends currently lead to 15% over-staffing. 
            Our model suggests reducing waitstaff by 2 members during predicted light rain.
          </p>
        </div>
      </div>
    </div>
  )
}
