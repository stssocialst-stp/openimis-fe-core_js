import React from "react";
import PropTypes from "prop-types";
import { Box, Typography, Button } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import { Inbox as InboxIcon, ClearAll as ClearAllIcon } from "@material-ui/icons";

const useStyles = makeStyles((theme) => ({
  root: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: theme.spacing(5, 2),
    textAlign: "center",
    color: theme.palette.text.secondary,
  },
  icon: {
    fontSize: 48,
    marginBottom: theme.spacing(1.5),
    opacity: 0.5,
  },
  title: {
    marginBottom: theme.spacing(0.5),
    color: theme.palette.text.primary,
  },
  action: {
    marginTop: theme.spacing(2),
  },
}));

/**
 * Standard empty state for lists/tables, with optional "Limpar filtros" action.
 */
const EmptyState = ({
  title = "Sem resultados",
  description = "Não foram encontrados registos para os critérios selecionados.",
  hasActiveFilters = false,
  onClearFilters,
  clearFiltersLabel = "Limpar filtros",
  icon: Icon = InboxIcon,
}) => {
  const classes = useStyles();

  return (
    <Box className={classes.root}>
      <Icon className={classes.icon} />
      <Typography variant="subtitle1" className={classes.title}>
        {title}
      </Typography>
      {description && (
        <Typography variant="body2" color="textSecondary">
          {description}
        </Typography>
      )}
      {hasActiveFilters && onClearFilters && (
        <Button
          variant="outlined"
          size="small"
          color="primary"
          startIcon={<ClearAllIcon />}
          onClick={onClearFilters}
          className={classes.action}
        >
          {clearFiltersLabel}
        </Button>
      )}
    </Box>
  );
};

EmptyState.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  hasActiveFilters: PropTypes.bool,
  onClearFilters: PropTypes.func,
  clearFiltersLabel: PropTypes.string,
  icon: PropTypes.elementType,
};

export default EmptyState;
