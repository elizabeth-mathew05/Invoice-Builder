function ClientForm({ client, onChange }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
      <h2 className="mb-4 text-lg font-bold text-slate-800">Client Information</h2>

      <div className="grid gap-4">
        <label className="text-sm font-medium text-slate-700">
          Client Name
          <input
            type="text"
            value={client.name}
            onChange={(event) => onChange("name", event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none transition focus:border-cyan-600"
            placeholder="Acme Corp"
          />
        </label>

        <label className="text-sm font-medium text-slate-700">
          Address
          <textarea
            rows="3"
            value={client.address}
            onChange={(event) => onChange("address", event.target.value)}
            className="mt-1 w-full resize-none rounded-xl border border-slate-300 px-3 py-2 outline-none transition focus:border-cyan-600"
            placeholder="Street, City, Country"
          />
        </label>
      </div>
    </section>
  );
}

export default ClientForm;
