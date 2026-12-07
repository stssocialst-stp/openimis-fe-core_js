import React, { useState } from "react";
import { makeStyles } from "@material-ui/styles";
import { Button, Grid, Typography, LinearProgress, Box } from "@material-ui/core";
import TextInput from "../components/inputs/TextInput";
import { useTranslations } from "../helpers/i18n";
import { useModulesManager } from "../helpers/modules";
import Helmet from "../helpers/Helmet";
import { useGraphqlMutation } from "../helpers/hooks";
import { useHistory } from "../helpers/history";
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

const ForgotPasswordPage = () => {
  const classes = useStyles();
  const history = useHistory();
  const modulesManager = useModulesManager();
  const { formatMessage } = useTranslations("core.ForgotPasswordPage", modulesManager);
  const [username, setUsername] = useState();
  const [isDone, setDone] = useState(false);
  const { isLoading, mutate } = useGraphqlMutation(
    `
    mutation resetPassword($input: ResetPasswordMutationInput!) {
      resetPassword(input: $input) {
        clientMutationId
        success
        error
      }
    }
  `,
    {
      wait: false,
    },
  );

  const onSubmit = async (e) => {
    e.preventDefault();
    await mutate({ username });
    setDone(true);
  };

  return (
    <>
      {isLoading && (
        <Box position="absolute" top={0} left={0} right={0} zIndex={10}>
          <LinearProgress className="bootstrap" />
        </Box>
      )}
      <Helmet title={formatMessage("pageTitle")} />
      <div className={classes.root}>
        <div className={classes.leftPanel}>
          <div>
            <Typography variant="h3" style={{ fontWeight: 700, letterSpacing: "0.08em", color: "#ffffff" }}>
              KÉ NON
            </Typography>
            <Typography variant="h6" style={{ marginTop: 12, fontWeight: 500, color: "#ffffff", lineHeight: 1.5 }}>
              {formatMessage("brandSubtitle")}
            </Typography>
          </div>
          <div>
            <Typography variant="body2" style={{ color: "rgba(255, 255, 255, 0.9)", lineHeight: 1.6, maxWidth: 420 }}>
              {formatMessage("brandDescription")}
            </Typography>
          </div>
        </div>

        <div className={classes.rightPanel}>
          <div style={{ position: "absolute", top: 20, right: 24 }}>
            <LanguageQuickPicker publicMode />
          </div>
          <div className={classes.formCard}>
            <form onSubmit={onSubmit}>
              {!isDone ? (
                <Grid container spacing={2} direction="column" alignItems="stretch">
                  <Grid item>
                    <Typography variant="h4" style={{ fontWeight: 700, color: "#0f172a" }}>
                      {formatMessage("recoverTitle")}
                    </Typography>
                    <Typography variant="body2" style={{ color: "#64748b", marginTop: 6 }}>
                      {formatMessage("explanationMessage")}
                    </Typography>
                    <Typography variant="caption" style={{ color: "#94a3b8", display: "block", marginTop: 4, marginBottom: 8 }}>
                      {formatMessage("contactAdministrator")}
                    </Typography>
                  </Grid>
                  <Grid item>
                    <label className={classes.fieldLabel}>{formatMessage("username.label")}</label>
                    <TextInput
                      required
                      readOnly={isLoading}
                      placeholder={formatMessage("username.label")}
                      fullWidth
                      onChange={(val) => setUsername(val)}
                    />
                  </Grid>
                  <Grid item style={{ marginTop: 8 }}>
                    <Button
                      fullWidth
                      type="submit"
                      disabled={!username || isLoading}
                      color="primary"
                      variant="contained"
                      className={classes.submitButton}
                    >
                      {formatMessage("submitBtn")}
                    </Button>
                  </Grid>
                  <Grid item>
                    <Button
                      size="small"
                      style={{ textTransform: "none", fontSize: "0.85rem", color: "#475569" }}
                      onClick={() => history.push("/login")}
                    >
                      {formatMessage("backToLogin")}
                    </Button>
                  </Grid>
                </Grid>
              ) : (
                <Grid container spacing={2} direction="column" alignItems="stretch">
                  <Grid item>
                    <Typography variant="h5" style={{ fontWeight: 600, color: "#0f172a" }}>
                      {formatMessage("done")}
                    </Typography>
                  </Grid>
                  <Grid item>
                    <Button
                      size="small"
                      style={{ textTransform: "none", fontSize: "0.85rem", color: "#475569" }}
                      onClick={() => history.push("/login")}
                    >
                      {formatMessage("backToLogin")}
                    </Button>
                  </Grid>
                </Grid>
              )}
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ForgotPasswordPage;
