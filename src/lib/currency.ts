// simple conversion utils
export const USD_TO_INR_RATE = 82;

export function usdToInr(usd: number) {
  return usd * USD_TO_INR_RATE;
}

export function formatRupees(amount: number) {
  return `₹${amount.toFixed(2)}`;
}
