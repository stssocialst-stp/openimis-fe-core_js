import React, { useEffect, useRef, useState, useCallback } from "react";
import PropTypes from "prop-types";
import _debounce from "lodash/debounce";
import { TextField, InputAdornment, IconButton } from "@material-ui/core";
import { Search as SearchIcon, Clear as ClearIcon } from "@material-ui/icons";
import { DEFAULT_DEBOUNCE_TIME, ENTER_KEY } from "../../constants";

/**
 * Single quick-search input with search icon, clear button, debounce,
 * and `/` keyboard shortcut to focus (Ctrl+K opens the global search).
 */
const QuickSearchBar = ({
  value = "",
  onChange,
  onSearch,
  placeholder = "Pesquisar...",
  debounceMs = DEFAULT_DEBOUNCE_TIME,
  enableShortcut = true,
  disabled = false,
  autoFocus = false,
  className,
}) => {
  const [localValue, setLocalValue] = useState(value || "");
  const inputRef = useRef(null);

  useEffect(() => {
    setLocalValue(value || "");
  }, [value]);

  const debouncedOnChange = useCallback(
    _debounce((val) => {
      if (onChange) onChange(val);
    }, debounceMs),
    [onChange, debounceMs]
  );

  useEffect(() => {
    return () => {
      debouncedOnChange.cancel();
    };
  }, [debouncedOnChange]);

  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      const target = e.target;
      const isEditable =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      // Ctrl/Cmd+K is reserved for the global search dialog (AppBar)
      if (e.key === "/" && !isEditable && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        if (inputRef.current) inputRef.current.focus();
      }
    };

    if (!enableShortcut) return undefined;
    document.addEventListener("keydown", handleGlobalKeyDown);
    return () => document.removeEventListener("keydown", handleGlobalKeyDown);
  }, [enableShortcut]);

  const handleChange = (e) => {
    const next = e.target.value;
    setLocalValue(next);
    debouncedOnChange(next);
  };

  const handleClear = () => {
    debouncedOnChange.cancel();
    setLocalValue("");
    if (onChange) onChange("");
    if (onSearch) onSearch("");
    if (inputRef.current) inputRef.current.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === ENTER_KEY) {
      e.stopPropagation();
      debouncedOnChange.cancel();
      if (onChange) onChange(localValue);
      if (onSearch) onSearch(localValue);
    }
  };

  return (
    <TextField
      inputRef={inputRef}
      variant="outlined"
      size="small"
      fullWidth
      disabled={disabled}
      autoFocus={autoFocus}
      value={localValue}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      placeholder={placeholder}
      className={className}
      inputProps={{ "aria-label": placeholder }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon color="action" fontSize="small" />
          </InputAdornment>
        ),
        endAdornment: localValue ? (
          <InputAdornment position="end">
            <IconButton
              size="small"
              aria-label="Limpar pesquisa"
              onClick={handleClear}
              edge="end"
            >
              <ClearIcon fontSize="small" />
            </IconButton>
          </InputAdornment>
        ) : null,
      }}
    />
  );
};

QuickSearchBar.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  onSearch: PropTypes.func,
  placeholder: PropTypes.string,
  debounceMs: PropTypes.number,
  enableShortcut: PropTypes.bool,
  disabled: PropTypes.bool,
  autoFocus: PropTypes.bool,
  className: PropTypes.string,
};

export default QuickSearchBar;
