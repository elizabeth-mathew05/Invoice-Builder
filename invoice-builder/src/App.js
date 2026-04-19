import { useMemo, useRef, useState } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import "./App.css";
import BillingForm from "./components/BillingForm";
import InvoicePreview from "./components/InvoicePreview";

const buildItem = () => ({
  id: Date.now() + Math.random(),
  description: "",
  quantity: 1,
  rate: 0,
});

function App() {
  const previewRef = useRef(null);
  const [invoice, setInvoice] = useState({
    invoiceNumber: "INV-001",
    invoiceDate: new Date().toISOString().slice(0, 10),
    taxRate: 18,
    fromName: "",
    fromAddress: "",
    clientName: "",
    clientAddress: "",
    notes: "",
    items: [buildItem()],
  });
  const [isDownloading, setIsDownloading] = useState(false);

  const subtotal = useMemo(
    () =>
      invoice.items.reduce(
        (total, item) => total + Number(item.quantity || 0) * Number(item.rate || 0),
        0
      ),
    [invoice.items]
  );

  const taxAmount = useMemo(
    () => (subtotal * Number(invoice.taxRate || 0)) / 100,
    [subtotal, invoice.taxRate]
  );

  const grandTotal = subtotal + taxAmount;

  const updateField = (field, value) => {
    setInvoice((prev) => ({ ...prev, [field]: value }));
  };

  const addItem = () => {
    setInvoice((prev) => ({ ...prev, items: [...prev.items, buildItem()] }));
  };

  const updateItem = (id, field, value) => {
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    }));
  };

  const removeItem = (id) => {
    setInvoice((prev) => {
      if (prev.items.length === 1) {
        return prev;
      }

      return {
        ...prev,
        items: prev.items.filter((item) => item.id !== id),
      };
    });
  };

  const handleExportPdf = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    if (!previewRef.current || isDownloading) {
      return;
    }

    try {
      setIsDownloading(true);

      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const imageData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imageWidth = pageWidth;
      const imageHeight = (canvas.height * imageWidth) / canvas.width;

      let heightLeft = imageHeight;
      let position = 0;

      pdf.addImage(imageData, "PNG", 0, position, imageWidth, imageHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imageHeight;
        pdf.addPage();
        pdf.addImage(imageData, "PNG", 0, position, imageWidth, imageHeight);
        heightLeft -= pageHeight;
      }

      const safeInvoiceNumber = String(invoice.invoiceNumber || "invoice")
        .trim()
        .replace(/[^a-zA-Z0-9-_]/g, "_");
      const fileName = `${safeInvoiceNumber || "invoice"}.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error("PDF download failed", error);
      window.print();
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <main className="app-shell">
      <div className="app-topbar">
        <div>
          <p className="eyebrow">Invoice Generator</p>
          <h1>Create, Edit and Export Invoices</h1>
        </div>
        <div className="topbar-actions">
          <button type="button" className="print-btn" onClick={handleDownloadPdf} disabled={isDownloading}>
            {isDownloading ? "Preparing PDF..." : "Download PDF"}
          </button>
          <button type="button" className="print-btn" onClick={handleExportPdf}>
            Print PDF
          </button>
        </div>
      </div>

      <section className="app-grid">
        <BillingForm
          invoice={invoice}
          onFieldChange={updateField}
          onAddItem={addItem}
          onItemChange={updateItem}
          onDeleteItem={removeItem}
        />

        <InvoicePreview
          previewRef={previewRef}
          invoice={invoice}
          subtotal={subtotal}
          taxAmount={taxAmount}
          grandTotal={grandTotal}
        />
      </section>
    </main>
  );
}

export default App;