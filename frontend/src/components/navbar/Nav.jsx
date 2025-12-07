export default function Navbar({ search, setSearch }) {
  return (
    <header className="w-full flex items-center justify-between px-6 py-3 bg-creamy border-b border-border-light">
      <div className="flex flex-col">
        <div className="text-base font-semibold text-slate-900">
          Sales Management System
        </div>
      </div>

      <input
        type="text"
        placeholder="Name, Phone no."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-72 rounded-full border border-border-light bg-white px-3 py-2 text-sm shadow-sm outline-none focus:ring-2 focus:ring-accent"
      />
    </header>
  );
}
