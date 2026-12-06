import { useEffect, useRef } from "react";
import { useToast } from "./ToastContext";

/**
 * Watches a mutation state (from Redux/journalize or local async state) and
 * triggers toast notifications on SUCCEEDED / FAILED, optionally invoking callbacks.
 *
 * @param {object} options
 * @param {string} [options.status] - Mutation status ("RECEIVED" | "SUCCEEDED" | "FAILED")
 * @param {string} [options.error] - Error message when status === "FAILED"
 * @param {string} [options.successMessage] - Toast message on success
 * @param {string} [options.errorMessage] - Fallback toast message on failure
 * @param {function} [options.onSuccess] - Callback invoked once when status transitions to SUCCEEDED
 * @param {function} [options.onError] - Callback invoked once when status transitions to FAILED
 */
export function useMutationFeedback({
  status,
  error,
  successMessage = "Operação concluída com sucesso.",
  errorMessage = "Ocorreu um erro ao executar a operação.",
  onSuccess,
  onError,
} = {}) {
  const { showSuccess, showError } = useToast();
  const prevStatusRef = useRef(status);

  useEffect(() => {
    const prev = prevStatusRef.current;
    prevStatusRef.current = status;

    if (status === prev) return;

    if (status === "SUCCEEDED") {
      if (successMessage) showSuccess(successMessage);
      if (onSuccess) onSuccess();
    } else if (status === "FAILED") {
      showError(error || errorMessage);
      if (onError) onError(error);
    }
  }, [status, error, successMessage, errorMessage, onSuccess, onError, showSuccess, showError]);
}

export default useMutationFeedback;
