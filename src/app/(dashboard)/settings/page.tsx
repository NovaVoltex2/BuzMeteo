export default function SettingsPage() {
  return (
    <div className="max-w-3xl space-y-10">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2">Account Settings</h1>
        <p className="text-slate-400">Manage your account preferences and notifications.</p>
      </div>

      <div className="space-y-6">
        <div className="p-8 bg-white/5 border border-white/10 rounded-2xl space-y-8">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Notifications</h3>
            <div className="space-y-4">
              {[
                { label: "Morning Briefing", desc: "Daily forecast and recommendations at 6:00 AM." },
                { label: "Significant Alerts", desc: "Immediate alerts for unexpected weather shifts." },
                { label: "Weekly Summary", desc: "Report on business performance vs weather." }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium">{item.label}</div>
                    <div className="text-sm text-slate-500">{item.desc}</div>
                  </div>
                  <div className="w-12 h-6 bg-sky-500 rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="h-px bg-white/5" />

          <div className="space-y-4 text-sm">
             <h3 className="text-lg font-bold text-white">Danger Zone</h3>
             <button className="text-red-400 hover:text-red-300 transition-colors">Delete account and data...</button>
          </div>
        </div>
      </div>
    </div>
  )
}
