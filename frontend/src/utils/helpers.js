export const formatINR = (num) => {
  if (!num) return "₹0";
  return "₹ " + Number(num).toLocaleString("en-IN");
};
