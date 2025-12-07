export default function StatsRow({ items }) {
  const totalUnits = items.reduce((a,b)=>a+(Number(b.quantity)||0),0);
  const totalAmount = items.reduce((a,b)=>a+(Number(b.finalAmount)||0),0);
  const discount = items.reduce((a,b)=>a+((b.totalAmount||0)-(b.finalAmount||0)),0);

  const Stat = ({label,value}) => (
    <div className="flex-1 rounded-xl border border-borderLight bg-softcard px-4 py-3 shadow-sm">
      <div className="text-xs text-textSecondary">{label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  );

  return (
    <div className="w-full flex gap-3 px-6 py-3 bg-creamy">
      <Stat label="Total Units Sold" value={totalUnits} />
      <Stat label="Total Amount" value={`₹ ${totalAmount.toLocaleString("en-IN")}`} />
      <Stat label="Total Discount" value={`₹ ${discount.toLocaleString("en-IN")}`} />
    </div>
  );
}
