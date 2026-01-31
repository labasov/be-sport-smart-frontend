// import { SxProps, Table, TableBody } from "@mui/material";
// import React from "react";

// import { useRankedSports } from "../../../hooks/UseRankedSports";
// import { ComputationResult } from "../../../services/core-service/interfaces";
// import { Measure } from "../../../services/core-service/interfaces";
// import { useMeasureValuesStore } from "../../../stores/MeasureValuesStore";

// import { SportTableHeader } from "./SportTableHeader";
// import { SportTableRow } from "./SportTableRow";
// import { TableSkeletonRow } from "./TableSkeletonRow";

// interface SportTableProps {
//   recordsLimit?: number;
//   sx?: SxProps;
// }
// const femaleSports = [
//   "acrobatics_and_tumbling",
//   "archery",
//   "badminton",
//   "basketball",
//   "bowling",
//   "defensive_specialist",
//   "diving",
//   "equestrian_horseback",
//   "fencing",
//   "field_hockey",
//   "golf",
//   "gymnastics",
//   "ice_hockey",
//   "lacrosse",
//   "riflery",
//   "rowing",
//   "rugby",
//   "sailing",
//   "skiing_nordic",
//   "soccer",
//   "softball_catcher",
//   "softball_infielder",
//   "softball_outfielder",
//   "softball_pitcher",
//   "squash",
//   "stunt_cheer_back_spot",
//   "stunt_cheer_base",
//   "stunt_cheer_flyer",
//   "swimming",
//   "synchronized_swimming",
//   "team_handball",
//   "tennis",
//   "triathlon",
//   "volleyball_outside_hitter",
//   "volleyball_middle_blocker",
//   "volleyball_right_side_hitter",
//   "volleyball_setter",
//   "libero",
//   "water_polo",
//   "wrestling",
// ];

// const maleSports = [
//   "baseball",
//   "basketball",
//   "bowling",
//   "defensive_specialist",
//   "diving",
//   "equestrian_horseback",
//   "fencing",
//   "field_hockey",
//   "football_offensive_lineman",
//   "football_quarterback",
//   "football_running_back",
//   "football_tight_end",
//   "football_wide_receiver",
//   "golf",
//   "gymnastics",
//   "ice_hockey",
//   "lacrosse",
//   "riflery",
//   "rowing",
//   "rugby",
//   "sailing",
//   "skiing_nordic",
//   "soccer",
//   "squash",
//   "stunt_cheer_back_spot",
//   "stunt_cheer_base",
//   "stunt_cheer_flyer",
//   "swimming",
//   "team_handball",
//   "tennis",
//   "triathlon",
//   "volleyball_outside_hitter",
//   "volleyball_middle_blocker",
//   "volleyball_right_side_hitter",
//   "volleyball_setter",
//   "libero",
//   "water_polo",
//   "wrestling",
// ];

// export const SportTable: React.FC<SportTableProps> = ({ recordsLimit, sx }) => {
//   const { initialized, sports, rankMap, getStatusByRank } = useRankedSports();
//   const { getMeasureValue } = useMeasureValuesStore();
//   const gender = getMeasureValue({ name: "gender" } as unknown as Measure);
//   const filteredSports = sports.filter((sport: ComputationResult) => {
//     if (gender === "Female") {
//       return femaleSports.includes(sport.name);
//     } else if (gender === "Male") {
//       return maleSports.includes(sport.name);
//     }
//     return false;
//   });

//   const displayedSports = recordsLimit
//     ? filteredSports.slice(0, recordsLimit)
//     : filteredSports;

//   return (
//     <Table sx={{ minWidth: 800, minHeight: 200, ...sx }}>
//       <SportTableHeader />
//       {(!initialized && (
//         <>
//           <TableSkeletonRow />
//           <TableSkeletonRow />
//           <TableSkeletonRow />
//         </>
//       )) || (
//         <TableBody>
//           {displayedSports.length === 0 ? (
//             <div
//               style={{
//                 width: "920px",
//                 height: "402.89px",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 textAlign: "center",
//               }}
//             >
//               <p>
//                 Help improve sport selection outcomes. <br />
//                 Fill in the form to see results.
//               </p>
//             </div>
//           ) : (
//             displayedSports.map((sport: ComputationResult) => (
//               <SportTableRow
//                 key={sport.name}
//                 sport={sport}
//                 rankMap={rankMap}
//                 getStatusByRank={getStatusByRank}
//               />
//             ))
//           )}
//         </TableBody>
//       )}
//     </Table>
//   );
// };
import { SxProps, Table, TableBody } from "@mui/material";
import React, { useMemo } from "react";

import { useRankedSports } from "../../../hooks/UseRankedSports";
import { ComputationResult } from "../../../services/core-service/interfaces";
import { Measure } from "../../../services/core-service/interfaces";
import { useMeasureValuesStore } from "../../../stores/MeasureValuesStore";

import { SportTableHeader } from "./SportTableHeader";
import { SportTableRow } from "./SportTableRow";
import { TableSkeletonRow } from "./TableSkeletonRow";

interface SportTableProps {
  recordsLimit?: number;
  sx?: SxProps;
}

const femaleSports = [
  "acrobatics_and_tumbling",
  "archery",
  "badminton",
  "basketball",
  "bowling",
  "defensive_specialist",
  "diving",
  "equestrian_horseback",
  "fencing",
  "field_hockey",
  "golf",
  "gymnastics",
  "ice_hockey",
  "lacrosse",
  "riflery",
  "rowing",
  "rugby",
  "sailing",
  "skiing_nordic",
  "soccer",
  "softball_catcher",
  "softball_infielder",
  "softball_outfielder",
  "softball_pitcher",
  "squash",
  "stunt_cheer_back_spot",
  "stunt_cheer_base",
  "stunt_cheer_flyer",
  "swimming",
  "synchronized_swimming",
  "team_handball",
  "tennis",
  "triathlon",
  "volleyball_outside_hitter",
  "volleyball_middle_blocker",
  "volleyball_right_side_hitter",
  "volleyball_setter",
  "libero",
  "water_polo",
  "wrestling",
];

const maleSports = [
  "baseball",
  "basketball",
  "bowling",
  "defensive_specialist",
  "diving",
  "equestrian_horseback",
  "fencing",
  "field_hockey",
  "football_offensive_lineman",
  "football_quarterback",
  "football_running_back",
  "football_tight_end",
  "football_wide_receiver",
  "golf",
  "gymnastics",
  "ice_hockey",
  "lacrosse",
  "riflery",
  "rowing",
  "rugby",
  "sailing",
  "skiing_nordic",
  "soccer",
  "squash",
  "stunt_cheer_back_spot",
  "stunt_cheer_base",
  "stunt_cheer_flyer",
  "swimming",
  "team_handball",
  "tennis",
  "triathlon",
  "volleyball_outside_hitter",
  "volleyball_middle_blocker",
  "volleyball_right_side_hitter",
  "volleyball_setter",
  "libero",
  "water_polo",
  "wrestling",
];

export const SportTable: React.FC<SportTableProps> = ({ recordsLimit, sx }) => {
  const { initialized, sports, rankMap, getStatusByRank } = useRankedSports();
  const { getMeasureValue } = useMeasureValuesStore();
  const gender = getMeasureValue({ name: "gender" } as unknown as Measure);

  const filteredSports = sports.filter((sport: ComputationResult) => {
    if (gender === "Female") {
      return femaleSports.includes(sport.name);
    } else if (gender === "Male") {
      return maleSports.includes(sport.name);
    }
    return false;
  });

  // Применяем формулу коэффициента
  const adjustedSports = useMemo(() => {
    if (filteredSports.length === 0) return [];

    // Находим первый валидный результат (список уже отсортирован)
    const firstValidScore =
      filteredSports.find((s) => !isNaN(s.result))?.result ?? 0;

    // Вычисляем коэффициент
    let coefficient = 0;
    if (firstValidScore > 9) {
      const x = Math.floor(firstValidScore / 10); // первая цифра
      coefficient = x * 10;
    }

    // Применяем коэффициент ко всем результатам
    return filteredSports.map((sport) => ({
      ...sport,
      result: isNaN(sport.result) ? sport.result : sport.result - coefficient,
    }));
  }, [filteredSports]);

  const displayedSports = recordsLimit
    ? adjustedSports.slice(0, recordsLimit)
    : adjustedSports;

  return (
    <Table sx={{ minWidth: 800, minHeight: 200, ...sx }}>
      <SportTableHeader />
      {(!initialized && (
        <>
          <TableSkeletonRow />
          <TableSkeletonRow />
          <TableSkeletonRow />
        </>
      )) || (
        <TableBody>
          {displayedSports.length === 0 ? (
            <div
              style={{
                width: "920px",
                height: "402.89px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
              }}
            >
              <p>
                Help improve sport selection outcomes. <br />
                Fill in the form to see results.
              </p>
            </div>
          ) : (
            displayedSports.map((sport: ComputationResult) => (
              <SportTableRow
                key={sport.name}
                sport={sport}
                rankMap={rankMap}
                getStatusByRank={getStatusByRank}
              />
            ))
          )}
        </TableBody>
      )}
    </Table>
  );
};
