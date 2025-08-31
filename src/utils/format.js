export const currencyFmt = (n, { symbol, locale }) =>
  `${symbol}${(n || 0).toLocaleString(locale, { maximumFractionDigits: 0 })}`;

// Use symbolic values to avoid text mismatches
export const QUARTERS = ["ALL", "Q1", "Q2", "Q3", "Q4"];

export const kfmt = (n) =>
  (Math.abs(n) >= 1000 ? Math.round(n / 1000) + "K" : String(n));

export const monthsByQuarter = (q) => {
  const map = { Q1: [0,1,2], Q2: [3,4,5], Q3: [6,7,8], Q4: [9,10,11] };
  if (q === "ALL" || !map[q]) return [...Array(12).keys()];
  return map[q];
};
