import React, { useState, useEffect, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  TextField,
  InputAdornment,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  IconButton,
  Tooltip,
} from "@material-ui/core";
import { Search as SearchIcon, ArrowForward as ArrowIcon } from "@material-ui/icons";
import withHistory from "../../helpers/history";

const QUICK_ROUTES = [
  { group: "Navegação rápida", label: "Individuals", path: "/individual/individuals" },
  { group: "Navegação rápida", label: "Groups", path: "/individual/groups" },
  { group: "Navegação rápida", label: "Benefit Plans", path: "/social_protection/benefitPlans" },
  { group: "Navegação rápida", label: "Tickets (Grievance)", path: "/grievance/tickets" },
  { group: "Navegação rápida", label: "Payrolls", path: "/payroll/payrolls" },
  { group: "Navegação rápida", label: "Payment Cycles", path: "/payment_cycle/paymentCycles" },
  { group: "Navegação rápida", label: "Users", path: "/admin/users" },
  { group: "Navegação rápida", label: "Roles", path: "/core/roles" },
];

/**
 * Global Command Palette (Ctrl+K / Cmd+K) in the AppBar for quick navigation.
 */
const GlobalSearchDialog = ({ history }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return QUICK_ROUTES;
    return QUICK_ROUTES.filter(
      (item) => item.label.toLowerCase().includes(q) || item.path.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSelect = (path) => {
    setOpen(false);
    setQuery("");
    if (history) history.push(path);
  };

  return (
    <>
      <Tooltip title="Pesquisa global (Ctrl+K)">
        <IconButton color="inherit" aria-label="Pesquisa global" onClick={() => setOpen(true)}>
          <SearchIcon />
        </IconButton>
      </Tooltip>
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogContent style={{ padding: 12 }}>
          <TextField
            autoFocus
            fullWidth
            variant="outlined"
            size="small"
            placeholder="Ir para módulo ou página... (Ctrl+K)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" fontSize="small" />
                </InputAdornment>
              ),
            }}
          />
          <Divider style={{ margin: "10px 0" }} />
          {filtered.length === 0 ? (
            <Typography variant="body2" color="textSecondary" style={{ padding: 16, textAlign: "center" }}>
              Sem resultados para "{query}".
            </Typography>
          ) : (
            <List dense>
              {filtered.map((item) => (
                <ListItem button key={item.path} onClick={() => handleSelect(item.path)}>
                  <ListItemIcon style={{ minWidth: 32 }}>
                    <ArrowIcon fontSize="small" color="action" />
                  </ListItemIcon>
                  <ListItemText primary={item.label} secondary={item.path} />
                </ListItem>
              ))}
            </List>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default withHistory(GlobalSearchDialog);
