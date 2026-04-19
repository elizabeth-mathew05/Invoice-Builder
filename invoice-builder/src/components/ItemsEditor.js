const amountFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function ItemsEditor({ items, onAddItem, onItemChange, onDeleteItem }) {
  return (
    <div className="section-block">
      <div className="line-items-head">
        <h2>Line Items</h2>
        <button type="button" onClick={onAddItem}>
          Add Item
        </button>
      </div>

      <div className="items-list">
        {items.map((item) => (
          <div className="item-editor" key={item.id}>
            <label className="desc-col">
              Description
              <input
                type="text"
                placeholder="Item description"
                value={item.description}
                onChange={(event) => onItemChange(item.id, "description", event.target.value)}
              />
            </label>

            <label>
              Qty
              <input
                type="number"
                min="0"
                value={item.quantity}
                onChange={(event) => onItemChange(item.id, "quantity", event.target.value)}
              />
            </label>

            <label>
              Rate
              <input
                type="number"
                min="0"
                step="0.01"
                value={item.rate}
                onChange={(event) => onItemChange(item.id, "rate", event.target.value)}
              />
            </label>

            <label>
              Amount
              <input
                type="text"
                readOnly
                value={amountFormatter.format(Number(item.quantity || 0) * Number(item.rate || 0))}
              />
            </label>

            <div className="item-actions">
              <button type="button" className="danger" onClick={() => onDeleteItem(item.id)}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ItemsEditor;