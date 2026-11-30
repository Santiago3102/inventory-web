"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAlerts } from "@/context/AlertsContext";
import { useToast } from "@/context/ToastContext";
import { productService } from "@/services/productService";
import styles from "./ProductForm.module.css";

const REQUIRED = "Este campo es obligatorio.";
const WHOLE_NUMBER = "Debe ser un número entero mayor o igual a 0.";

function validate(form, isEdit) {
  const errors = {};
  if (!form.name.trim()) errors.name = REQUIRED;
  if (!form.sku.trim()) errors.sku = REQUIRED;
  const isWholeNumber = (value) => value !== "" && Number.isInteger(Number(value)) && Number(value) >= 0;
  if (!isEdit && !isWholeNumber(form.current_stock)) {
    errors.current_stock = form.current_stock === "" ? REQUIRED : WHOLE_NUMBER;
  }
  if (!isWholeNumber(form.minimum_stock)) {
    errors.minimum_stock = form.minimum_stock === "" ? REQUIRED : WHOLE_NUMBER;
  }
  return errors;
}

/**
 * Create (no `product`) or edit (with `product`) form.
 * The current stock can only be set when creating: afterwards it changes through movements.
 */
export default function ProductForm({ product }) {
  const isEdit = Boolean(product);
  const router = useRouter();
  const { showToast } = useToast();
  const { reload: reloadAlerts } = useAlerts();

  const [form, setForm] = useState({
    name: product?.name ?? "",
    sku: product?.sku ?? "",
    current_stock: product ? String(product.current_stock) : "",
    minimum_stock: product ? String(product.minimum_stock) : "",
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [saving, setSaving] = useState(false);

  const change = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setErrors({ ...errors, [event.target.name]: undefined });
  };

  async function submit(event) {
    event.preventDefault();
    const found = validate(form, isEdit);
    setErrors(found);
    setFormError(null);
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    try {
      const data = {
        name: form.name.trim(),
        sku: form.sku.trim(),
        minimum_stock: Number(form.minimum_stock),
      };
      if (isEdit) {
        await productService.update(product.id, data);
      } else {
        await productService.create({ ...data, current_stock: Number(form.current_stock) });
      }
      showToast(isEdit ? "Producto actualizado" : "Producto creado");
      reloadAlerts();
      router.push("/");
    } catch (err) {
      // The API answers a repeated SKU with 400: show it under the SKU field.
      if (err.status === 400 && /sku/i.test(err.message)) setErrors({ sku: err.message });
      else setFormError(err.message);
      setSaving(false);
    }
  }

  const field = (name, label, props = {}) => (
    <div>
      <label className="field-label" htmlFor={name}>{label} *</label>
      <input
        id={name}
        name={name}
        className={`field-input ${errors[name] ? "invalid" : ""}`}
        value={form[name]}
        onChange={change}
        {...props}
      />
      {errors[name] && <span className="field-error">{errors[name]}</span>}
    </div>
  );

  return (
    <form className={`panel ${styles.card}`} onSubmit={submit} noValidate>
      <div className={styles.section}>
        <span className={styles.number}>01</span>
        <div>
          <h2 className={styles.sectionTitle}>Información básica</h2>
          <span className="muted" style={{ fontSize: 11 }}>Datos para identificar y controlar el producto.</span>
        </div>
      </div>

      <div className={styles.fields}>
        {field("name", "Nombre", { placeholder: "Ej. Camiseta blanca", maxLength: 100, autoFocus: true })}
        {field("sku", "SKU", { placeholder: "Ej. CAM-001", maxLength: 50 })}
        <div className={styles.pair}>
          <div>
            <label className="field-label" htmlFor="current_stock">
              {isEdit ? "Stock actual" : "Stock actual (inicial) *"}
            </label>
            <input
              id="current_stock"
              name="current_stock"
              type="number"
              min="0"
              step="1"
              placeholder="0"
              className={`field-input ${errors.current_stock ? "invalid" : ""}`}
              value={form.current_stock}
              onChange={change}
              disabled={isEdit}
            />
            {isEdit && <span className="field-hint">Solo cambia con entradas y salidas.</span>}
            {errors.current_stock && <span className="field-error">{errors.current_stock}</span>}
          </div>
          {field("minimum_stock", "Stock mínimo", { type: "number", min: "0", step: "1", placeholder: "0" })}
        </div>
        {formError && <div className="form-error" role="alert">{formError}</div>}
      </div>

      <div className={styles.footer}>
        <Link href="/" className="btn btn-line">Cancelar</Link>
        <button type="submit" className="btn btn-ink" disabled={saving}>
          {saving ? "Guardando…" : "Guardar"}
        </button>
      </div>
    </form>
  );
}