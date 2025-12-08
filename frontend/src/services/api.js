const API_URL = "https://assignment-backend-n7x4.onrender.com/api/sales";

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
