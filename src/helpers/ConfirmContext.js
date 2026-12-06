import React, { createContext, useContext, useState, useCallback } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@material-ui/core";

const ConfirmContext = createContext(null);

/**
 * Provider that enables `useConfirm()` anywhere in the tree to replace `window.confirm`.
 */
export function ConfirmProvider({ children }) {
  const [state, setState] = useState({
    open: false,
    title: "Confirmar",
    message: "",
    confirmLabel: "Confirmar",
    cancelLabel: "Cancelar",
    destructive: false,
    resolve: null,
  });

  const confirm = useCallback((options = {}) => {
    const opts = typeof options === "string" ? { message: options } : options;
    return new Promise((resolve) => {
      setState({
        open: true,
        title: opts.title || "Confirmar",
        message: opts.message || "Tem a certeza?",
        confirmLabel: opts.confirmLabel || (opts.destructive ? "Eliminar" : "Confirmar"),
        cancelLabel: opts.cancelLabel || "Cancelar",
        destructive: Boolean(opts.destructive),
        resolve,
      });
    });
  }, []);

  const handleClose = (result) => {
    if (state.resolve) state.resolve(result);
    setState((prev) => ({ ...prev, open: false, resolve: null }));
  };

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      <Dialog
        open={state.open}
        onClose={() => handleClose(false)}
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-description"
      >
        <DialogTitle id="confirm-dialog-title">{state.title}</DialogTitle>
        <DialogContent>
          <DialogContentText id="confirm-dialog-description">{state.message}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => handleClose(false)} color="default">
            {state.cancelLabel}
          </Button>
          <Button
            onClick={() => handleClose(true)}
            color={state.destructive ? "secondary" : "primary"}
            variant="contained"
            autoFocus
          >
            {state.confirmLabel}
          </Button>
        </DialogActions>
      </Dialog>
    </ConfirmContext.Provider>
  );
}

/**
 * Returns an async `confirm({ title, message, confirmLabel, cancelLabel, destructive })` function.
 */
export const useConfirm = () => {
  const ctx = useContext(ConfirmContext);
  if (!ctx) {
    throw new Error("useConfirm must be used within a ConfirmProvider");
  }
  return ctx;
};
