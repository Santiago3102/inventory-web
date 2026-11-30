"use client";

import { useState } from "react";
import AlertTable from "@/components/alerts/AlertTable";
import MovementModal from "@/components/products/MovementModal";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { DownloadIcon, WarningIcon } from "@/components/ui/Icons";
import LoadingBlock from "@/components/ui/LoadingBlock";
import PageHeader from "@/components/ui/PageHeader";
import { useAlerts } from "@/context/AlertsContext";
import { useToast } from "@/context/ToastContext";
import { downloadCsv } from "@/lib/csv";

export default function AlertsPage() {
  const { alerts, loading, error, reload } = useAlerts();
  const { showToast } = useToast();
  const [selected, setSelected] = useState(null);

  async function handleSaved(message) {
    setSelected(null);
    showToast(message);
    await reload();
  }

  function exportCsv() {
    downloadCsv("productos-por-reabastecer.csv", [
      ["Nombre", "SKU", "Stock actual", "Stock mínimo"],
      ...alerts.map((product) => [product.name, product.sku, product.current_stock, product.minimum_stock]),
    ]);
  }

  return (
    <>
      <PageHeader eyebrow="Control de stock" title="Productos por reabastecer">
        <button type="button" className="btn btn-line d-inline-flex align-items-center gap-2"
          onClick={exportCsv} disabled={alerts.length === 0}>
          <DownloadIcon /> Exportar CSV
        </button>
      </PageHeader>

      {alerts.length > 0 && (
        <div className="d-flex align-items-center gap-3 p-3 mb-3"
          style={{ background: "var(--warn-bg)", border: "1px solid var(--warn-line)", color: "var(--warn-ink)" }}>
          <WarningIcon />
          <div>
            <strong>Revisa tus niveles de inventario</strong>
            <div style={{ fontSize: 11 }}>Los productos aparecen aquí cuando alcanzan su stock mínimo.</div>
          </div>
          <strong className="ms-auto" style={{ fontSize: 24, fontWeight: 500 }}>{alerts.length}</strong>
        </div>
      )}

      <div className="panel">
        {loading && <LoadingBlock label="Cargando alertas…" />}
        {!loading && error && <ErrorMessage message={error} onRetry={reload} />}
        {!loading && !error && alerts.length === 0 && (
          <div className="empty-state">
            <strong>No hay productos por reabastecer</strong>
            Todo tu inventario está por encima del mínimo.
          </div>
        )}
        {!loading && !error && alerts.length > 0 && <AlertTable alerts={alerts} onEntry={setSelected} />}
      </div>

      {selected && (
        <MovementModal product={selected} type="ENTRY" onClose={() => setSelected(null)} onSaved={handleSaved} />
      )}
    </>
  );
}