"use client";

import { useEffect, useState } from "react";
import { historyService } from "@/services/historyService";

/** Movement history of one product (newest first). Reloads when `productId` changes. */
export function useHistory(productId) {
  const [state, setState] = useState({ productId: null, movements: [], error: null });

  useEffect(() => {
    if (!productId) return;
    let cancelled = false;
    historyService
      .byProduct(productId)
      .then((movements) => !cancelled && setState({ productId, movements, error: null }))
      .catch((err) => !cancelled && setState({ productId, movements: [], error: err.message }));
    return () => {
      cancelled = true;
    };
  }, [productId]);

  const isCurrent = state.productId === productId;
  return {
    movements: isCurrent ? state.movements : [],
    error: isCurrent ? state.error : null,
    loading: Boolean(productId) && !isCurrent,
  };
}