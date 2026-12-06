import React from "react";

/**
 * Shared by MainMenuBar (provider, owns the search input) and MainMenuContribution (consumer, filters
 * its own entries). Value: { query: string, intl } — query is lowercased and trimmed.
 */
const MenuSearchContext = React.createContext({ query: "", intl: null });

export default MenuSearchContext;
