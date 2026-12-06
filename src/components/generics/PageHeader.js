import React from "react";
import PropTypes from "prop-types";
import { Box, Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import PageBreadcrumbs from "./PageBreadcrumbs";

const useStyles = makeStyles((theme) => ({
  root: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.spacing(2),
    marginBottom: theme.spacing(2),
  },
  left: {
    display: "flex",
    flexDirection: "column",
  },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(1),
  },
}));

/**
 * Standard page header with optional breadcrumbs, title, subtitle, and right-aligned actions.
 */
const PageHeader = ({ title, subtitle, breadcrumbs = [], actions = null }) => {
  const classes = useStyles();

  return (
    <Box className={classes.root}>
      <Box className={classes.left}>
        {breadcrumbs && breadcrumbs.length > 0 && <PageBreadcrumbs items={breadcrumbs} />}
        {title && (
          <Typography variant="h5" component="h1">
            {title}
          </Typography>
        )}
        {subtitle && (
          <Typography variant="body2" color="textSecondary">
            {subtitle}
          </Typography>
        )}
      </Box>
      {actions && <Box className={classes.actions}>{actions}</Box>}
    </Box>
  );
};

PageHeader.propTypes = {
  title: PropTypes.node,
  subtitle: PropTypes.node,
  breadcrumbs: PropTypes.array,
  actions: PropTypes.node,
};

export default PageHeader;
