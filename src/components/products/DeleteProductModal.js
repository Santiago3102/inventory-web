"use client";

import { useState } from "react";
import Modal from "@/components/ui/Modal";
import { productService } from "@/services/productService";

/** Asks for confirmation. The API refuses (422) if the product has movements. */
export default function DeleteProductModal({ product, onClose, onDeleted }) {
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  async function confirm() {
    setDeleting(true);
    setError(null);
    try {
      await productService.remove(product.id);
      onDeleted("Producto eliminado");
    } catch (err) {
      setError(err.message);
      setDeleting(false);
    }
  }

  return (
    <Modal
      eyebrow="Catálogo / Productos"
      title="Eliminar producto"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-line" onClick={onClose}>Cancelar</button>
          <button type="button" className="btn btn-ink" onClick={confirm} disabled={deleting}>
            {deleting ? "Eliminando…" : "Eliminar"}
          </button>
        </>
      }
    >
      <p className="mb-0">
        ¿Seguro que quieres eliminar <strong>{product.name}</strong>? Esta acción no se puede deshacer.
      </p>
      {error && <div className="form-error mt-3" role="alert">{error}</div>}
    </Modal>
  );
}