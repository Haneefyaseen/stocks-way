export const metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-lg space-y-5">
      <div>
        <h1 className="text-lg font-semibold text-white">Settings</h1>
        <p className="mt-1 text-sm text-zinc-500">Manage your dashboard preferences.</p>
      </div>
      <div className="rounded-2xl border border-white/6 bg-[#1a1d26] p-6 space-y-4">
        {[
          { label: "Email notifications", desc: "Receive forecast alerts via email" },
          { label: "Price alerts", desc: "Notify when stocks hit target prices" },
          { label: "Weekly portfolio report", desc: "Summary of portfolio performance" },
        ].map((item) => (
          <label key={item.label} className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">{item.label}</p>
              <p className="text-xs text-zinc-500">{item.desc}</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded border-white/20 bg-white/5 text-cyan-500" />
          </label>
        ))}
      </div>
    </div>
  );
}
