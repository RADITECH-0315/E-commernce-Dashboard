import React, { useMemo, useState } from "react";
import "./index.css";

import Navbar from "./components/Navbar";
import FilterBar from "./components/FilterBar";
import KPICard from "./components/KPICard";
import ChartCard from "./components/ChartCard";

import { useTheme } from "./theme";
import { useIsMobile } from "./hooks/useIsMobile";

import { months, dataGlobal, dataIndia } from "./data/mockData";
import { monthsByQuarter, currencyFmt } from "./utils/format";

import {
  ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, Legend,
  LineChart, Line, ReferenceLine
} from "recharts";

import { BanknotesIcon, ChartBarIcon, CubeIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

// Color palettes for charts
const COLORS_DARK  = ["#60A5FA", "#34D399", "#F59E0B", "#F472B6", "#22D3EE"];
const COLORS_LIGHT = ["#2563EB", "#10B981", "#F59E0B", "#EC4899", "#06B6D4"];

export default function App() {
  const { theme, toggle } = useTheme();
  const isMobile = useIsMobile(); // < 768px

  // Filters (canonical values)
  const [quarter, setQuarter] = useState("ALL");     // "ALL" | "Q1" | "Q2" | "Q3" | "Q4"
  const [region, setRegion]   = useState("GLOBAL");  // "GLOBAL" | "INDIA"

  // Dataset & chart palette from filters
  const dataset = region === "INDIA" ? dataIndia : dataGlobal;
  const palette = theme === "dark" ? COLORS_DARK : COLORS_LIGHT;

  // Profit line series respecting the quarter filter
  const qIdx = monthsByQuarter(quarter);
  const profitSeries = useMemo(
    () =>
      months.map((m, i) => ({
        name: m,
        value: dataset.monthlyProfit[i],
        active: qIdx.includes(i),
      })),
    [dataset, qIdx]
  );

  // Demo deltas for KPI badges (plug your real calc when available)
  const deltas = { amount: 7, profit: 4, qty: 3 };

  // Human labels
  const quarterLabel = quarter === "ALL" ? "All Quarters" : quarter;
  const regionLabel  = region === "INDIA" ? "India" : "Global";

  // Responsive heights
  const H_BAR    = isMobile ? 220 : 300;
  const H_PIE    = isMobile ? 220 : 300;
  const H_LINE   = isMobile ? 260 : 340;
  const H_HBAR   = isMobile ? 240 : 280;
  const H_HBAR_L = isMobile ? 260 : 320;

  return (
    <div className={clsx("transition-colors", theme === "light" && "light")}>
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 pb-10 space-y-6 mt-3 sm:mt-4">
        <FilterBar
          theme={theme}
          onToggleTheme={toggle}
          quarter={quarter}
          setQuarter={setQuarter}
          region={region}
          setRegion={setRegion}
        />

        {/* KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <KPICard
            label="Total Amount"
            value={dataset.headline.totalAmount}
            delta={deltas.amount}
            currency={dataset.currency}
            icon={<BanknotesIcon className="h-6 w-6" />}
          />
          <KPICard
            label="Total Profit"
            value={dataset.headline.totalProfit}
            delta={deltas.profit}
            currency={dataset.currency}
            icon={<ChartBarIcon className="h-6 w-6" />}
          />
          <KPICard
            label="Total Quantity"
            value={dataset.headline.totalQty}
            delta={deltas.qty}
            icon={<CubeIcon className="h-6 w-6" />}
          />
        </section>

        {/* Row 1 */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard title={`Total Amount by State (${regionLabel})`}>
            <ResponsiveContainer width="100%" height={H_BAR}>
              <BarChart data={dataset.byStateAmount} margin={{ left: 10, right: 10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2C3443" />
                <XAxis dataKey="name" tickMargin={8} />
                <YAxis />
                <Tooltip formatter={(v)=>currencyFmt(v, dataset.currency)} />
                <Bar dataKey="value" radius={[8,8,0,0]} fill={palette[0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Total Quantity by Category">
            <ResponsiveContainer width="100%" height={H_PIE}>
              <PieChart>
                <Pie
                  data={dataset.byCategoryQty}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                >
                  {dataset.byCategoryQty.map((_, i) => (
                    <Cell key={i} fill={palette[i % palette.length]} />
                  ))}
                </Pie>
                <Tooltip />
                {!isMobile && <Legend verticalAlign="bottom" height={36} />}
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </section>

        {/* Row 2 */}
        <ChartCard title={`Total Profit by Month (${quarterLabel})`}>
          <ResponsiveContainer width="100%" height={H_LINE}>
            <LineChart data={profitSeries} margin={{ left: 10, right: 10, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2C3443" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(v)=>currencyFmt(v, dataset.currency)} />
              <ReferenceLine y={0} stroke="#6B7280" />
              <Line
                type="monotone"
                dataKey="value"
                stroke={palette[3]}
                strokeWidth={3}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Row 3 */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard title="Top Customers by Amount">
            <ResponsiveContainer width="100%" height={H_HBAR}>
              <BarChart data={dataset.customersAmount} layout="vertical" margin={{ left: 60, right: 10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#2C3443" />
                <XAxis type="number" />
                <YAxis type="category" dataKey="name" />
                <Tooltip formatter={(v)=>currencyFmt(v, dataset.currency)} />
                <Bar dataKey="value" fill={palette[1]} radius={[0,8,8,0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Total Quantity by Payment Mode">
            <ResponsiveContainer width="100%" height={H_PIE}>
              <PieChart>
                <Pie data={dataset.paymentQty} dataKey="value" nameKey="name" outerRadius={90} paddingAngle={3}>
                  {dataset.paymentQty.map((_, i) => (
                    <Cell key={i} fill={palette[i % palette.length]} />
                  ))}
                </Pie>
                <Tooltip />
                {!isMobile && <Legend verticalAlign="bottom" height={36} />}
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </section>

        {/* Row 4 */}
        <ChartCard title="Profit by Sub-Category">
          <ResponsiveContainer width="100%" height={H_HBAR_L}>
            <BarChart data={dataset.subCatProfit} layout="vertical" margin={{ left: 90, right: 10, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#2C3443" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" />
              <Tooltip formatter={(v)=>currencyFmt(v, dataset.currency)} />
              <Bar dataKey="value" fill={palette[2]} radius={[0,8,8,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Top Products Table */}
        <section className="card">
          <div className="mb-4 flex items-center justify-between">
            <h2>Top Selling Products</h2>
          </div>
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <table className="min-w-full text-sm">
              <thead className="text-gray-400 light:text-brand-muted">
                <tr>
                  <th className="text-left py-2 pr-4">SKU</th>
                  <th className="text-left py-2 pr-4">Product</th>
                  <th className="text-left py-2 pr-4">Category</th>
                  <th className="text-right py-2 pr-4">Revenue</th>
                  <th className="text-right py-2">Margin</th>
                </tr>
              </thead>
              <tbody>
                {dataset.topProducts.map((p) => (
                  <tr key={p.sku} className="border-t border-brand-line light:border-brand-lline">
                    <td className="py-3 pr-4">{p.sku}</td>
                    <td className="py-3 pr-4">{p.name}</td>
                    <td className="py-3 pr-4">{p.cat}</td>
                    <td className="py-3 pr-4 text-right">
                      {currencyFmt(p.revenue, dataset.currency)}
                    </td>
                    <td
                      className={clsx(
                        "py-3 text-right",
                        p.margin >= 0.22 ? "text-emerald-400" : "text-amber-400"
                      )}
                    >
                      {(p.margin * 100).toFixed(0)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
