import React from "react";
import PropTypes from "prop-types";
import { Breadcrumbs, Link, Typography } from "@material-ui/core";
import { NavigateNext as NavigateNextIcon } from "@material-ui/icons";
import withHistory from "../../helpers/history";

/**
 * Consistent breadcrumbs component for detail pages.
 */
const PageBreadcrumbs = ({ items = [], history }) => {
  if (!items || items.length === 0) return null;

  return (
    <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb" style={{ marginBottom: 8 }}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        if (isLast || !item.path) {
          return (
            <Typography key={item.label || idx} color={isLast ? "textPrimary" : "textSecondary"} variant="body2">
              {item.label}
            </Typography>
          );
        }
        return (
          <Link
            key={item.label || idx}
            color="inherit"
            href={item.path}
            variant="body2"
            onClick={(e) => {
              e.preventDefault();
              if (history) history.push(item.path);
            }}
          >
            {item.label}
          </Link>
        );
      })}
    </Breadcrumbs>
  );
};

PageBreadcrumbs.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      path: PropTypes.string,
    })
  ),
};

export default withHistory(PageBreadcrumbs);
