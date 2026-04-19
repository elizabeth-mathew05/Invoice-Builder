import ItemsEditor from "./ItemsEditor";

function BillingForm({ invoice, onFieldChange, onAddItem, onItemChange, onDeleteItem }) {
  return (
    <section className="panel form-panel">
      <div className="section-block">
        <h2>Invoice Details</h2>
        <div className="field-row two-col">
          <label>
            Invoice Number
            <input
              type="text"
              value={invoice.invoiceNumber}
              onChange={(event) => onFieldChange("invoiceNumber", event.target.value)}
            />
          </label>

          <label>
            Invoice Date
            <input
              type="date"
              value={invoice.invoiceDate}
              onChange={(event) => onFieldChange("invoiceDate", event.target.value)}
            />
          </label>
        </div>
      </div>

      <div className="section-block">
        <h2>Business Information</h2>
        <div className="field-row">
          <label>
            Business Name
            <input
              type="text"
              placeholder="Your business"
              value={invoice.fromName}
              onChange={(event) => onFieldChange("fromName", event.target.value)}
            />
          </label>

          <label>
            Business Address
            <textarea
              placeholder="Street, city, state"
              value={invoice.fromAddress}
              onChange={(event) => onFieldChange("fromAddress", event.target.value)}
            />
          </label>
        </div>
      </div>

      <div className="section-block">
        <h2>Client Information</h2>
        <div className="field-row">
          <label>
            Client Name
            <input
              type="text"
              placeholder="Client name"
              value={invoice.clientName}
              onChange={(event) => onFieldChange("clientName", event.target.value)}
            />
          </label>

          <label>
            Client Address
            <textarea
              placeholder="Street, city, state"
              value={invoice.clientAddress}
              onChange={(event) => onFieldChange("clientAddress", event.target.value)}
            />
          </label>
        </div>
      </div>

      <ItemsEditor
        items={invoice.items}
        onAddItem={onAddItem}
        onItemChange={onItemChange}
        onDeleteItem={onDeleteItem}
      />

      <div className="section-block">
        <h2>Tax and Notes</h2>
        <div className="field-row two-col">
          <label>
            Tax Rate (%)
            <input
              type="number"
              min="0"
              step="0.01"
              value={invoice.taxRate}
              onChange={(event) => onFieldChange("taxRate", event.target.value)}
            />
          </label>

          <label>
            Notes
            <textarea
              placeholder="Payment terms or additional notes"
              value={invoice.notes}
              onChange={(event) => onFieldChange("notes", event.target.value)}
            />
          </label>
        </div>
      </div>
    </section>
  );
}

export default BillingForm;