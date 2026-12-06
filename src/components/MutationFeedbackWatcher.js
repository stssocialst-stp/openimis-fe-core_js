import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { useIntl } from "react-intl";

import { useToast } from "../helpers/ToastContext";
import { formatMessage } from "../helpers/i18n";

const STATUS_ERROR = 1;
const STATUS_SUCCESS = 2;

// mutationLog.error is a JSON string such as '[{"message": "...", "detail": "..."}]'
const extractErrorMessage = (error) => {
  if (!error) return null;
  try {
    const parsed = typeof error === "string" ? JSON.parse(error) : error;
    const first = Array.isArray(parsed) ? parsed[0] : parsed;
    if (first && typeof first === "object") return first.message || first.detail || null;
    return typeof first === "string" ? first : null;
  } catch (e) {
    return typeof error === "string" ? error : null;
  }
};

/**
 * Shows a toast for every journalized mutation (create / update / delete...) of every module
 * as soon as the Journal reports it as SUCCEEDED or FAILED. Mounted once inside the ToastProvider.
 */
const MutationFeedbackWatcher = () => {
  const intl = useIntl();
  const { showSuccess, showError } = useToast();
  const last = useSelector((state) => state.core?.lastCompletedMutation);
  const lastSeq = useRef(last?.seq);

  useEffect(() => {
    if (!last || last.seq === lastSeq.current) return;
    lastSeq.current = last.seq;
    const label = last.clientMutationLabel ? `${last.clientMutationLabel}: ` : "";
    if (last.status === STATUS_SUCCESS) {
      showSuccess(`${label}${formatMessage(intl, "core", "mutation.toast.success")}`);
    } else if (last.status === STATUS_ERROR) {
      const detail = extractErrorMessage(last.error);
      showError(`${label}${detail || formatMessage(intl, "core", "mutation.toast.error")}`);
    }
  }, [last, intl, showSuccess, showError]);

  return null;
};

export default MutationFeedbackWatcher;
