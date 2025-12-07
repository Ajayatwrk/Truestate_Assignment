export default function Sidebar() {
  const showTodo = (label) => {
    alert(`${label} is yet to be implemented`);
  };

  return (
    <aside className="hidden md:flex flex-col w-60 bg-[#f3eee4] border-r border-border-light text-slate-800">
      <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-200">
        <div className="h-9 w-9 rounded-xl bg-slate-900 text-white flex items-center justify-center text-xs font-semibold">
          V
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold">Vault</span>
          <span className="text-[11px] text-slate-500">Anurag Yadav</span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto text-sm">
        <div className="px-4 pt-4 pb-2 text-[11px] uppercase tracking-[0.16em] text-slate-500">
          Main
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 bg-white text-slate-900 border-l-2 border-l-slate-900">
          <span>Dashboard</span>
          <span className="rounded-full border border-slate-300 px-2 py-[2px] text-[10px]">
            Active
          </span>
        </div>

        <button
          type="button"
          onClick={() => showTodo("Nexus")}
          className="w-full flex items-center justify-between px-4 py-2.5 text-slate-600 hover:bg-white/60"
        >
          <span>Nexus</span>
          <span className="rounded-full border border-slate-300 px-2 py-[2px] text-[10px]">
            Yet to implement
          </span>
        </button>

        <button
          type="button"
          onClick={() => showTodo("Intake")}
          className="w-full flex items-center justify-between px-4 py-2.5 text-slate-600 hover:bg-white/60"
        >
          <span>Intake</span>
          <span className="rounded-full border border-slate-300 px-2 py-[2px] text-[10px]">
            Yet to implement
          </span>
        </button>

        <div className="px-4 pt-4 pb-2 text-[11px] uppercase tracking-[0.16em] text-slate-500">
          Services
        </div>

        {["Pre-active", "Active", "Blocked", "Closed"].map((label) => (
          <button
            key={label}
            type="button"
            onClick={() => showTodo(label)}
            className="w-full flex items-center justify-between px-4 py-2.5 text-slate-600 hover:bg-white/60"
          >
            <span>{label}</span>
            <span className="rounded-full border border-slate-300 px-2 py-[2px] text-[10px]">
              Yet to implement
            </span>
          </button>
        ))}

        <div className="px-4 pt-4 pb-2 text-[11px] uppercase tracking-[0.16em] text-slate-500">
          Invoices
        </div>

        <button
          type="button"
          onClick={() => showTodo("Proforma Invoices")}
          className="w-full flex items-center justify-between px-4 py-2.5 text-slate-900 hover:bg-white"
        >
          <span>Proforma Invoices</span>
          <span className="rounded-full border border-slate-300 px-2 py-[2px] text-[10px]">
            Yet to implement
          </span>
        </button>

        <button
          type="button"
          onClick={() => showTodo("Final Invoices")}
          className="w-full flex items-center justify-between px-4 py-2.5 text-slate-600 hover:bg-white/60"
        >
          <span>Final Invoices</span>
          <span className="rounded-full border border-slate-300 px-2 py-[2px] text-[10px]">
            Yet to implement
          </span>
        </button>
      </nav>

      <div className="px-4 py-3 border-t border-slate-200 text-[11px] text-slate-500">
        © 2025 TruEstate · Internal tool
      </div>
    </aside>
  );
}
