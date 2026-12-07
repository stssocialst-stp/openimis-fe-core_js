import React, { useState } from "react";
import { Avatar, IconButton, Menu, MenuItem, ListItemIcon, Divider, Typography } from "@material-ui/core";
import {
  AccountCircle,
  Person as PersonIcon,
  Lock as LockIcon,
  HelpOutline as HelpIcon,
  ExitToApp as LogoutIcon,
} from "@material-ui/icons";
import withHistory from "../helpers/history";
import { useAuthentication } from "../helpers/hooks";

const getInitials = (user) => {
  if (!user) return "AD";
  const first = (user.firstName || user.lastName || user.username || "A").trim();
  const last = (user.lastName || "").trim();
  if (user.firstName && last) {
    return `${user.firstName[0]}${last[0]}`.toUpperCase();
  }
  return first.slice(0, 2).toUpperCase();
};

const UserMenu = ({ history, onLogout }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const auth = useAuthentication();
  const initials = getInitials(auth?.user);

  const handleClose = () => setAnchorEl(null);

  const go = (path) => {
    handleClose();
    if (history) history.push(path);
  };

  return (
    <>
      <IconButton
        color="inherit"
        aria-label="Menu do utilizador"
        onClick={(e) => setAnchorEl(e.currentTarget)}
        style={{ padding: 4 }}
      >
        <Avatar
          style={{
            width: 32,
            height: 32,
            fontSize: "0.8rem",
            fontWeight: 600,
            backgroundColor: "rgba(255, 255, 255, 0.16)",
            color: "#ffffff",
            border: "1px solid rgba(255, 255, 255, 0.25)",
          }}
        >
          {initials}
        </Avatar>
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
          onClick={async () => {
            handleClose();
            try {
              if (auth?.logout) {
                await auth.logout();
              } else if (onLogout) {
                await onLogout();
              }
            } finally {
              if (history) history.push("/login");
            }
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
