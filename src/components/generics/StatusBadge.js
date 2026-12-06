import React from "react";
import PropTypes from "prop-types";
import { Chip } from "@material-ui/core";

const STATUS_PALETTE = {
  ACTIVE: { bg: "#e8f5e9", color: "#2e7d32" },
  APPROVED: { bg: "#e8f5e9", color: "#2e7d32" },
  SUCCEEDED: { bg: "#e8f5e9", color: "#2e7d32" },
  CONC: { bg: "#e8f5e9", color: "#2e7d32" },
  RECONCILED: { bg: "#e8f5e9", color: "#2e7d32" },

  PENDING: { bg: "#fff8e1", color: "#f57f17" },
  PLAN: { bg: "#fff8e1", color: "#f57f17" },
  RECEIVED: { bg: "#fff8e1", color: "#f57f17" },
  DRAFT: { bg: "#eceff1", color: "#455a64" },

  REJECTED: { bg: "#fdecea", color: "#c62828" },
  FAILED: { bg: "#fdecea", color: "#c62828" },
  CANC: { bg: "#fdecea", color: "#c62828" },
  CANCELLED: { bg: "#fdecea", color: "#c62828" },
  INACTIVE: { bg: "#eceff1", color: "#546e7a" },
};

/**
 * Consistent status badge across all modules.
 */
const StatusBadge = ({ status, label, size = "small" }) => {
  const key = String(status || "").toUpperCase();
  const palette = STATUS_PALETTE[key] || { bg: "#e3f2fd", color: "#1565c0" };

  return (
    <Chip
      size={size}
      label={label || status}
      style={{
        backgroundColor: palette.bg,
        color: palette.color,
        fontWeight: 600,
        fontSize: "0.75rem",
      }}
    />
  );
};

StatusBadge.propTypes = {
  status: PropTypes.string.isRequired,
  label: PropTypes.string,
  size: PropTypes.oneOf(["small", "medium"]),
};

export default StatusBadge;
