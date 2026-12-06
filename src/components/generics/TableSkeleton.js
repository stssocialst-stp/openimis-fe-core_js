import React from "react";
import PropTypes from "prop-types";
import { Table, TableBody, TableCell, TableHead, TableRow, Box } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
  bar: {
    height: 16,
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.action.hover,
    animation: "$pulse 1.5s ease-in-out infinite",
  },
  "@keyframes pulse": {
    "0%": { opacity: 0.6 },
    "50%": { opacity: 0.3 },
    "100%": { opacity: 0.6 },
  },
}));

/**
 * Lightweight table loading skeleton (no @material-ui/lab dependency required).
 */
const TableSkeleton = ({ rows = 5, columns = 5 }) => {
  const classes = useStyles();

  return (
    <Table size="small" aria-busy="true" aria-label="A carregar...">
      <TableHead>
        <TableRow>
          {Array.from({ length: columns }).map((_, colIdx) => (
            <TableCell key={`sk-h-${colIdx}`}>
              <Box className={classes.bar} style={{ width: "70%" }} />
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {Array.from({ length: rows }).map((_, rowIdx) => (
          <TableRow key={`sk-r-${rowIdx}`}>
            {Array.from({ length: columns }).map((__, colIdx) => (
              <TableCell key={`sk-c-${rowIdx}-${colIdx}`}>
                <Box className={classes.bar} style={{ width: `${60 + ((rowIdx + colIdx) % 4) * 10}%` }} />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

TableSkeleton.propTypes = {
  rows: PropTypes.number,
  columns: PropTypes.number,
};

export default TableSkeleton;
