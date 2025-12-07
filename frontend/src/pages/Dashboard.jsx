import { useEffect, useState } from "react";
import Navbar from "../components/navbar/Nav";
import FilterBar from "../components/filters/FilterBar";
import StatsRow from "../components/stats/StatsRow";
import SalesTable from "../components/table/SalesTable";
import Pagination from "../components/pagination/Pagination";
import Sidebar from "../components/sidebar/Sidebar";
import { fetchSales } from "../services/api";
import useDebounce from "../hooks/useDebounce";

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 400);

  const [filters, setFilters] = useState({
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

  const [sortBy, setSortBy] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const [page, setPage] = useState(1);
  const pageSize = 10;

  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const params = {
          search: debouncedSearch || undefined,
          region: filters.region || undefined,
          gender: filters.gender || undefined,
          ageMin: filters.ageMin || undefined,
          ageMax: filters.ageMax || undefined,
          category: filters.category || undefined,
          tags: filters.tags || undefined,
          payment: filters.payment || undefined,
          startDate: filters.startDate || undefined,
          endDate: filters.endDate || undefined,
          sortBy: sortBy || undefined,
          order: sortOrder || undefined,
          page,
          pageSize,
        };
        const data = await fetchSales(params);
        setItems(data.items || []);
        setTotal(data.total || 0);
      } catch (err) {
        console.error("Error fetching sales:", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [debouncedSearch, filters, sortBy, sortOrder, page]);

  const handleFiltersChange = (updated) => {
    setFilters(updated);
    setPage(1);
  };

  const handleSortChange = (field, ord) => {
    setSortBy(field);
    setSortOrder(ord);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-creamy flex">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <Navbar search={search} setSearch={setSearch} />
        <FilterBar
          filters={filters}
          onFiltersChange={handleFiltersChange}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSortChange={handleSortChange}
        />
        <StatsRow items={items} />
        <main className="flex-1 flex flex-col">
          <SalesTable items={items} loading={loading} />
          <Pagination
            page={page}
            pageSize={pageSize}
            total={total}
            onPageChange={setPage}
          />
        </main>
      </div>
    </div>
  );
}
