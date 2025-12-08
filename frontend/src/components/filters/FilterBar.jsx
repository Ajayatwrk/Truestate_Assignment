// frontend/src/components/filters/FilterBar.jsx
import { useState } from "react";

const SORT_OPTIONS = [
  { value: "", label: "No sorting" },
  { value: "date-desc", label: "Date (Newest First)" },
  { value: "customerName-asc", label: "Customer Name (A–Z)" },
  { value: "customerName-desc", label: "Customer Name (Z–A)" },
  { value: "quantity-asc", label: "Quantity (Low → High)" },
  { value: "quantity-desc", label: "Quantity (High → Low)" },
];

const REGION_OPTIONS = ["North", "South", "East", "West"];
const GENDER_OPTIONS = ["Male", "Female"];
const CATEGORY_OPTIONS = ["Clothing", "Electronics", "Grocery"];
const PAYMENT_OPTIONS = ["Cash", "UPI", "Card"];

/**
 * Generic multi-select dropdown with checkboxes.
 * Stores values as CSV string (e.g. "North,South") so backend can parse.
 */
function MultiSelectDropdown({ label, options, valueCsv, onChange }) {
  const [open, setOpen] = useState(false);

  const selected = valueCsv
    ? valueCsv.split(",").map((v) => v.trim()).filter(Boolean)
    : [];

  const toggleValue = (opt) => {
    let next;
    if (selected.includes(opt)) {
      next = selected.filter((v) => v !== opt);
    } else {
      next = [...selected, opt];
    }
    onChange(next.join(","));
  };

  const display =
    selected.length === 0 ? "All" : selected.join(", ");

  return (
    <div>
      <button
        type="button"
        className="chip flex items-center justify-between gap-1 min-w-[120px]"
        onClick={() => setOpen((o) => !o)}
      >
        <span>{label}</span>
        <span className="text-[10px] text-slate-500 truncate max-w-[80px]">
          {display}
        </span>
      </button>

      {open && (
        <div className="absolute z-200 mt-1 w-44 rounded-xl border border-border-light bg-white shadow-sm p-2 space-y-1 ">
          {options.map((opt) => (
            <label
              key={opt}
              className="flex items-center gap-2 text-xs text-slate-700"
            >
              <input
                type="checkbox"
                className="h-3 w-3"
                checked={selected.includes(opt)}
                onChange={() => toggleValue(opt)}
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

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
      endDate: "",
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
    <div className="w-full flex flex-nowrap items-center gap-2 px-6 py-2 bg-creamy border-b border-border-light overflow-x-auto">

      {/* Region multi-select */}
      <MultiSelectDropdown
        label="Region"
        options={REGION_OPTIONS}
        valueCsv={filters.region}
        onChange={(val) => updateFilter("region", val)}
      />

      {/* Gender multi-select */}
      <MultiSelectDropdown
        label="Gender"
        options={GENDER_OPTIONS}
        valueCsv={filters.gender}
        onChange={(val) => updateFilter("gender", val)}
      />

      {/* Age range */}
      <div className="chip flex items-center gap-1">
        <span>Age</span>
        <input
          type="number"
          placeholder="Min"
          className="ageInput w-10"
          value={filters.ageMin}
          onChange={(e) => updateFilter("ageMin", e.target.value)}
        />
        <span>-</span>
        <input
          type="number"
          placeholder="Max"
          className="ageInput w-10"
          value={filters.ageMax}
          onChange={(e) => updateFilter("ageMax", e.target.value)}
        />
      </div>

      {/* Category multi-select */}
      <MultiSelectDropdown
        label="Product"
        options={CATEGORY_OPTIONS}
        valueCsv={filters.category}
        onChange={(val) => updateFilter("category", val)}
      />

      {/* Tags: free text */}
      <input
        type="text"
        placeholder="Tags"
        className="chip"
        value={filters.tags}
        onChange={(e) => updateFilter("tags", e.target.value)}
      />

      {/* Payment multi-select */}
      <MultiSelectDropdown
        label="Payment"
        options={PAYMENT_OPTIONS}
        valueCsv={filters.payment}
        onChange={(val) => updateFilter("payment", val)}
      />

      {/* Date range */}
      <div className="chip flex items-center gap-1">
        <span>Date</span>
        <input
          type="date"
          className="dateInput"
          value={filters.startDate}
          onChange={(e) => updateFilter("startDate", e.target.value)}
        />
        <span>-</span>
        <input
          type="date"
          className="dateInput"
          value={filters.endDate}
          onChange={(e) => updateFilter("endDate", e.target.value)}
        />
      </div>

      {/* Clear filters */}
      <button
        onClick={resetFilters}
        className="flex items-center gap-1 px-2 py-1 rounded-full border border-border-light bg-white text-xs text-slate-600 hover:bg-softcard transition"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-4 h-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 4.5l15 15m0-15l-15 15"
          />
        </svg>
        Clear
      </button>

      {/* Sort */}
      <select
        className="px-2 py-1 rounded-full border border-border-light bg-white text-xs text-slate-600"
        value={sortBy ? `${sortBy}-${sortOrder}` : ""}
        onChange={handleSort}
      >
        <option value="">Sort</option>
        {SORT_OPTIONS.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>
    </div>
  );
}
