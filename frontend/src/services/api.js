const API_URL = "http://localhost:4000/api/sales";

export async function fetchSales(params = {}) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    searchParams.append(key, value);
  });

  const queryString = searchParams.toString();
  const res = await fetch(`${API_URL}?${queryString}`);

  if (!res.ok) throw new Error("Failed to fetch sales data");

  return res.json();
}
