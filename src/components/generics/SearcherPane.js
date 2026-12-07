import React, { Fragment, useState, useMemo } from "react";
import { injectIntl } from "react-intl";
import _debounce from "lodash/debounce";

import { Grid, Paper, Divider, Collapse, Button } from "@material-ui/core";
import { withTheme, withStyles } from "@material-ui/core/styles";
import {
  ClearAll as ResetFilterIcon,
  Search as DefaultSearchIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
} from "@material-ui/icons";

import { SearcherActionButton } from "@stssocialst-stp/fe-core";
import { DEFAULT_DEBOUNCE_TIME, ENTER_KEY } from "../../constants";
import { formatMessage } from "../../helpers/i18n";
import AdvancedFiltersDialog from "../dialogs/AdvancedFiltersDialog";
import FormattedMessage from "./FormattedMessage";
import QuickSearchBar from "./QuickSearchBar";
import ActiveFilterChips from "./ActiveFilterChips";

const styles = (theme) => ({
  paper: {
    ...theme.paper.body,
    backgroundColor: "#ffffff",
    border: "1px solid #E5E7EB",
    boxShadow: "none",
  },
  paperHeader: {
    ...theme.paper.header,
    backgroundColor: "#ffffff",
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    flexWrap: "nowrap",
    gap: theme.spacing(1),
  },
  paperHeaderTitle: {
    ...theme.paper.title,
    backgroundColor: "#ffffff",
  },
  paperHeaderAction: {
    ...theme.paper.action,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    whiteSpace: "nowrap",
  },
  paperDivider: theme.paper.divider,
  quickSearchWrapper: {
    padding: theme.spacing(1.5, 2, 0.5, 2),
  },
  moreFiltersButton: {
    textTransform: "none",
    margin: theme.spacing(0.5, 2),
  },
});

function SearcherPane(props) {
  const {
    classes,
    intl,
    module,
    del,
    title = null,
    split = 8,
    filterPane,
    filters,
    resultsPane = null,
    reset,
    refresh,
    actions,
    isCustomFiltering = false,
    objectForCustomFiltering = null,
    additionalCustomFilterParams = null,
    moduleName = null,
    objectType = null,
    setAppliedCustomFilters = null,
    appliedCustomFilters = null,
    onChangeFilters,
    appliedFiltersRowStructure = null,
    setAppliedFiltersRowStructure = null,
    applyNumberCircle = null,
    quickSearch = null,
    primaryFilters = null,
    advancedFilters = null,
    showActiveChips = true,
    chipExcludeKeys = [],
    filterLabels = {},
    valueFormatters = {},
  } = props;

  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const debouncedRefresh = useMemo(
    () => _debounce(refresh || (() => {}), DEFAULT_DEBOUNCE_TIME),
    [refresh]
  );
  const debouncedReset = useMemo(
    () => _debounce(reset || (() => {}), DEFAULT_DEBOUNCE_TIME),
    [reset]
  );

  const handleKeyDown = (event) => {
    if (event.key === ENTER_KEY) {
      debouncedRefresh();
    }
  };

  const quickSearchKey = quickSearch?.filterKey || "search";
  const rawQuickVal = filters && filters[quickSearchKey];
  const quickSearchValue =
    rawQuickVal && typeof rawQuickVal === "object" ? rawQuickVal.value || "" : rawQuickVal || "";

  return (
    <Paper className={classes.paper}>
      <Grid container>
        <Grid item xs={split} className={classes.paperHeaderTitle}>
          {title && title !== "search.title" ? <FormattedMessage module={module} id={title} /> : null}
        </Grid>
        <Grid item xs={12 - split} className={classes.paperHeader}>
          {(!!actions || !!refresh) && (
            <>
              {isCustomFiltering === true ? (
                <AdvancedFiltersDialog
                  object={objectForCustomFiltering}
                  additionalParams={additionalCustomFilterParams}
                  moduleName={moduleName}
                  objectType={objectType}
                  setAppliedCustomFilters={setAppliedCustomFilters}
                  appliedCustomFilters={appliedCustomFilters}
                  onChangeFilters={onChangeFilters}
                  appliedFiltersRowStructure={appliedFiltersRowStructure}
                  setAppliedFiltersRowStructure={setAppliedFiltersRowStructure}
                  applyNumberCircle={applyNumberCircle}
                  searchCriteria={filters}
                  deleteFilter={del}
                />
              ) : (
                <></>
              )}
              {!!actions &&
                actions.map((a, idx) => (
                  <Grid item key={`action-${idx}`} className={classes.paperHeaderAction}>
                    <SearcherActionButton
                      onClick={a.action}
                      startIcon={a.icon}
                      label={a.label || ""}
                    />
                  </Grid>
                ))}
              {!!reset && (
                <Grid item key="action-reset" className={classes.paperHeaderAction}>
                  <SearcherActionButton
                    startIcon={<ResetFilterIcon />}
                    onClick={debouncedReset}
                    label={formatMessage(intl, module, "resetFilterTooltip")}
                  />
                </Grid>
              )}
              {!!refresh && (
                <Grid item key="action-refresh" className={classes.paperHeaderAction}>
                  <SearcherActionButton
                    startIcon={<DefaultSearchIcon />}
                    onClick={debouncedRefresh}
                    label={formatMessage(intl, module, "refreshFilterTooltip")}
                  />
                </Grid>
              )}
            </>
          )}
        </Grid>
        {(!!filterPane || !!primaryFilters || !!quickSearch) && (
          <Fragment>
            <Grid item xs={12} className={classes.paperDivider}>
              <Divider />
            </Grid>
            {!!quickSearch && onChangeFilters && (
              <Grid item xs={12} className={classes.quickSearchWrapper}>
                <QuickSearchBar
                  value={quickSearchValue}
                  placeholder={quickSearch.placeholder || "Pesquisar..."}
                  onChange={(val) => {
                    const escaped = val ? String(val).replace(/\\/g, "\\\\").replace(/"/g, '\\"') : "";
                    onChangeFilters([
                      {
                        id: quickSearchKey,
                        value: val || null,
                        filter: !val
                          ? null
                          : typeof quickSearch.filter === "function"
                          ? quickSearch.filter(val)
                          : quickSearch.filter || `${quickSearchKey}: "${escaped}"`,
                      },
                    ]);
                  }}
                  onSearch={() => debouncedRefresh()}
                />
              </Grid>
            )}
            <Grid item xs={12} onKeyDown={handleKeyDown}>
              {primaryFilters ? (
                <Fragment>
                  {primaryFilters}
                  {advancedFilters && (
                    <Fragment>
                      <Button
                        size="small"
                        color="primary"
                        onClick={() => setShowAdvancedFilters((prev) => !prev)}
                        endIcon={showAdvancedFilters ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                        className={classes.moreFiltersButton}
                      >
                        {showAdvancedFilters ? "Menos filtros" : "Mais filtros"}
                      </Button>
                      <Collapse in={showAdvancedFilters}>{advancedFilters}</Collapse>
                    </Fragment>
                  )}
                </Fragment>
              ) : (
                filterPane
              )}
            </Grid>
            {showActiveChips && del && (
              <Grid item xs={12}>
                <ActiveFilterChips
                  filters={filters}
                  excludeKeys={[...(quickSearch ? [quickSearchKey] : []), ...chipExcludeKeys]}
                  filterLabels={filterLabels}
                  valueFormatters={valueFormatters}
                  onRemove={del}
                  onClearAll={reset ? debouncedReset : undefined}
                />
              </Grid>
            )}
          </Fragment>
        )}
        {!!resultsPane && (
          <Fragment>
            <Grid item xs={12} className={classes.paperDivider}>
              <Divider />
            </Grid>
            <Grid item xs={12}>
              {resultsPane}
            </Grid>
          </Fragment>
        )}
      </Grid>
    </Paper>
  );
}

export default injectIntl(withTheme(withStyles(styles)(SearcherPane)));
