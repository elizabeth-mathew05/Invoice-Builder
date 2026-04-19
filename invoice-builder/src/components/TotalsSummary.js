function TotalsSummary({ taxRate, onTaxRateChange, subtotal, tax, total }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
      <h2 className="mb-4 text-lg font-bold text-slate-800">Totals</h2>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm font-medium text-slate-700">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="grid items-center gap-2 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">Tax Rate (%)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={taxRate}
            onChange={(event) => onTaxRateChange(event.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800 outline-none transition focus:border-cyan-600"
          />
        </div>

        <div className="flex items-center justify-between text-sm font-medium text-slate-700">
          <span>Tax Amount</span>
          <span>${tax.toFixed(2)}</span>
        </div>

        <div className="flex items-center justify-between rounded-xl bg-slate-900 px-3 py-3 text-sm font-bold text-white">
          <span>Grand Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </section>
  );
}

export default TotalsSummary;
