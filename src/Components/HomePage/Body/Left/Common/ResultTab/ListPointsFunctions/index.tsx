import {
  getUnstarredPoints,
  starAllPointsOnMap,
} from "@helpers/ArcGISHelpers/createPointMapGraphics";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { useOpenResultTab } from "hooks/zustand/ui";
import { useOpenTable } from "hooks/zustand/ui";
import { FaListAlt, FaSave } from "react-icons/fa";
import { ImTable2 } from "react-icons/im";
import { IoMdAdd } from "react-icons/io";
import { useTabState } from "hooks/zustand/ui";
import { useMapViewState } from "hooks/zustand/ui";
import { EnrichedPointType } from "Types";
import { PiSelectionForegroundThin } from "react-icons/pi";
import { BsFiletypeCsv, BsFiletypeJson, BsFiletypeXlsx } from "react-icons/bs";
import { FaFolderOpen } from "react-icons/fa6";
import { TbBorderOuter, TbLayersLinked } from "react-icons/tb";
import { MdDeleteOutline } from "react-icons/md";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";
import SearchedResultsActionsMenu from "../../SearchedResultsTab/shared/SearchedResultsActionsMenu";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import {
  downloadCsvFromRows,
  downloadEnrichedPointsShapefile,
  downloadXlsxFromRows,
} from "Components/HomePage/helpers/tableExports/pointsPlansTableExport";

export default function ListPointFunctions({
  starredPoints,
  setStarredPoints,
  setOpenListPointDiv,
  setFase,
}: {
  starredPoints: EnrichedPointType[];
  setStarredPoints: (value: EnrichedPointType[]) => void;
  setOpenListPointDiv: (value: boolean) => void;
  setFase: (value: string) => void;
}) {
  const logAction = useLogAction();

  const { pointsTable, setOpenTable, setView } = useOpenTable();

  const { setOpenResultTab } = useOpenResultTab();

  const { setSelectedBottomTab } = useSelectedBottomTabState();

  const { setStep } = useViewPlanState();

  const { setSelectedTab } = useTabState();

  const { graphicsLayer } = useMapViewState();

  const tableView = () => {
    setOpenResultTab(false);
    setView("points");
    setSelectedBottomTab("topTabs");
    setSelectedTab("viewPlan");
    setOpenTable(true);

    logAction({
      message: "User changed view to 'Points' in the 'ResultTab' component",
      step: "ResultTab",
    });
  };

  const addPoint = () => {
    setStep(4);
    setSelectedBottomTab("topTabs");
    setSelectedTab("viewPlan");

    setOpenResultTab(false);

    logAction({
      message: "User changed view to 'Points' in the 'ResultTab' component",
      step: "ResultTab",
    });
  };

  const selectAll = () => {
    setOpenListPointDiv(false);

    const newStars = getUnstarredPoints(pointsTable, starredPoints);
    starAllPointsOnMap({
      points: pointsTable,
      starredPoints,
      setStarredPoints,
      graphicsLayer,
    });

    if (newStars.length > 0) {
      logAction({
        message: `User starred point '${newStars[0].omschrijving}' in the list of starred points`,
        step: "ResultTab",
      });
    }
  };

  const exportCsv = () => {
    const points = pointsTable as EnrichedPointType[];
    downloadCsvFromRows({ rows: points, filename: "points_export.csv" });

    logAction({
      message: `User clicked 'Exporteer naar CSV'`,
      step: "ResultTab",
    });
  };

  const exportXlsx = () => {
    const points = pointsTable as EnrichedPointType[];
    downloadXlsxFromRows({
      rows: points,
      filename: "points_export.xlsx",
      sheetName: "Points",
    });

    logAction({
      message: `User clicked 'Exporteer naar XLSX'`,
      step: "ResultTab",
    });
  };

  const exportShp = async () => {
    const points = pointsTable as EnrichedPointType[];
    downloadEnrichedPointsShapefile(points);

    logAction({
      message: `User clicked 'Exporteer naar shapefile'`,
      step: "ResultTab",
    });
  };

  const content = useContent();

  const labels = content.layout.searchResult.listPointFunctions;

  return (
    <SearchedResultsActionsMenu
      actions={[
        { key: "add", icon: <IoMdAdd />, title: labels.addPoints.title, description: labels.addPoints.subtitle, onClick: addPoint },
        { key: "table", icon: <ImTable2 />, title: labels.tableView.title, description: labels.tableView.subtitle, onClick: tableView },
        { key: "zoom", icon: <FaListAlt />, title: labels.zoomAll.title, description: labels.zoomAll.subtitle },
        { key: "select", icon: <PiSelectionForegroundThin />, title: labels.selectAll.title, description: labels.selectAll.subtitle, onClick: selectAll },
        { key: "buffer", icon: <TbBorderOuter />, title: labels.bufferOptions.title, description: labels.bufferOptions.subtitle, onClick: () => setFase("buffer") },
        { key: "csv", icon: <BsFiletypeCsv />, title: labels.exportCsv.title, description: labels.exportCsv.subtitle, onClick: exportCsv },
        { key: "xlsx", icon: <BsFiletypeXlsx />, title: labels.exportXlsx.title, description: labels.exportXlsx.subtitle, onClick: exportXlsx },
        { key: "shp", icon: <BsFiletypeJson />, title: labels.exportShp.title, description: labels.exportShp.subtitle, onClick: exportShp },
        { key: "open", icon: <FaFolderOpen />, title: labels.openSaved.title, description: labels.openSaved.subtitle },
        { key: "save", icon: <FaSave />, title: labels.saveResults.title, description: labels.saveResults.subtitle },
        { key: "combine", icon: <TbLayersLinked />, title: labels.combineResults.title, description: labels.combineResults.subtitle },
        { key: "remove", icon: <MdDeleteOutline />, title: labels.removeFromResults.title, description: labels.removeFromResults.subtitle },
      ]}
    />
  );
}
