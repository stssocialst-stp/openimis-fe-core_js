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
  Button,
  Tooltip,
  CircularProgress,
} from "@material-ui/core";
import { Search as SearchIcon, ArrowForward as ArrowIcon } from "@material-ui/icons";
import withHistory from "../../helpers/history";
import { baseApiUrl, apiHeaders } from "../../actions";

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

const ENTITY_ROUTE_MAP = {
  Individual: (id) => `/individual/individuals/${id}`,
  Group: (id) => `/individual/groups/${id}`,
  Ticket: (id) => `/grievance/tickets/${id}`,
  Payroll: (id) => `/payroll/payrolls/${id}`,
  User: (id) => `/admin/users/${id}`,
};

/**
 * Global Command Palette (Ctrl+K / Cmd+K) in the AppBar for quick navigation and globalSearch.
 */
const GlobalSearchDialog = ({ history }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [remoteResults, setRemoteResults] = useState([]);
  const [loading, setLoading] = useState(false);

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

  useEffect(() => {
    const term = query.trim();
    if (!open || term.length < 2) {
      setRemoteResults([]);
      return;
    }
    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`${baseApiUrl}/graphql`, {
          method: "POST",
          headers: { "Content-Type": "application/json", ...apiHeaders() },
          credentials: "include",
          body: JSON.stringify({
            query: `query GlobalSearch($term: String!) { globalSearch(term: $term, first: 5) { type id uuid label sublabel } }`,
            variables: { term },
          }),
        });
        const json = await res.json();
        if (!cancelled && json?.data?.globalSearch) {
          setRemoteResults(json.data.globalSearch);
        }
      } catch (e) {
        if (!cancelled) setRemoteResults([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, open]);

  const filteredRoutes = useMemo(() => {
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
        <Button
          color="inherit"
          aria-label="Pesquisa global"
          onClick={() => setOpen(true)}
          startIcon={<SearchIcon fontSize="small" />}
          style={{
            textTransform: "none",
            backgroundColor: "rgba(255,255,255,0.12)",
            borderRadius: 6,
            padding: "4px 12px",
            marginRight: 8,
            fontSize: "0.85rem",
          }}
        >
          Pesquisar… ⌘K
        </Button>
      </Tooltip>
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogContent style={{ padding: 12 }}>
          <TextField
            autoFocus
            fullWidth
            variant="outlined"
            size="small"
            placeholder="Pesquisar registos ou ir para página... (Ctrl+K)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" fontSize="small" />
                </InputAdornment>
              ),
              endAdornment: loading ? <CircularProgress size={16} /> : null,
            }}
          />
          <Divider style={{ margin: "10px 0" }} />
          {remoteResults.length > 0 && (
            <>
              <Typography variant="caption" color="textSecondary" style={{ paddingLeft: 12 }}>
                Registos
              </Typography>
              <List dense>
                {remoteResults.map((item) => {
                  const routeFn = ENTITY_ROUTE_MAP[item.type];
                  const path = routeFn ? routeFn(item.uuid || item.id) : "/";
                  return (
                    <ListItem button key={`${item.type}-${item.id}`} onClick={() => handleSelect(path)}>
                      <ListItemIcon style={{ minWidth: 32 }}>
                        <ArrowIcon fontSize="small" color="primary" />
                      </ListItemIcon>
                      <ListItemText
                        primary={item.label}
                        secondary={`${item.type}${item.sublabel ? ` · ${item.sublabel}` : ""}`}
                      />
                    </ListItem>
                  );
                })}
              </List>
              <Divider style={{ margin: "6px 0" }} />
            </>
          )}
          {filteredRoutes.length === 0 && remoteResults.length === 0 ? (
            <Typography variant="body2" color="textSecondary" style={{ padding: 16, textAlign: "center" }}>
              Sem resultados para "{query}".
            </Typography>
          ) : (
            <List dense>
              {filteredRoutes.map((item) => (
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
