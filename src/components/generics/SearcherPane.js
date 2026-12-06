import React, { Component, Fragment } from "react";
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
  paper: theme.paper.body,
  paperHeader: { ...theme.paper.header, display: "flex", justifyContent: "flex-end", itemAlign: "center" },
  paperHeaderTitle: theme.paper.title,
  paperHeaderAction: { ...theme.paper.action, display: "flex", justifyContent: "center", itemAlign: "center" },
  paperDivider: theme.paper.divider,
  quickSearchWrapper: {
    padding: theme.spacing(1.5, 2, 0.5, 2),
  },
  moreFiltersButton: {
    textTransform: "none",
    margin: theme.spacing(0.5, 2),
  },
});

class SearcherPane extends Component {
  constructor(props) {
    super(props);
    const { refresh = () => {}, reset = () => {} } = this.props;
    this.debouncedRefresh = _debounce(refresh, DEFAULT_DEBOUNCE_TIME);
    this.debouncedReset = _debounce(reset, DEFAULT_DEBOUNCE_TIME);
    this.state = {
      showAdvancedFilters: false,
    };
  }

  handleKeyDown = (event) => {
    if (event.key === ENTER_KEY) {
      this.debouncedRefresh();
    }
  };

  toggleAdvancedFilters = () => {
    this.setState((prev) => ({ showAdvancedFilters: !prev.showAdvancedFilters }));
  };

  render() {
    const {
      classes,
      module,
      del,
      title = "search.title",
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
      filterLabels = {},
      valueFormatters = {},
    } = this.props;
    const quickSearchKey = quickSearch?.filterKey || "search";
    const quickSearchValue = (filters && filters[quickSearchKey]) || "";
    return (
      <Paper className={classes.paper}>
        <Grid container>
          <Grid item xs={split} className={classes.paperHeaderTitle}>
            <FormattedMessage module={module} id={title} />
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
                        label={a.label || ''}
                      />
                    </Grid>
                  ))}
                {!!reset && (
                  <Grid item key={`action-reset`} className={classes.paperHeaderAction}>
                    <SearcherActionButton
                      startIcon={<ResetFilterIcon />}
                      onClick={this.debouncedReset}
                      label={formatMessage(this.props.intl, module, "resetFilterTooltip")}
                    />
                  </Grid>
                )}
                {!!refresh && (
                  <Grid item key={`action-refresh`} className={classes.paperHeaderAction}>
                    <SearcherActionButton
                      startIcon={<DefaultSearchIcon />}
                      onClick={this.debouncedRefresh}
                      label={formatMessage(this.props.intl, module, "refreshFilterTooltip")}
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
                      onChangeFilters({ ...filters, [quickSearchKey]: val });
                    }}
                    onSearch={() => this.debouncedRefresh()}
                  />
                </Grid>
              )}
              <Grid item xs={12} onKeyDown={this.handleKeyDown}>
                {primaryFilters ? (
                  <Fragment>
                    {primaryFilters}
                    {advancedFilters && (
                      <Fragment>
                        <Button
                          size="small"
                          color="primary"
                          onClick={this.toggleAdvancedFilters}
                          endIcon={this.state.showAdvancedFilters ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                          className={classes.moreFiltersButton}
                        >
                          {this.state.showAdvancedFilters ? "Menos filtros" : "Mais filtros"}
                        </Button>
                        <Collapse in={this.state.showAdvancedFilters}>{advancedFilters}</Collapse>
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
                    excludeKeys={quickSearch ? [quickSearchKey] : []}
                    filterLabels={filterLabels}
                    valueFormatters={valueFormatters}
                    onRemove={del}
                    onClearAll={reset ? this.debouncedReset : undefined}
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
}

export default injectIntl(withTheme(withStyles(styles)(SearcherPane)));
