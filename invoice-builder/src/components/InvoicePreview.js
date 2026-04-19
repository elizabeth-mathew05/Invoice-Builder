const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function getLineAmount(item) {
  return Number(item.quantity || 0) * Number(item.rate || 0);
}

function InvoicePreview({ previewRef, invoice, subtotal, taxAmount, grandTotal }) {
  return (
    <section ref={previewRef} className="panel preview-panel invoice-print-area">
      <header className="preview-header">
        <div>
          <p className="eyebrow">Invoice Preview</p>
          <h2>{invoice.invoiceNumber || "INV-000"}</h2>
        </div>
        <p className="invoice-date">Date: {invoice.invoiceDate || "-"}</p>
      </header>

      <div className="preview-addresses">
        <article>
          <h3>From</h3>
          <p>{invoice.fromName || "Your business name"}</p>
          <p>{invoice.fromAddress || "Business address"}</p>
        </article>

        <article>
          <h3>Bill To</h3>
          <p>{invoice.clientName || "Client name"}</p>
          <p>{invoice.clientAddress || "Client address"}</p>
        </article>
      </div>

      <table className="invoice-table">
        <thead>
          <tr>
            <th>Description</th>
            <th>Qty</th>
            <th>Unit Rate</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item) => {
            const amount = getLineAmount(item);
            return (
              <tr key={item.id}>
                <td>{item.description || "-"}</td>
                <td>{item.quantity || 0}</td>
                <td>{currency.format(Number(item.rate || 0))}</td>
                <td>{currency.format(amount)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="totals-box">
        <p>
          <span>Sub Total</span>
          <strong>{currency.format(subtotal)}</strong>
        </p>
        <p>
          <span>Tax ({invoice.taxRate || 0}%)</span>
          <strong>{currency.format(taxAmount)}</strong>
        </p>
        <p className="grand-total">
          <span>Grand Total</span>
          <strong>{currency.format(grandTotal)}</strong>
        </p>
      </div>

      <footer className="invoice-notes">
        <h3>Notes</h3>
        <p>{invoice.notes || "Thank you for your business."}</p>
      </footer>
    </section>
  );
}

export default InvoicePreview;