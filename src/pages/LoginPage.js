import React, { useState, useEffect } from "react";
import { useHistory } from "../helpers/history";
import { makeStyles } from "@material-ui/styles";
import { Button, Box, Grid, LinearProgress, Divider, Link, Typography, IconButton, InputAdornment } from "@material-ui/core";
import Visibility from "@material-ui/icons/Visibility";
import VisibilityOff from "@material-ui/icons/VisibilityOff";
import TextInput from "../components/inputs/TextInput";
import { useTranslations } from "../helpers/i18n";
import { useModulesManager } from "../helpers/modules";
import Helmet from "../helpers/Helmet";
import { useAuthentication } from "../helpers/hooks";
import Contributions from "./../components/generics/Contributions";
import { baseApiUrl } from "../actions";
import { DEFAULT, SAML_LOGIN_PATH } from "../constants";
import ArrowBackIcon from "@material-ui/icons/ArrowBack";
import LanguageQuickPicker from "../pickers/LanguageQuickPicker";

const useStyles = makeStyles((theme) => ({
  root: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "row",
    backgroundColor: "#f8fafc",
  },
  leftPanel: {
    display: "none",
    [theme.breakpoints.up("md")]: {
      display: "flex",
      width: "46%",
      flexShrink: 0,
      flexDirection: "column",
      justifyContent: "space-between",
      padding: theme.spacing(6),
      backgroundColor: theme.palette.primary.main,
      color: "#ffffff",
    },
  },
  rightPanel: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    padding: theme.spacing(4),
  },
  formCard: {
    width: "100%",
    maxWidth: 420,
  },
  fieldLabel: {
    display: "block",
    fontSize: "0.875rem",
    fontWeight: 500,
    color: "#334155",
    marginBottom: 6,
  },
  submitButton: {
    height: 44,
    fontWeight: 600,
    textTransform: "none",
    fontSize: "0.95rem",
  },
}));

const LOGIN_PAGE_CONTRIBUTION_KEY = "core.LoginPage";
const LOGIN_PAGE_MPASS_CONTRIBUTION_KEY = "workerVoucher.MPassLoginButton";

const LoginPage = ({ logo, logoFull }) => {
  const classes = useStyles();
  const history = useHistory();
  const modulesManager = useModulesManager();
  const { formatMessage } = useTranslations("core.LoginPage", modulesManager);
  const [credentials, setCredentials] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [serverResponse, setServerResponse] = useState({ loginStatus: "", message: null });
  const auth = useAuthentication();
  const [isAuthenticating, setAuthenticating] = useState(false);
  const showMPassProvider = modulesManager.getConf("fe-core", "LoginPage.showMPassProvider", false);
  const linkToUserGuide = modulesManager.getConf("fe-core", "LoginPage.linkToUserGuide", "https://docs.openimis.org/");
  const isWorker = modulesManager.getConf("fe-core", "isWorker", DEFAULT.IS_WORKER);
  const enablePublicPage = modulesManager.getConf("fe-core", "App.enablePublicPage", DEFAULT.ENABLE_PUBLIC_PAGE);

  useEffect(() => {
    if (auth.isAuthenticated) {
      history.push("/");
    }
  }, []);

  const handleLoginError = (errorMessage) => {
    setServerResponse({ loginStatus: "CORE_AUTH_ERR", message: errorMessage });
    setAuthenticating(false);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setAuthenticating(true);
  
    try {
      const response = await auth.login(credentials);
      if (response.payload?.errors?.length) {
        handleLoginError(response.payload.errors[0].message);
        return;
      }
  
      const { loginStatus, message } = response;
      setServerResponse({ loginStatus, message });
  
      if (loginStatus === "CORE_AUTH_ERR") {
        setAuthenticating(false);
      } else {
        history.push("/");
      }
    } catch (error) {
      setAuthenticating(false);
    }
  };
  

  const redirectToForgotPassword = (e) => {
    e.preventDefault();
    history.push("/forgot_password");
  };

  const errorMessages = {
    INCORRECT_CREDENTIALS: formatMessage("core.LoginPage.authError"),
    HF_CONTRACT_INVALID: formatMessage("core.LoginPage.authErrorHealthFacilityContractInvalid"),
    GENERAL: formatMessage("core.LoginPage.authErrorGeneral"),
  };

  const getErrorMessage = (messageKey) => {
    return errorMessages[messageKey] || messageKey;
  };

  const redirectToMPassLogin = (e) => {
    e.preventDefault();
    const redirectToURL = new URL(`${window.location.origin}${baseApiUrl}${SAML_LOGIN_PATH}`);

    window.location.href = redirectToURL.href;
  };

  return (
    <>
      {isAuthenticating && (
        <Box position="absolute" top={0} left={0} right={0}>
          <LinearProgress className="bootstrap" />
        </Box>
      )}
      <Helmet title={formatMessage("pageTitle")} />
      <div className={classes.root}>
        <div className={classes.leftPanel}>
          <div>
            <Typography variant="h3" style={{ fontWeight: 700, letterSpacing: "0.08em", color: "#ffffff" }}>
              {formatMessage("brandTitle", "KÉ NON")}
            </Typography>
            <Typography variant="h6" style={{ marginTop: 12, fontWeight: 500, color: "#ffffff", lineHeight: 1.5 }}>
              {formatMessage("brandSubtitle", "Sistema Nacional de Informação da Protecção Social")}
            </Typography>
          </div>
          <div>
            <Typography variant="body2" style={{ color: "rgba(255, 255, 255, 0.88)", lineHeight: 1.6, maxWidth: 420 }}>
              {formatMessage("brandDescription", "Plataforma integrada para gestão de programas sociais, pagamentos, agregados familiares e monitorização.")}
            </Typography>
          </div>
        </div>

        <div className={classes.rightPanel}>
          <div style={{ position: "absolute", top: 20, right: 24 }}>
            <LanguageQuickPicker publicMode />
          </div>
          <div className={classes.formCard}>
            <form onSubmit={onSubmit}>
              <Grid container spacing={2} direction="column" alignItems="stretch">
                {enablePublicPage && (
                  <Grid item container direction="row" alignItems="center">
                    <Button
                      onClick={() => history.push("/")}
                      startIcon={<ArrowBackIcon />}
                      color="primary"
                      variant="text"
                    >
                      {formatMessage("backButton")}
                    </Button>
                  </Grid>
                )}
                <Grid item>
                  <Typography variant="h4" style={{ fontWeight: 700, color: "#0f172a" }}>
                    {formatMessage("welcomeTitle", "Bem-vindo de volta")}
                  </Typography>
                  <Typography variant="body2" style={{ color: "#64748b", marginTop: 6, marginBottom: 12 }}>
                    {formatMessage("welcomeSubtitle", "Introduza as suas credenciais para continuar")}
                  </Typography>
                </Grid>
                {showMPassProvider ? (
                  <Grid item>
                    <Box display="flex" alignItems="center" justifyContent="center" my={2}>
                      <Typography style={{ textTransform: "uppercase" }} variant="body2">
                        {formatMessage("loginCaption")}
                      </Typography>
                    </Box>
                    <Contributions contributionKey={LOGIN_PAGE_MPASS_CONTRIBUTION_KEY} onClick={redirectToMPassLogin} />
                    <Box display="flex" alignItems="center" mt={4} mb={2}>
                      <Divider style={{ flex: 1 }} />
                      <Link
                        href={linkToUserGuide}
                        underline="hover"
                        style={{ margin: "0 12px", cursor: "pointer" }}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Typography style={{ textTransform: "uppercase" }} variant="body1">
                          {formatMessage("howToUse")}
                        </Typography>
                      </Link>
                      <Divider style={{ flex: 1 }} />
                    </Box>
                  </Grid>
                ) : (
                  <>
                    <Grid item>
                      <label className={classes.fieldLabel}>{formatMessage("username.label")}</label>
                      <TextInput
                        required
                        readOnly={isAuthenticating}
                        placeholder={formatMessage("username.label")}
                        fullWidth
                        defaultValue={credentials.username}
                        onChange={(username) => setCredentials({ ...credentials, username })}
                      />
                    </Grid>
                    <Grid item>
                      <label className={classes.fieldLabel}>{formatMessage("password.label")}</label>
                      <TextInput
                        required
                        readOnly={isAuthenticating}
                        type={showPassword ? "text" : "password"}
                        placeholder={formatMessage("password.label")}
                        fullWidth
                        onChange={(password) => setCredentials({ ...credentials, password })}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                aria-label="Mostrar ou ocultar palavra-passe"
                                onClick={() => setShowPassword((prev) => !prev)}
                                edge="end"
                                size="small"
                              >
                                {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Grid>
                    {serverResponse?.message && (
                      <Grid item>
                        <Box color="error.main">{getErrorMessage(serverResponse.message)}</Box>
                      </Grid>
                    )}
                    <Grid item style={{ marginTop: 8 }}>
                      <Button
                        fullWidth
                        type="submit"
                        disabled={isAuthenticating || !(credentials.username && credentials.password)}
                        color="primary"
                        variant="contained"
                        className={classes.submitButton}
                      >
                        {formatMessage("loginBtn", "Iniciar sessão")}
                      </Button>
                    </Grid>
                    <Grid item>
                      <Button size="small" style={{ textTransform: "none", fontSize: "0.8rem" }} onClick={redirectToForgotPassword}>
                        {formatMessage("forgotPassword")}
                      </Button>
                      <Contributions contributionKey={LOGIN_PAGE_CONTRIBUTION_KEY} />
                    </Grid>
                  </>
                )}
              </Grid>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
