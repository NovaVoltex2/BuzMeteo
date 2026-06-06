import { BusinessForm } from "@/features/business/components/business-form"

export default function BusinessPage() {
  return (
    <div className="max-w-4xl space-y-10">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2">Business Profile</h1>
        <p className="text-slate-400">Manage your business details and operational parameters.</p>
      </div>

      <div className="p-1 gap-1">
         <BusinessForm />
      </div>
    </div>
  )
}
