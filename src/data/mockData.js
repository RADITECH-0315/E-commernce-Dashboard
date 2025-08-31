export const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export const dataGlobal = {
  currency: { code: "USD", symbol: "$", locale: "en-US" },
  headline: {
    totalAmount: 12_480_000, // Annual GMV
    totalProfit: 1_480_000,
    totalQty: 185_320,
  },
  monthlyProfit: [220000,180000,120000,-32000,45000,98000,126000,132000,145000,162000,175000,204000],
  byStateAmount: [
    { name: "California", value: 1580000 },
    { name: "Texas", value: 1180000 },
    { name: "New York", value: 990000 },
    { name: "Florida", value: 780000 },
  ],
  byCategoryQty: [
    { name: "Apparel", value: 48 },
    { name: "Electronics", value: 33 },
    { name: "Home & Living", value: 19 },
  ],
  customersAmount: [
    { name: "Acme Corp", value: 540000 },
    { name: "Globex", value: 505000 },
    { name: "Initech", value: 422000 },
    { name: "Umbrella", value: 318000 },
  ],
  paymentQty: [
    { name: "Credit Card", value: 41 },
    { name: "PayPal", value: 22 },
    { name: "Wire", value: 9 },
    { name: "BNPL", value: 12 },
    { name: "Other", value: 16 },
  ],
  subCatProfit: [
    { name: "Laptops", value: 420000 },
    { name: "Mobiles", value: 380000 },
    { name: "Monitors", value: 285000 },
    { name: "Headphones", value: 210000 },
    { name: "Accessories", value: 165000 },
  ],
  topProducts: [
    { sku: "MBP-14", name: "Pro Laptop 14”", cat: "Laptops", revenue: 820000, margin: 0.24 },
    { sku: "PX-7", name: "Flagship Phone X7", cat: "Mobiles", revenue: 640000, margin: 0.19 },
    { sku: "MON-27", name: "4K Monitor 27”", cat: "Monitors", revenue: 420000, margin: 0.22 },
    { sku: "HP-900", name: "Studio Headphones", cat: "Headphones", revenue: 280000, margin: 0.28 },
  ],
};

export const dataIndia = {
  currency: { code: "INR", symbol: "₹", locale: "en-IN" },
  headline: {
    totalAmount: 9_360_000,
    totalProfit: 1_020_000,
    totalQty: 146_580,
  },
  monthlyProfit: [96000,88000,72000,-18000,32000,76000,89000,97000,104000,119000,126000,148000],
  byStateAmount: [
    { name: "Maharashtra", value: 980000 },
    { name: "Karnataka", value: 820000 },
    { name: "Delhi NCR", value: 690000 },
    { name: "Tamil Nadu", value: 590000 },
  ],
  byCategoryQty: [
    { name: "Clothing", value: 52 },
    { name: "Electronics", value: 28 },
    { name: "Furniture", value: 20 },
  ],
  customersAmount: [
    { name: "Reliance Retail", value: 1010000 },
    { name: "Tata Croma", value: 930000 },
    { name: "Flipkart B2B", value: 780000 },
    { name: "Vijay Sales", value: 620000 },
  ],
  paymentQty: [
    { name: "UPI", value: 38 },
    { name: "Credit Card", value: 24 },
    { name: "Debit Card", value: 15 },
    { name: "EMI", value: 8 },
    { name: "COD", value: 15 },
  ],
  subCatProfit: [
    { name: "Printers", value: 740000 },
    { name: "Bookcases", value: 610000 },
    { name: "Sarees", value: 420000 },
    { name: "Accessories", value: 520000 },
    { name: "Tables", value: 210000 },
  ],
  topProducts: [
    { sku: "NX-15", name: "Notebook X 15”", cat: "Laptops", revenue: 620000, margin: 0.21 },
    { sku: "SP-5G", name: "Smartphone 5G Pro", cat: "Mobiles", revenue: 540000, margin: 0.18 },
    { sku: "TV-55", name: "Smart TV 55”", cat: "Television", revenue: 480000, margin: 0.17 },
    { sku: "AC-1.5", name: "Air Conditioner 1.5T", cat: "Appliances", revenue: 360000, margin: 0.15 },
  ],
};
