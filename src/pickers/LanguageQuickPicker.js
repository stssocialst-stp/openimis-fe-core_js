import React, { useState, useRef, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Button,
  Typography,
  MenuList,
  MenuItem,
  ListItemIcon,
  Popper,
  Paper,
  Grow,
  ClickAwayListener,
} from "@material-ui/core";
import { Public as Globe, ExpandMore, Check as CheckIcon } from "@material-ui/icons";

import { changeUserLanguage, fetchLanguages } from "../actions";
import { useToast } from "../helpers/ToastContext";

const NATIVE_NAMES = {
  pt: "Português",
  "pt-ST": "Português",
  en: "English",
  fr: "Français",
};

const DEFAULT_FALLBACK_LANGUAGES = [
  { code: "pt", name: "Português" },
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
];

const getNativeName = (code, fallbackName) => NATIVE_NAMES[code] || fallbackName || code;

const LanguageQuickPicker = ({ publicMode = false, publicLanguage, onPublicLanguageChange }) => {
  const dispatch = useDispatch();
  const { showSuccess, showError } = useToast();
  const anchorRef = useRef(null);
  const [open, setOpen] = useState(false);

  const {
    user,
    languages: availableLanguages,
    fetchingLanguages,
    fetchedLanguages,
  } = useSelector((state) => state.core);

  const storedPublicLanguage = useSelector((state) => state.core.publicLanguage);
  const cookieLanguage =
    typeof document !== "undefined"
      ? decodeURIComponent((document.cookie.match(/(?:^|; )publicPageLanguage=([^;]*)/) || [])[1] || "")
      : "";
  const userLanguage = publicMode
    ? publicLanguage || storedPublicLanguage || cookieLanguage || "pt"
    : user?.i_user?.language || "pt";

  useEffect(() => {
    if (!publicMode && !fetchingLanguages && !fetchedLanguages) {
      dispatch(fetchLanguages());
    }
  }, [dispatch, publicMode, fetchingLanguages, fetchedLanguages]);

  useEffect(() => {
    if (typeof document !== "undefined" && userLanguage) {
      document.documentElement.lang = userLanguage;
    }
  }, [userLanguage]);

  const languagesList = useMemo(() => {
    if (Array.isArray(availableLanguages) && availableLanguages.length >= 2) {
      return availableLanguages;
    }
    return DEFAULT_FALLBACK_LANGUAGES;
  }, [availableLanguages]);

  const handleToggle = () => setOpen((prevOpen) => !prevOpen);

  const handleClose = (event) => {
    if (anchorRef.current?.contains(event.target)) {
      return;
    }
    setOpen(false);
  };

  const handleMenuItemClick = async (code, name) => {
    setOpen(false);
    if (code === userLanguage) return;

    const nativeName = getNativeName(code, name);

    if (publicMode) {
      if (typeof document !== "undefined") {
        document.cookie = `publicPageLanguage=${encodeURIComponent(code)}; path=/; max-age=31536000`;
        document.documentElement.lang = code;
      }
      // App.js re-computes the translations from state.core.publicLanguage: no reload needed
      dispatch({ type: "CORE_SET_PUBLIC_LANGUAGE", payload: code });
      if (onPublicLanguageChange) onPublicLanguageChange(code);
      showSuccess(`Idioma alterado para ${nativeName}`);
      return;
    }

    try {
      const res = await dispatch(changeUserLanguage(code, "Change User Language"));
      if (res?.error || res?.payload?.errors) {
        showError("Não foi possível alterar o idioma.");
        return;
      }
      dispatch({ type: "CORE_SET_USER_LANGUAGE", payload: code });
      if (typeof document !== "undefined") {
        document.documentElement.lang = code;
      }
      showSuccess(`Idioma alterado para ${nativeName}`);
    } catch (error) {
      showError("Não foi possível alterar o idioma.");
    }
  };

  const handleListKeyDown = (event) => {
    if (event.key === "Tab") {
      event.preventDefault();
      setOpen(false);
    }
  };

  const prevOpen = useRef(open);
  useEffect(() => {
    if (prevOpen.current === true && open === false && anchorRef.current) {
      anchorRef.current.focus();
    }
    prevOpen.current = open;
  }, [open]);

  const shortCode = (userLanguage || "pt").split("-")[0].toUpperCase();

  return (
    <>
      <Button
        ref={anchorRef}
        aria-label="Idioma"
        aria-controls={open ? "language-menu-list" : undefined}
        aria-haspopup="true"
        color="inherit"
        onClick={handleToggle}
        startIcon={<Globe />}
        endIcon={<ExpandMore />}
        disabled={!publicMode && fetchingLanguages}
      >
        <Typography variant="button">{shortCode}</Typography>
      </Button>
      <Popper open={open} anchorEl={anchorRef.current} role={undefined} transition disablePortal style={{ zIndex: 1300 }}>
        {({ TransitionProps, placement }) => (
          <Grow
            {...TransitionProps}
            style={{ transformOrigin: placement === "bottom" ? "center top" : "center bottom" }}
          >
            <Paper elevation={3}>
              <ClickAwayListener onClickAway={handleClose}>
                <MenuList autoFocusItem={open} id="language-menu-list" onKeyDown={handleListKeyDown}>
                  {languagesList.map(({ name, code }) => {
                    const isCurrent = code === userLanguage;
                    return (
                      <MenuItem
                        key={code}
                        selected={isCurrent}
                        onClick={() => handleMenuItemClick(code, name)}
                      >
                        <ListItemIcon style={{ minWidth: 28 }}>
                          {isCurrent ? <CheckIcon fontSize="small" color="primary" /> : null}
                        </ListItemIcon>
                        <Typography variant="inherit" noWrap>
                          {getNativeName(code, name)}
                        </Typography>
                      </MenuItem>
                    );
                  })}
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </>
  );
};

export default LanguageQuickPicker;
