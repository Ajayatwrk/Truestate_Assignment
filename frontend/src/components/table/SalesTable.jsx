export default function SalesTable({ items, loading }) {
  if (loading) return <div className="text-center py-10">Loading...</div>;
  if (!items.length) return <div className="text-center py-10">No results found.</div>;

  return (
    <div className="px-6 pb-4">
      <div className="overflow-auto rounded-xl border border-borderLight bg-white shadow-sm">
        <table className="min-w-full text-left text-xs">
          <thead className="bg-creamy uppercase text-[11px] text-textSecondary">
            <tr>
              {["Transaction ID","Date","Customer ID","Customer name","Phone Number","Gender","Age","Product Category","Quantity","Total Amount","Customer region","Product ID","Employee name"]
                .map((h)=>(
                  <th key={h} className="px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((row,i)=>(
              <tr key={i} className={i%2?"bg-creamy/40":"bg-white"}>
                <td className="px-4 py-2">{row.transactionId||"—"}</td>
                <td className="px-4 py-2">{row.date ? new Date(row.date).toLocaleDateString("en-IN") : "—"}</td>
                <td className="px-4 py-2">{row.customerId}</td>
                <td className="px-4 py-2">{row.customerName}</td>
                <td className="px-4 py-2">{row.phoneNumber}</td>
                <td className="px-4 py-2">{row.gender}</td>
                <td className="px-4 py-2">{row.age}</td>
                <td className="px-4 py-2">{row.productCategory}</td>
                <td className="px-4 py-2">{String(row.quantity).padStart(2,"0")}</td>
                <td className="px-4 py-2">₹ {Number(row.finalAmount).toLocaleString("en-IN")}</td>
                <td className="px-4 py-2">{row.customerRegion}</td>
                <td className="px-4 py-2">{row.productId}</td>
                <td className="px-4 py-2">{row.employeeName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
