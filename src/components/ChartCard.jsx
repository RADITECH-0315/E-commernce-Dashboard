export default function ChartCard({ title, right, children }) {
  return (
    <section className="card">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-gray-100 light:text-brand-ink">{title}</h2>
        {right}
      </div>
      <div className="w-full overflow-x-auto">{children}</div>
    </section>
  );
}
