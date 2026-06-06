export default function ForecastPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2">Detailed Forecast</h1>
        <p className="text-slate-400">Hyper-local weather data for your specific business location.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {[ "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun" ].map((day) => (
          <div key={day} className="p-4 bg-white/5 border border-white/10 rounded-xl text-center space-y-3">
            <div className="text-sm font-medium text-slate-500">{day}</div>
            <div className="text-2xl">☀️</div>
            <div className="text-xl font-bold text-white">24°</div>
            <div className="text-xs text-slate-500">Sunny</div>
          </div>
        ))}
      </div>

      <div className="p-8 bg-white/5 border border-white/10 rounded-2xl min-h-[500px] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
            <span className="text-2xl">📊</span>
          </div>
          <div className="text-slate-400 capitalize">Detailed hourly weather chart visualization</div>
          <div className="text-xs text-slate-600">Integrating with WeatherAI API...</div>
        </div>
      </div>
    </div>
  )
}
