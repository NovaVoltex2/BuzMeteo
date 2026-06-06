export default function RecommendationsPage() {
  const recommendations = [
    { title: "Staffing Adjustment", desc: "Increase front-of-house staff by 2 for tomorrow's lunch rush (expected high sun).", type: "Staff", priority: "High" },
    { title: "Inventory Order", desc: "Reduce perishable fresh produce orders for Thursday due to incoming storm.", type: "Inventory", priority: "Medium" },
    { title: "Marketing Push", desc: "Run 'Rainy Day Special' on social media for Wednesday afternoon.", type: "Marketing", priority: "Low" },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2">Daily Recommendations</h1>
        <p className="text-slate-400">Actionable steps grounded in the latest forecast and your business history.</p>
      </div>

      <div className="space-y-4">
        {recommendations.map((rec, i) => (
          <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between group hover:bg-white/[0.07] transition-colors">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  rec.priority === 'High' ? 'bg-red-500/10 text-red-400' : 
                  rec.priority === 'Medium' ? 'bg-amber-500/10 text-amber-400' : 'bg-sky-500/10 text-sky-400'
                }`}>
                  {rec.priority}
                </span>
                <span className="text-slate-500 text-xs">{rec.type}</span>
              </div>
              <h3 className="text-lg font-bold text-white">{rec.title}</h3>
              <p className="text-slate-400 max-w-2xl">{rec.desc}</p>
            </div>
            <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-all">
              Apply
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
