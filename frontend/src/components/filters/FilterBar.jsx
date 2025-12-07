const SORT_OPTIONS = [
  { value: "", label: "No sorting" },
  { value: "date-desc", label: "Date (Newest First)" },
  { value: "customerName-asc", label: "Customer Name (A–Z)" },
  { value: "customerName-desc", label: "Customer Name (Z–A)" },
  { value: "quantity-asc", label: "Quantity (Low → High)" },
  { value: "quantity-desc", label: "Quantity (High → Low)" }
];

export default function FilterBar({
  filters,
  onFiltersChange,
  sortBy,
  sortOrder,
  onSortChange,
}) {

  const updateFilter = (field, value) => {
    onFiltersChange({ ...filters, [field]: value });
  };

  const resetFilters = () => {
    onFiltersChange({
      region: "",
      gender: "",
      ageMin: "",
      ageMax: "",
      category: "",
      tags: "",
      payment: "",
      startDate: "",
      endDate: ""
    });
  };

  const handleSort = (e) => {
    const val = e.target.value;
    if (!val) {
      onSortChange("", "asc");
      return;
    }
    const [field, ord] = val.split("-");
    onSortChange(field, ord);
  };

  return (
    <div className="w-full flex flex-wrap gap-3 items-center px-6 py-3 bg-creamy border-b border-borderLight">

      <select className="chip" value={filters.region} onChange={(e)=>updateFilter("region", e.target.value)}>
        <option value="">Region</option>
        <option value="North">North</option>
        <option value="South">South</option>
        <option value="East">East</option>
        <option value="West">West</option>
      </select>

      <select className="chip" value={filters.gender} onChange={(e)=>updateFilter("gender", e.target.value)}>
        <option value="">Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      <div className="chip flex items-center gap-1">
        <span>Age</span>
        <input type="number" placeholder="Min" className="ageInput"
          value={filters.ageMin} onChange={(e)=>updateFilter("ageMin", e.target.value)} />
        <span>-</span>
        <input type="number" placeholder="Max" className="ageInput"
          value={filters.ageMax} onChange={(e)=>updateFilter("ageMax", e.target.value)} />
      </div>

      <select className="chip" value={filters.category} onChange={(e)=>updateFilter("category", e.target.value)}>
        <option value="">Product</option>
        <option value="Clothing">Clothing</option>
        <option value="Electronics">Electronics</option>
        <option value="Grocery">Grocery</option>
      </select>

      <input type="text" placeholder="Tags"
        className="chip px-2 py-1"
        value={filters.tags} onChange={(e)=>updateFilter("tags", e.target.value)} />

      <select className="chip" value={filters.payment} onChange={(e)=>updateFilter("payment", e.target.value)}>
        <option value="">Payment</option>
        <option value="Cash">Cash</option>
        <option value="UPI">UPI</option>
        <option value="Card">Card</option>
      </select>

      <div className="chip flex items-center gap-1">
        <span>Date</span>
        <input type="date" className="dateInput"
          value={filters.startDate} onChange={(e)=>updateFilter("startDate", e.target.value)} />
        <span>-</span>
        <input type="date" className="dateInput"
          value={filters.endDate} onChange={(e)=>updateFilter("endDate", e.target.value)} />
      </div>

      <button
        onClick={resetFilters}
        className="ml-auto flex items-center gap-1 px-3 py-2 rounded-full border border-borderLight bg-white text-xs text-textSecondary hover:bg-softcard transition"
      >
        <svg xmlns="http://www.w3.org/2000/svg" 
          fill="none" viewBox="0 0 24 24" strokeWidth={1.5} 
          stroke="currentColor" className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" 
            d="M4.5 4.5l15 15m0-15l-15 15" />
        </svg>
        Clear
      </button>

      <select
        className="px-2 py-1 rounded-full border border-borderLight bg-white text-xs text-textSecondary"
        value={sortBy ? `${sortBy}-${sortOrder}` : ""}
        onChange={handleSort}
      >
        <option value="">Sort</option>
        {SORT_OPTIONS.map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>

    </div>
  );
}
