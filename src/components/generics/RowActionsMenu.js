import React, { useState } from "react";
import PropTypes from "prop-types";
import { IconButton, Menu, MenuItem, ListItemIcon, Typography } from "@material-ui/core";
import { MoreVert as MoreVertIcon } from "@material-ui/icons";

/**
 * Compact "⋯" row actions menu. Destructive items are rendered in red.
 */
const RowActionsMenu = ({ items = [], ariaLabel = "Acções" }) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const visibleItems = (items || []).filter((item) => item && !item.hidden);
  if (visibleItems.length === 0) return null;

  const handleOpen = (e) => {
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
  };

  const handleClose = (e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    setAnchorEl(null);
  };

  return (
    <>
      <IconButton size="small" aria-label={ariaLabel} onClick={handleOpen}>
        <MoreVertIcon fontSize="small" />
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        onClick={(e) => e.stopPropagation()}
      >
        {visibleItems.map((item, idx) => (
          <MenuItem
            key={item.label || idx}
            disabled={Boolean(item.disabled)}
            onClick={(e) => {
              handleClose(e);
              if (item.onClick) item.onClick(e);
            }}
            style={item.destructive ? { color: "#DC2626" } : undefined}
          >
            {item.icon && (
              <ListItemIcon style={{ minWidth: 32, color: item.destructive ? "#DC2626" : undefined }}>
                {item.icon}
              </ListItemIcon>
            )}
            <Typography variant="body2">{item.label}</Typography>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

RowActionsMenu.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      icon: PropTypes.node,
      onClick: PropTypes.func,
      destructive: PropTypes.bool,
      disabled: PropTypes.bool,
      hidden: PropTypes.bool,
    })
  ),
  ariaLabel: PropTypes.string,
};

export default RowActionsMenu;
