function InvoiceMetaForm({ meta, onChange }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
      <h2 className="mb-4 text-lg font-bold text-slate-800">Invoice Details</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">
          Invoice Number
          <input
            type="text"
            value={meta.invoiceNumber}
            onChange={(event) => onChange("invoiceNumber", event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none transition focus:border-cyan-600"
            placeholder="INV-001"
          />
        </label>

        <label className="text-sm font-medium text-slate-700">
          Invoice Date
          <input
            type="date"
            value={meta.date}
            onChange={(event) => onChange("date", event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none transition focus:border-cyan-600"
          />
        </label>
      </div>
    </section>
  );
}

export default InvoiceMetaForm;
