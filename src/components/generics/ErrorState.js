import React from "react";
import PropTypes from "prop-types";
import { Box, Typography, Button } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import { ErrorOutline as ErrorIcon, Refresh as RefreshIcon } from "@material-ui/icons";

const useStyles = makeStyles((theme) => ({
  root: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: theme.spacing(5, 2),
    textAlign: "center",
  },
  icon: {
    fontSize: 48,
    marginBottom: theme.spacing(1.5),
    color: theme.palette.error.main,
  },
  title: {
    marginBottom: theme.spacing(0.5),
  },
  action: {
    marginTop: theme.spacing(2),
  },
}));

/**
 * Standard error state for lists/tables with optional retry action.
 */
const ErrorState = ({
  title = "Erro ao carregar dados",
  message = "Ocorreu um erro inesperado. Tente novamente.",
  onRetry,
  retryLabel = "Tentar novamente",
}) => {
  const classes = useStyles();

  return (
    <Box className={classes.root} role="alert">
      <ErrorIcon className={classes.icon} />
      <Typography variant="subtitle1" className={classes.title}>
        {title}
      </Typography>
      {message && (
        <Typography variant="body2" color="textSecondary">
          {message}
        </Typography>
      )}
      {onRetry && (
        <Button
          variant="outlined"
          size="small"
          color="primary"
          startIcon={<RefreshIcon />}
          onClick={onRetry}
          className={classes.action}
        >
          {retryLabel}
        </Button>
      )}
    </Box>
  );
};

ErrorState.propTypes = {
  title: PropTypes.string,
  message: PropTypes.string,
  onRetry: PropTypes.func,
  retryLabel: PropTypes.string,
};

export default ErrorState;
