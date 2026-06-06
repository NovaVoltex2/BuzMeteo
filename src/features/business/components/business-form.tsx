"use client"

import { useState } from "react"

export function BusinessForm() {
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    await new Promise(r => setTimeout(r, 1000))
    setIsSaving(false)
  }

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Business Name</label>
          <input 
            type="text" 
            placeholder="Cafe Horizon" 
            className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-sky-500/50"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Business Category</label>
          <select className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-sky-500/50 appearance-none">
            <option value="restaurant">Restaurant / Cafe</option>
            <option value="retail">Retail</option>
            <option value="event">Event Venue</option>
            <option value="logistics">Logistics / Delivery</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Primary Location (City)</label>
          <input 
            type="text" 
            placeholder="London" 
            className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-sky-500/50"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Terrace / Outdoor Seating</label>
          <div className="flex items-center gap-4 py-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="outdoor" defaultChecked className="accent-sky-500" />
              <span className="text-sm text-slate-300">Yes</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="outdoor" className="accent-sky-500" />
              <span className="text-sm text-slate-300">No</span>
            </label>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white pt-4">Operational Benchmarks</h3>
        <p className="text-sm text-slate-500">How weather-sensitive is your business? (0 = Not at all, 10 = Extremely)</p>
        <div className="space-y-6">
          {[
            { label: "Sales Sensitivity", value: 8 },
            { label: "Staffing Sensitivity", value: 6 },
            { label: "Supply Chain Sensitivity", value: 4 },
          ].map((item, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                <span className="text-slate-400">{item.label}</span>
                <span className="text-sky-400">{item.value}/10</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-linear-to-r from-sky-500 to-indigo-500" 
                  style={{ width: `${item.value * 10}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-6 flex justify-end">
        <button 
          type="submit" 
          disabled={isSaving}
          className="px-8 py-3 bg-white text-slate-950 font-bold rounded-xl hover:bg-slate-200 transition-all disabled:opacity-50"
        >
          {isSaving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  )
}
