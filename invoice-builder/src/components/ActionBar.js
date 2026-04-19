function ActionBar({ onExportPdf, onPrint }) {
  return (
    <section className="no-print rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
      <h2 className="mb-4 text-lg font-bold text-slate-800">Export</h2>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onExportPdf}
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Download Invoice PDF
        </button>
        <button
          type="button"
          onClick={onPrint}
          className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Print Invoice
        </button>
      </div>
    </section>
  );
}

export default ActionBar;
