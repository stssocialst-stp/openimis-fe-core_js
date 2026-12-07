import React, { useState } from "react";
import { IconButton, Menu, MenuItem, ListItemIcon, Divider, Typography } from "@material-ui/core";
import {
  AccountCircle,
  Person as PersonIcon,
  Lock as LockIcon,
  HelpOutline as HelpIcon,
  ExitToApp as LogoutIcon,
} from "@material-ui/icons";
import withHistory from "../helpers/history";

const UserMenu = ({ history, onLogout }) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClose = () => setAnchorEl(null);

  const go = (path) => {
    handleClose();
    if (history) history.push(path);
  };

  return (
    <>
      <IconButton color="inherit" aria-label="Menu do utilizador" onClick={(e) => setAnchorEl(e.currentTarget)}>
        <AccountCircle />
      </IconButton>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        <MenuItem onClick={() => go("/profile/myProfile")}>
          <ListItemIcon style={{ minWidth: 32 }}><PersonIcon fontSize="small" /></ListItemIcon>
          <Typography variant="body2">O meu perfil</Typography>
        </MenuItem>
        <MenuItem onClick={() => go("/profile/changePassword")}>
          <ListItemIcon style={{ minWidth: 32 }}><LockIcon fontSize="small" /></ListItemIcon>
          <Typography variant="body2">Alterar palavra-passe</Typography>
        </MenuItem>
        <MenuItem onClick={() => go("/help")}>
          <ListItemIcon style={{ minWidth: 32 }}><HelpIcon fontSize="small" /></ListItemIcon>
          <Typography variant="body2">Ajuda</Typography>
        </MenuItem>
        <Divider />
        <MenuItem
          onClick={() => {
            handleClose();
            if (onLogout) onLogout();
          }}
          style={{ color: "#DC2626" }}
        >
          <ListItemIcon style={{ minWidth: 32, color: "#DC2626" }}><LogoutIcon fontSize="small" /></ListItemIcon>
          <Typography variant="body2">Terminar sessão</Typography>
        </MenuItem>
      </Menu>
    </>
  );
};

export default withHistory(UserMenu);
