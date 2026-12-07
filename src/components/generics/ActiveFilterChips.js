import React from "react";
import PropTypes from "prop-types";
import { Chip, Button, Box } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import { ClearAll as ClearAllIcon } from "@material-ui/icons";

const useStyles = makeStyles((theme) => ({
  root: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: theme.spacing(0.75),
    padding: theme.spacing(1, 2),
  },
  clearButton: {
    textTransform: "none",
    marginLeft: theme.spacing(0.5),
  },
}));

const DEFAULT_HIDDEN_KEYS = [
  "isDeleted",
  "individual_IsDeleted",
  "group_IsDeleted",
  "showHistory",
  "applyDefaultValidityFilter",
  "individualId",
  "individual_Id",
  "group_Id",
  "groupId",
  "benefitPlanId",
  "policyHolderId",
  "payrollId",
];

const isFilterActive = (val) => {
  if (val === null || val === undefined || val === "") return false;
  if (typeof val === "object" && !Array.isArray(val) && "value" in val) {
    return isFilterActive(val.value);
  }
  if (Array.isArray(val)) return val.length > 0;
  return true;
};

const formatDefaultValue = (val) => {
  if (typeof val === "object" && val !== null && !Array.isArray(val) && "value" in val) {
    return formatDefaultValue(val.value);
  }
  if (typeof val === "boolean") return val ? "Sim" : "Não";
  if (Array.isArray(val)) return val.join(", ");
  if (typeof val === "object" && val !== null) {
    return val.name || val.label || val.code || val.id || String(val);
  }
  return String(val);
};

/**
 * Displays active filters as removable chips with a "Limpar tudo" action.
 */
const ActiveFilterChips = ({
  filters = {},
  excludeKeys = [],
  filterLabels = {},
  valueFormatters = {},
  onRemove,
  onClearAll,
  clearAllLabel = "Limpar tudo",
}) => {
  const classes = useStyles();

  if (!filters || typeof filters !== "object") return null;

  const activeEntries = Object.entries(filters).filter(
    ([key, val]) =>
      !excludeKeys.includes(key) &&
      !DEFAULT_HIDDEN_KEYS.includes(key) &&
      isFilterActive(val)
  );

  if (activeEntries.length === 0) return null;

  return (
    <Box className={classes.root} role="region" aria-label="Filtros ativos">
      {activeEntries.map(([key, val]) => {
        const label = filterLabels[key] || key;
        const formatted = valueFormatters[key]
          ? valueFormatters[key](val)
          : formatDefaultValue(val);
        return (
          <Chip
            key={key}
            size="small"
            variant="outlined"
            color="primary"
            label={`${label}: ${formatted}`}
            onDelete={onRemove ? () => onRemove(key) : undefined}
          />
        );
      })}
      {onClearAll && activeEntries.length > 0 && (
        <Button
          size="small"
          color="secondary"
          startIcon={<ClearAllIcon fontSize="small" />}
          onClick={onClearAll}
          className={classes.clearButton}
        >
          {clearAllLabel}
        </Button>
      )}
    </Box>
  );
};

ActiveFilterChips.propTypes = {
  filters: PropTypes.object,
  excludeKeys: PropTypes.arrayOf(PropTypes.string),
  filterLabels: PropTypes.object,
  valueFormatters: PropTypes.object,
  onRemove: PropTypes.func,
  onClearAll: PropTypes.func,
  clearAllLabel: PropTypes.string,
};

export default ActiveFilterChips;
