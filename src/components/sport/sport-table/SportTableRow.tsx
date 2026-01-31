import { TableRow, TableCell, Chip } from "@mui/material";
import { styled } from "@mui/material/styles";
import React from "react";

import { Status, StatusMap } from "../../../hooks/UseRankedSports";
import {
  // useDynamicTranslation,
  useStaticTranslation,
} from "../../../hooks/UseTranslation";
import { ComputationResult } from "../../../services/core-service/interfaces";

interface SportTableRowProps {
  sport: ComputationResult;
  rankMap: Record<number, number>;
  getStatusByRank: (rank: number) => Status;
}

const CustomChip = styled(Chip)(() => ({
  "& .MuiChip-label": {
    color: "#fff",
  },
}));

export const SportTableRow: React.FC<SportTableRowProps> = ({
  sport,
  getStatusByRank,
}) => {
  // const { t } = useDynamicTranslation();
  const { t: tStatic } = useStaticTranslation();
  const { result } = sport;
  const { label, color } = isNaN(result)
    ? StatusMap.unknown
    : getStatusByRank(result);

  function formatName(text: string): string {
    return text
      .replace(/_/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  }

  return (
    <TableRow hover key={sport.name}>
      {/* <TableCell>{t(`sports.${sport.name}.name`)}</TableCell> */}
      <TableCell>{formatName(sport.name)}</TableCell>
      <TableCell>
        <CustomChip
          color={color}
          label={tStatic(`sport.table.labels.${label}`)}
          size="small"
        />
      </TableCell>
      <TableCell>{isNaN(result) ? "-" : result.toFixed(2)}</TableCell>
      {/* <TableCell>-</TableCell> */}
    </TableRow>
  );
};
